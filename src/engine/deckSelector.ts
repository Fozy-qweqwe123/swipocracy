import { evaluateAllConditions } from './conditions';
import { nextRandom, pickWeighted } from './prng';
import { clamp, DEFAULT_COOLDOWN_TURNS, METER_KEYS, willChoiceKill } from './rules';
import type { Card, ContentDatabase, GameState, MetaState } from './types';

function matchesNationCondition(
  conditions: Card['conditions'],
  nationId: string | null
): boolean {
  if (!conditions || !nationId) return false;
  return conditions.some((c) => {
    if (c.type === 'nation') return c.nationId === nationId;
    if (c.type === 'and' || c.type === 'or') {
      return matchesNationCondition(c.conditions, nationId);
    }
    return false;
  });
}

export function getDisplayCharacterId(card: Card, state: GameState): string {
  if (card.kind === 'deepfake' && card.allowSelfDeepfake) {
    return state.leaderId;
  }
  if (card.characterId === state.leaderId) {
    return card.substituteCharacterId ?? 'char_alisa';
  }
  return card.characterId;
}

/**
 * Выбор уникальной стартовой карты Дня 1:
 * исключает повторы последних 5 забегов, усиливает профильные карты выбранного героя
 * и непоказанные игроку завязки.
 */
export function pickOpeningCard(
  leaderId: string,
  content: ContentDatabase,
  meta: MetaState,
  prngState: number
): { cardId: string; nextPrngState: number } {
  const recent = new Set((meta.recentOpeningCardIds ?? []).slice(-6));
  let candidates = content.cards.filter(
    (c) =>
      c.isOpening &&
      c.kind !== 'death' &&
      (c.characterId !== leaderId || Boolean(c.substituteCharacterId))
  );

  if (candidates.length === 0) {
    candidates = content.cards.filter((c) => c.kind === 'standard' || c.kind === 'story');
  }

  // Сначала исключаем последние 6 стартовых карт, чтобы новая игра начиналась по-другому
  const freshPool = candidates.filter((c) => !recent.has(c.id));
  const pool = freshPool.length >= 2 ? freshPool : candidates.filter((c) => c.id !== (meta.recentOpeningCardIds ?? []).at(-1));
  const finalPool = pool.length > 0 ? pool : candidates;

  const weighted = finalPool.map((card) => {
    const isLeaderMatch = card.openingForLeaderIds?.includes(leaderId);
    const isUnseen = !meta.seenCardIds.includes(card.id);
    const w =
      Math.max(10, card.weight) *
      (isLeaderMatch ? 2.4 : 1.0) *
      (isUnseen ? 1.8 : 1.0);
    return { item: card, weight: w };
  });

  const picked = pickWeighted(weighted, prngState);
  return {
    cardId: picked.item?.id ?? finalPool[0].id,
    nextPrngState: picked.nextState
  };
}

export function pickNextCard(
  state: GameState,
  content: ContentDatabase,
  meta: MetaState
): { cardId: string; nextPrngState: number; triggeredCrisisId?: string } {
  let prng = state.prngState;

  // Tier 0: DEATH_RESOLUTION
  if (state.status === 'dying' && state.endingId) {
    const deathCardId = content.deathCardIdsByEnding[state.endingId];
    if (deathCardId && content.cardsById[deathCardId]) {
      return { cardId: deathCardId, nextPrngState: prng };
    }
  }

  // Tier 1: FORCED_CHAIN (прямые цепочки, выборы, активный кризис)
  if (state.forcedQueue.length > 0) {
    const nextId = state.forcedQueue[0];
    if (content.cardsById[nextId]) {
      return { cardId: nextId, nextPrngState: prng };
    }
  }

  // Tier 2: DUE_DELAYED_EVENTS
  const dueEvents = state.delayedEvents
    .filter((evt) => evt.triggerTurn <= state.turn && evt.payloadCardId && content.cardsById[evt.payloadCardId])
    .sort((a, b) => b.priority - a.priority || a.triggerTurn - b.triggerTurn);
  if (dueEvents.length > 0 && dueEvents[0].payloadCardId) {
    return { cardId: dueEvents[0].payloadCardId, nextPrngState: prng };
  }

  // Tier 2.5: LOYALTY CLIMAXES (-3 Предательство / +3 Союзник)
  if (state.turn > 5 && !state.activeCrisis && !state.electionActive) {
    for (const char of Object.values(content.characters)) {
      if (state.mode !== 'nation' && char.id === state.leaderId) continue;
      const loy = state.loyalty[char.id] ?? 0;
      if (
        loy <= -3 &&
        char.betrayalCardId &&
        content.cardsById[char.betrayalCardId] &&
        !state.playedCardIdsThisRun.includes(char.betrayalCardId)
      ) {
        return { cardId: char.betrayalCardId, nextPrngState: prng };
      }
      if (
        loy >= 3 &&
        char.allyCardId &&
        content.cardsById[char.allyCardId] &&
        !state.playedCardIdsThisRun.includes(char.allyCardId)
      ) {
        return { cardId: char.allyCardId, nextPrngState: prng };
      }
    }
  }

  // Tier 3: URGENT_TRIGGER
  const urgentCandidates = content.cards.filter(
    (c) =>
      c.urgent &&
      c.kind !== 'death' &&
      (!c.oncePerRun || !state.playedCardIdsThisRun.includes(c.id)) &&
      (!c.minTurn || state.turn >= c.minTurn) &&
      (!c.maxTurn || state.turn <= c.maxTurn) &&
      (c.chapterIds.includes('*') || c.chapterIds.includes(state.chapterId)) &&
      evaluateAllConditions(c.conditions, state) &&
      (state.mode === 'nation' ||
        c.characterId !== state.leaderId ||
        (c.kind === 'deepfake' && c.allowSelfDeepfake))
  );
  if (urgentCandidates.length > 0) {
    return { cardId: urgentCandidates[0].id, nextPrngState: prng };
  }

  // Tier 4: CRISIS_START
  const isChaos = state.runModifier === 'chaos';
  const minCrisisCooldown = isChaos ? 5 : 7;
  if (!state.activeCrisis && !state.electionActive && state.turn > 6 && state.turnsSinceLastCrisis >= minCrisisCooldown) {
    const baseCrisisChance = isChaos ? 0.16 : 0.09;
    const pCrisis = clamp(
      baseCrisisChance + 0.045 * (state.turnsSinceLastCrisis - minCrisisCooldown),
      0,
      isChaos ? 0.55 : 0.5
    );
    const roll = nextRandom(prng);
    prng = roll.nextState;
    if (roll.value < pCrisis) {
      const availableCrises = Object.values(content.crises).filter(
        (cr) =>
          !state.completedCrisisIds.includes(cr.id) &&
          (cr.chapterIds.includes('*') || cr.chapterIds.includes(state.chapterId)) &&
          Boolean(content.cardsById[cr.startCardId])
      );
      if (availableCrises.length > 0) {
        const warCrisisIds = new Set([
          'crisis_war_campaign',
          'crisis_drone_swarm',
          'crisis_border_clash',
          'crisis_trade_blockade'
        ]);
        const warCrises =
          state.flags['AT_WAR'] === true
            ? availableCrises.filter((cr) => warCrisisIds.has(cr.id))
            : [];
        const pool = warCrises.length > 0 ? warCrises : availableCrises;
        const pick = nextRandom(prng);
        prng = pick.nextState;
        const crisis = pool[Math.floor(pick.value * pool.length)];
        return { cardId: crisis.startCardId, nextPrngState: prng, triggeredCrisisId: crisis.id };
      }
    }
  }

  // Tier 5: WEIGHTED_RANDOM_DECK (с Self-Exclusion & Self-Deepfake)
  const hasDangerMeter = METER_KEYS.some((k) => state.meters[k] <= 20 || state.meters[k] >= 80);
  const eligible = content.cards.filter((c) => {
    if (
      c.kind !== 'standard' &&
      c.kind !== 'deepfake' &&
      c.kind !== 'evergreen' &&
      c.kind !== 'story'
    ) {
      return false;
    }
    // Self-Exclusion (кроме Self-Deepfake и режима державы)
    if (
      state.mode !== 'nation' &&
      c.characterId === state.leaderId &&
      !(c.kind === 'deepfake' && c.allowSelfDeepfake)
    ) {
      return false;
    }
    // Дипфейки активируются с Главы III (чуть раньше в режиме «Хаос»)
    const minDeepfakeTurn = state.runModifier === 'chaos' ? 14 : 19;
    if (c.kind === 'deepfake' && state.turn < minDeepfakeTurn) return false;

    if (!c.chapterIds.includes('*') && !c.chapterIds.includes(state.chapterId)) return false;
    if (c.minTurn !== undefined && state.turn < c.minTurn) return false;
    if (c.maxTurn !== undefined && state.turn > c.maxTurn) return false;
    if (c.oncePerRun && state.playedCardIdsThisRun.includes(c.id)) return false;
    if (c.onceEver && meta.seenCardIds.includes(c.id)) return false;

    const lastSeen = state.lastSeenTurn[c.id];
    const cooldown = c.cooldownTurns ?? DEFAULT_COOLDOWN_TURNS;
    if (lastSeen !== undefined && state.turn - lastSeen < cooldown) return false;

    return evaluateAllConditions(c.conditions, state);
  });

  if (eligible.length > 0) {
    const playedSet = new Set(state.playedCardIdsThisRun);
    const recentSet = new Set(meta.recentCardIds ?? []);
    const hasUnplayedInRun = eligible.some((c) => !playedSet.has(c.id));

    const weighted = eligible.map((card) => {
      const displayChar = getDisplayCharacterId(card, state);
      const mChar = displayChar === state.lastCharacterId ? 0.15 : 1.0;
      const mPlayedRun = hasUnplayedInRun && playedSet.has(card.id) ? 0.05 : 1.0;
      const mRecent = recentSet.has(card.id) ? 0.16 : 1.0;
      const mUnseen = !meta.seenCardIds.includes(card.id) ? 3.5 : 1.0;
      // Сюжетные и архивные карты главы получают приоритет
      const mChapterFocus =
        !card.chapterIds.includes('*') && card.chapterIds.includes(state.chapterId) ? 1.75 : 1.0;
      const mEvergreen = card.kind === 'evergreen' ? 0.35 : 1.0;

      let mWorldContext = 1.0;
      if (
        state.flags['AT_WAR'] === true &&
        (card.tags.includes('war') || card.tags.includes('military'))
      ) {
        mWorldContext = 1.85;
      } else if (
        (state.flags['NEIGHBOR_PACT'] === true ||
          state.flags['PORT_CORRIDOR'] === true ||
          state.flags['STEPPE_ALLY'] === true) &&
        (card.tags.includes('neighbors') || card.tags.includes('diplomacy'))
      ) {
        mWorldContext = 1.55;
      }

      let mTension = 1.0;
      if (state.stagnationStreak >= 8 && card.tags.includes('polarizing')) {
        mTension = 1.8;
      } else if (hasDangerMeter) {
        const affectsDanger = METER_KEYS.some((k) => {
          const dangerous = state.meters[k] <= 20 || state.meters[k] >= 80;
          if (!dangerous) return false;
          const touches = (effects: typeof card.left.effects) =>
            effects.some((e) => e.type === 'meter' && (e.deltas[k] ?? 0) !== 0);
          return touches(card.left.effects) || touches(card.right.effects);
        });
        if (affectsDanger) mTension = 1.35;
      }

      // Анти-нечестный мат (turn <= 24)
      let mFairness = 1.0;
      if (state.turn <= 24) {
        const leftKills = willChoiceKill(state, 'left', content, card);
        const rightKills = willChoiceKill(state, 'right', content, card);
        if (leftKills && rightKills) mFairness = 0.05;
      }

      // Повышенный шанс дипфейков в Главе III и +0.1 в режиме «Хаос»
      const baseDeepfakeMult =
        card.kind === 'deepfake' && state.chapterId === 'ch3_algorithms' ? 2.1 : 1.0;
      const mDeepfake =
        card.kind === 'deepfake' && state.runModifier === 'chaos'
          ? baseDeepfakeMult + 0.1
          : baseDeepfakeMult;

      // Усиление фирменных кампаний выбранной державы (×1.45)
      const mNationCampaign =
        state.mode === 'nation' && matchesNationCondition(card.conditions, state.nationId)
          ? 1.45
          : 1.0;

      return {
        item: card,
        weight:
          card.weight *
          mChar *
          mUnseen *
          mRecent *
          mPlayedRun *
          mChapterFocus *
          mEvergreen *
          mWorldContext *
          mTension *
          mFairness *
          mDeepfake *
          mNationCampaign
      };
    });

    const picked = pickWeighted(weighted, prng);
    prng = picked.nextState;
    if (picked.item) {
      return { cardId: picked.item.id, nextPrngState: prng };
    }
  }

  // Tier 6: FALLBACK_EVERGREEN (гарантирует отсутствие пустой колоды)
  const fallbackPool = content.evergreenCardIds
    .map((id) => content.cardsById[id])
    .filter(
      (c): c is Card =>
        Boolean(c) &&
        (state.mode === 'nation' ||
          c.characterId !== state.leaderId ||
          Boolean(c.allowSelfDeepfake))
    )
    .sort((a, b) => (state.lastSeenTurn[a.id] ?? -999) - (state.lastSeenTurn[b.id] ?? -999));

  if (fallbackPool.length > 0) {
    return { cardId: fallbackPool[0].id, nextPrngState: prng };
  }

  return { cardId: content.cards[0].id, nextPrngState: prng };
}
