import { META_SHOP_ITEMS } from '../content/megaprojects';
import { NATIONS, SOUTH_STRAIT_META, scoreToNeighborStatus } from '../content/nations';
import { pickRunObjectives } from '../content/objectives';
import { REPUTATION_TRAITS, createEmptyReputationScores } from '../content/reputation';
import { compareNumbers } from './conditions';
import { getDisplayCharacterId, pickNextCard, pickOpeningCard } from './deckSelector';
import { nextRandom } from './prng';
import {
  checkLeaderUnlocks,
  clamp,
  computeEffectiveDeltas,
  ELECTION_INTERVAL,
  getActiveChapterId,
  getActiveModifierDefs,
  getEffectiveCrisisEscalationMax,
  getEffectivePolicyDuration,
  getEffectiveTrumpCooldown,
  METER_KEYS
} from './rules';
import type {
  CabinetActionId,
  ContentDatabase,
  Effect,
  GameMode,
  GameState,
  MapActionId,
  MegaprojectId,
  MetaState,
  MeterDelta,
  MeterKey,
  NeighborPactEvent,
  NeighborRelationState,
  NewsItem,
  PlayableLeaderConfig,
  ReputationTraitId,
  RunModifierMode,
  RunRank,
  RunScoreBreakdown,
  SwipeDirection,
  SwipeResult,
  YearlyReport
} from './types';

function scaleLegacyPoints(base: number, runModifier: RunModifierMode | undefined): number {
  return runModifier === 'hardcore' || runModifier === 'chaos' ? Math.round(base * 1.5) : base;
}

export function computeRunScoreBreakdown(
  state: GameState,
  content: ContentDatabase,
  info: {
    isNewEnding: boolean;
    isVictory: boolean;
    survivalPts: number;
    newEndingPts: number;
    victoryPts?: number;
  }
): RunScoreBreakdown {
  const completedObjs = (state.objectives ?? []).filter((o) => o.completed);
  const objsDone = completedObjs.length;
  const goldenPts = state.goldenBalancePointsEarned ?? 0;
  const objsPts = completedObjs.reduce(
    (sum, o) => sum + scaleLegacyPoints(o.rewardPoints, state.runModifier),
    0
  );
  const isVictory = Boolean(
    info.isVictory || (state.endingId && content.endings[state.endingId]?.isVictory)
  );
  const victoryPts = info.victoryPts ?? 0;
  const newEndingPts = info.newEndingPts;
  const survivalPts = info.survivalPts;

  const score =
    state.turn * 1.6 +
    (isVictory ? 35 : 0) +
    objsDone * 10 +
    state.crisesSurvivedThisRun * 8 +
    state.deepfakesCaughtThisRun * 6 +
    state.controlledTerritories.length * 8 +
    goldenPts * 2;

  const rank: RunRank =
    score >= 95 ? 'S' : score >= 68 ? 'A' : score >= 42 ? 'B' : score >= 22 ? 'C' : 'D';

  const items: { label: string; points: number }[] = [
    { label: `Месяцы у власти (${state.turn} мес.)`, points: survivalPts }
  ];
  if (objsPts > 0) {
    items.push({
      label: `Задачи эпохи (${objsDone}/${state.objectives.length})`,
      points: objsPts
    });
  }
  if (goldenPts > 0) {
    items.push({ label: 'Золотой баланс', points: goldenPts });
  }
  if (info.isNewEnding && newEndingPts > 0) {
    items.push({ label: 'Новый финал', points: newEndingPts });
  }
  if (victoryPts > 0) {
    items.push({ label: 'Триумф / Победа', points: victoryPts });
  }

  const totalPoints = survivalPts + objsPts + goldenPts + newEndingPts + victoryPts;

  return {
    rank,
    totalPoints,
    items
  };
}

function makeNews(turn: number, headline: string, tone: NewsItem['tone'] = 'neutral'): NewsItem {
  return {
    id: `n_${turn}_${Math.random().toString(36).slice(2, 7)}`,
    turn,
    headline,
    tone
  };
}

function pushNews(state: GameState, item: NewsItem): void {
  state.newsFeed = [item, ...state.newsFeed].slice(0, 10);
}

function pushYearlyHighlight(state: GameState, text: string): void {
  const trimmed = text.trim();
  if (!trimmed) return;
  if (state.yearlyHighlights[state.yearlyHighlights.length - 1] === trimmed) return;
  state.yearlyHighlights = [...state.yearlyHighlights, trimmed].slice(-12);
}

function buildInitialDiplomacy(
  baseNationId: string,
  content: ContentDatabase
): Record<string, NeighborRelationState> {
  const nationList = content.nations.length > 0 ? content.nations : NATIONS;
  const nation = nationList.find((n) => n.id === baseNationId) ?? nationList[0];
  const diplomacy: Record<string, NeighborRelationState> = {};

  for (const other of nationList) {
    if (other.id === baseNationId) continue;
    const score = nation.initialDiplomacy[other.id] ?? 0;
    diplomacy[other.id] = {
      nationId: other.id,
      name: other.name,
      shortName: other.shortName,
      score,
      status: scoreToNeighborStatus(score, false)
    };
  }

  const straitScore = nation.initialDiplomacy[SOUTH_STRAIT_META.id] ?? 0;
  diplomacy[SOUTH_STRAIT_META.id] = {
    nationId: SOUTH_STRAIT_META.id,
    name: SOUTH_STRAIT_META.name,
    shortName: SOUTH_STRAIT_META.shortName,
    score: straitScore,
    status: scoreToNeighborStatus(straitScore, false)
  };

  return diplomacy;
}

function recordWorldLegacy(
  state: GameState,
  nextMeta: MetaState,
  content: ContentDatabase
): void {
  const leader = content.leaders.find((l) => l.id === state.leaderId) ?? content.leaders[0];
  const leaderChar = leader ? content.characters[leader.characterId] : undefined;
  const lastLeaderName = leaderChar?.name ?? leader?.title ?? 'Правитель';

  const nationList = content.nations.length > 0 ? content.nations : NATIONS;
  const nation = state.nationId ? nationList.find((n) => n.id === state.nationId) : undefined;
  const lastEndingTitle = state.endingId
    ? (content.endings[state.endingId]?.title ?? 'Конец эпохи')
    : 'Конец эпохи';

  const neighborScores: Record<string, number> = {};
  for (const [id, rel] of Object.entries(state.diplomacy)) {
    neighborScores[id] = rel.score;
  }

  const yearEnded = 2025 + Math.floor(Math.max(0, state.turn - 1) / 12);

  nextMeta.worldLegacy = {
    lastLeaderName,
    lastNationName: nation?.name,
    lastEndingTitle,
    capitalName: state.capitalName,
    controlledTerritories: [...state.controlledTerritories],
    worldTags: state.worldTags.slice(0, 3),
    neighborScores,
    yearEnded
  };
}

export function createInitialMetaState(leaders: PlayableLeaderConfig[]): MetaState {
  return {
    legacyPoints: 0,
    unlockedLeaderIds: leaders.filter((l) => l.unlockedByDefault).map((l) => l.id),
    discoveredEndingIds: [],
    seenCardIds: [],
    seenCharacterIds: [],
    reachedChapterIds: ['ch1_honeymoon'],
    deepfakesCaught: 0,
    termsSurvived: 0,
    bestTurnRecord: 0,
    totalRuns: 0,
    recentOpeningCardIds: [],
    recentCardIds: [],
    completedObjectiveIds: [],
    worldLegacy: null,
    unlockedMetaItems: [],
    selectedDeckBack: 'classic',
    selectedRunModifier: 'normal',
    equippedRelicIds: []
  };
}

const FEMALE_CHAR_IDS = new Set([
  'char_elvira_key',
  'char_ekaterina_censor',
  'char_freya_nord',
  'char_alisa'
]);

const INAUGURAL_HEADLINES: ((name: string, isFemale: boolean) => string)[] = [
  (n, f) =>
    `СРОЧНО: ${n} ${f ? 'приняла' : 'принёс'} присягу и ${f ? 'открыла' : 'открыл'} «КРАСНУЮ ПАПКУ OS»!`,
  (n, f) =>
    `ПЕРВЫЙ ДЕНЬ: ${n} ${f ? 'заступила на пост' : 'зашёл в кабинет'} — кофе ещё горячий, чаты уже пылают!`,
  (n, f) =>
    `ИНАУГУРАЦИЯ: ${n} ${f ? 'пообещала' : 'пообещал'} стабильность, и курс сразу чихнул на 3%!`,
  (n, f) =>
    `МОЛНИЯ: ${n} ${f ? 'получила' : 'получил'} ключи от столицы и пароль от гос-Wi-Fi на стикере!`,
  (n, f) =>
    `РУНЕТ В ШОКЕ: ${n} ${f ? 'возглавила' : 'возглавил'} кабинет — первый указ и мемы ждут уже с утра!`,
  (n, f) =>
    `ЭФИР: ${n} ${f ? 'начала' : 'начал'} срок с фразы «Хуже точно не будет» — эксперты притихли.`,
  (n, f) =>
    `СВОДКА: ${n} ${f ? 'сменила' : 'сменил'} обои на рабочем столе. Оппозиция созвала брифинг!`,
  (n, f) =>
    `БИРЖА: ${n} ${f ? 'вышла' : 'вышел'} к прессе, и аналитики осторожно поставили будильник.`,
  (n, f) =>
    `СТАРТ: ${n} ${f ? 'раскрыла' : 'раскрыл'} папку — 14 советников, 5 кризисов и ни одного спокойного вторника.`,
  (n, f) =>
    `АРХИВ: ${n} ${f ? 'повесила' : 'повесил'} табличку в приёмной, но скотч пока не убирает.`
];

const NATION_INAUGURAL_HEADLINES: ((nationName: string, capitalName: string) => string)[] = [
  (nation, cap) =>
    `ХРОНИКА: «${nation}» открывает новую эпоху — в городе ${cap} зажгли огни совета!`,
  (nation, cap) =>
    `СРОЧНО: столица ${cap} принимает новый кабинет. «${nation}» меняет курс!`,
  (nation, cap) =>
    `ГЕОПОЛИТИКА: «${nation}» пересобирает альянсы — дипломаты вылетели из ${cap}.`,
  (nation, cap) =>
    `МОЛНИЯ: на карте мира новый центр силы — «${nation}» и её столица ${cap}!`,
  (nation, cap) =>
    `БИРЖА: рынки пересчитывают прогноз для державы «${nation}» — ${cap} держит паузу.`,
  (nation, cap) =>
    `СТАРТ ЭПОХИ: «${nation}» выходит на большую доску. Первый приказ подписан в ${cap}!`
];

function evaluateObjectives(
  state: GameState,
  meta: MetaState
): string[] {
  const newlyCompleted: string[] = [];
  if (!state.objectives || state.objectives.length === 0) return newlyCompleted;

  for (const obj of state.objectives) {
    if (obj.completed) continue;
    let progress = obj.progress;
    let done = false;

    switch (obj.kind) {
      case 'reach_chapter':
        progress = Math.min(obj.target, state.turn);
        done = state.turn >= obj.target || (obj.chapterId ? state.chapterId === obj.chapterId : false);
        break;
      case 'survive_turns':
        progress = Math.min(obj.target, state.turn);
        done = state.turn >= obj.target;
        break;
      case 'reach_election':
        progress = Math.min(obj.target, state.turn);
        done = state.electionActive || state.turn >= obj.target;
        break;
      case 'use_trump':
        progress = Math.min(obj.target, state.trumpsUsedThisRun);
        done = state.trumpsUsedThisRun >= obj.target;
        break;
      case 'enact_policies':
        progress = Math.min(obj.target, state.policiesAppliedThisRun.length);
        done = state.policiesAppliedThisRun.length >= obj.target;
        break;
      case 'ally_count': {
        const allies = Object.values(state.loyalty).filter((v) => v >= 2).length;
        progress = Math.min(obj.target, allies);
        done = allies >= obj.target;
        break;
      }
      case 'survive_crisis':
        progress = Math.min(obj.target, state.crisesSurvivedThisRun);
        done = state.crisesSurvivedThisRun >= obj.target;
        break;
      case 'catch_deepfake':
        progress = Math.min(obj.target, state.deepfakesCaughtThisRun);
        done = state.deepfakesCaughtThisRun >= obj.target;
        break;
      case 'comfort_streak':
        progress = Math.min(obj.target, state.consecutiveComfortTurns);
        done = state.consecutiveComfortTurns >= obj.target;
        break;
      case 'meter_high':
        if (obj.meter) {
          const currentVal = Math.round(state.meters[obj.meter]);
          progress = Math.min(obj.target, Math.max(obj.progress, currentVal));
          done = currentVal >= obj.target;
        }
        break;
    }

    obj.progress = progress;
    if (done) {
      obj.completed = true;
      newlyCompleted.push(obj.title);
      const reward = scaleLegacyPoints(obj.rewardPoints, state.runModifier);
      meta.legacyPoints += reward;
      if (!meta.completedObjectiveIds.includes(obj.id)) {
        meta.completedObjectiveIds.push(obj.id);
      }
      pushNews(
        state,
        makeNews(state.turn, `ЗАДАЧА ВЫПОЛНЕНА: «${obj.title}» (+${reward} очков)!`, 'meme')
      );
    }
  }
  return newlyCompleted;
}

function applyDeltaToMeters(state: GameState, deltas: MeterDelta): void {
  for (const key of METER_KEYS) {
    const d = deltas[key];
    if (d !== undefined && d !== 0) {
      state.meters[key] = state.meters[key] + d;
      state.lastDeltas[key] = (state.lastDeltas[key] ?? 0) + d;
    }
  }
}

function addModifierToState(
  state: GameState,
  modifierId: string,
  content: ContentDatabase,
  durationOverride?: number
): void {
  const def = content.modifiers[modifierId];
  if (!def) return;
  const rawDur = durationOverride !== undefined ? durationOverride : def.durationTurns;
  const duration = getEffectivePolicyDuration(rawDur, state, content);
  const existing = state.activeModifiers.find((m) => m.modifierId === modifierId);
  if (existing) {
    existing.remainingTurns = duration;
    existing.appliedTurn = state.turn;
    return;
  }
  // Для обычных policy ограничиваем до 3 слотов (баффы лидера и дебаффы не занимают эти слоты)
  if (def.kind === 'policy') {
    if (!state.policiesAppliedThisRun.includes(modifierId)) {
      state.policiesAppliedThisRun.push(modifierId);
    }
    const policies = state.activeModifiers.filter(
      (m) => content.modifiers[m.modifierId]?.kind === 'policy'
    );
    if (policies.length >= 3) {
      const oldest = policies[0];
      state.activeModifiers = state.activeModifiers.filter((m) => m !== oldest);
    }
  }
  state.activeModifiers.push({
    modifierId,
    remainingTurns: duration,
    appliedTurn: state.turn
  });
}

function getDeathEndingForMeter(key: MeterKey, value: number): string {
  return value <= 0 ? `${key}_min` : `${key}_max`;
}

function checkThresholdAndAllySaves(
  state: GameState,
  content: ContentDatabase
): { savedMessage?: string; savedCharacterId?: string; dyingEndingId?: string } {
  let savedMessage: string | undefined;
  let savedCharacterId: string | undefined;

  // 1. Пороговые триггеры модификаторов (напр. Офшорная подушка)
  const toConsume: string[] = [];
  for (const inst of state.activeModifiers) {
    const def = content.modifiers[inst.modifierId];
    if (!def?.onThresholdTriggers) continue;
    for (const trig of def.onThresholdTriggers) {
      if (compareNumbers(state.meters[trig.meter], trig.op, trig.value)) {
        applyEffectsInternal(state, trig.effects, content, null, { ignoreScaling: true });
        pushNews(state, makeNews(state.turn, trig.headline, 'alert'));
        savedMessage = trig.headline;
        if (trig.consumeOnTrigger) toConsume.push(inst.modifierId);
      }
    }
  }
  if (toConsume.length > 0) {
    state.activeModifiers = state.activeModifiers.filter((m) => !toConsume.includes(m.modifierId));
  }

  // 2. Авто-щит Екатерины Цензор (1 раз за срок переводит крах <=0 или >=100 в Техно)
  const mods = getActiveModifierDefs(state, content);
  if (!state.techShieldUsedThisTerm && mods.some((m) => m.autoTechShieldOnce)) {
    const lowKey = METER_KEYS.find((k) => k !== 'tech' && state.meters[k] <= 0);
    const highKey = !lowKey
      ? METER_KEYS.find((k) => k !== 'tech' && state.meters[k] >= 100)
      : undefined;
    if ((lowKey || highKey) && state.meters.tech >= 25) {
      state.techShieldUsedThisTerm = true;
      if (lowKey) {
        state.meters[lowKey] = 22;
      } else if (highKey) {
        state.meters[highKey] = 78;
      }
      state.meters.tech = clamp(state.meters.tech - 18, 5, 100);
      savedMessage = lowKey
        ? 'Щит Екатерины Цензор перехватил крах, перекинув удар в Техно!'
        : 'Щит Екатерины Цензор остудил перегрев, перекинув удар в Техно!';
      pushNews(state, makeNews(state.turn, savedMessage, 'alert'));
    }
  }

  // 3. Страховка союзника (лояльность === +3)
  const meterLabelsGenitive: Record<MeterKey, string> = {
    public: 'Народа',
    economy: 'Казны',
    security: 'Силы',
    tech: 'Техно'
  };
  for (const char of Object.values(content.characters)) {
    if (!char.allySaveConfig || state.allySaveUsed[char.id]) continue;
    if ((state.loyalty[char.id] ?? 0) < 3) continue;
    const { triggerMeter, triggerEdge, restoreTo, costEffects, headline } = char.allySaveConfig;
    const val = state.meters[triggerMeter];
    const hitLow = (triggerEdge === 'low' || triggerEdge === 'both') && val <= 0;
    const hitHigh = (triggerEdge === 'high' || triggerEdge === 'both') && val >= 100;
    if (hitLow || hitHigh) {
      state.allySaveUsed[char.id] = true;
      state.meters[triggerMeter] = hitHigh
        ? (restoreTo > 50 ? restoreTo : 100 - restoreTo)
        : restoreTo;
      state.loyalty[char.id] = 0;
      applyEffectsInternal(state, costEffects, content, null, { ignoreScaling: true });
      const isFemale = FEMALE_CHAR_IDS.has(char.id);
      const resolvedHeadline =
        hitHigh && triggerEdge === 'both'
          ? `${char.name} ${isFemale ? 'остудила' : 'остудил'} перегрев ${meterLabelsGenitive[triggerMeter]} и ${isFemale ? 'спасла' : 'спас'} кабинет от краха!`
          : headline;
      savedMessage = resolvedHeadline;
      savedCharacterId = char.id;
      pushNews(state, makeNews(state.turn, resolvedHeadline, 'alert'));
    }
  }

  // 4. Проверка смертельных крайностей (наибольший overshoot)
  let worstKey: MeterKey | null = null;
  let worstOvershoot = 0;
  let worstValue = 50;

  for (const key of METER_KEYS) {
    const v = state.meters[key];
    if (v <= 0) {
      const overshoot = 1 - v;
      if (overshoot > worstOvershoot) {
        worstOvershoot = overshoot;
        worstKey = key;
        worstValue = v;
      }
    } else if (v >= 100) {
      const overshoot = v - 99;
      if (overshoot > worstOvershoot) {
        worstOvershoot = overshoot;
        worstKey = key;
        worstValue = v;
      }
    }
  }

  // Clamp all meters into [0, 100]
  for (const key of METER_KEYS) {
    state.meters[key] = clamp(state.meters[key], 0, 100);
  }

  if (worstKey) {
    return {
      savedMessage,
      savedCharacterId,
      dyingEndingId: getDeathEndingForMeter(worstKey, worstValue)
    };
  }
  return { savedMessage, savedCharacterId };
}

function applyEffectsInternal(
  state: GameState,
  effects: Effect[],
  content: ContentDatabase,
  card: import('./types').Card | null,
  options?: { ignoreScaling?: boolean; events?: SwipeResult['events'] }
): void {
  const mods = getActiveModifierDefs(state, content);

  for (const eff of effects) {
    switch (eff.type) {
      case 'meter': {
        const effDeltas = computeEffectiveDeltas(
          eff.deltas,
          state,
          content,
          card,
          Boolean(options?.ignoreScaling || eff.ignoreScaling)
        );
        applyDeltaToMeters(state, effDeltas);
        break;
      }
      case 'setFlag':
        state.flags[eff.flag] = eff.value;
        break;
      case 'loyalty': {
        const cur = state.loyalty[eff.characterId] ?? 0;
        state.loyalty[eff.characterId] = clamp(cur + eff.delta, -3, 3);
        break;
      }
      case 'addModifier':
        addModifierToState(state, eff.modifierId, content, eff.durationOverride);
        break;
      case 'removeModifier':
        state.activeModifiers = state.activeModifiers.filter(
          (m) => m.modifierId !== eff.modifierId
        );
        break;
      case 'scheduleEvent': {
        state.delayedEvents.push({
          id: eff.eventId,
          sourceCardId: card?.id ?? 'system',
          createdTurn: state.turn,
          triggerTurn: state.turn + eff.delayTurns,
          priority: eff.priority ?? 50,
          tags: eff.tags ?? [],
          tickerStages: eff.tickerStages,
          payloadCardId: eff.payloadCardId,
          instantEffects: eff.instantEffects
        });
        if (eff.tickerStages[0]) {
          pushNews(state, makeNews(state.turn, eff.tickerStages[0], 'alert'));
        }
        break;
      }
      case 'cancelEvent': {
        state.delayedEvents = state.delayedEvents.filter((ev) => {
          if (eff.byEventId && ev.id === eff.byEventId) return false;
          if (eff.byTag && ev.tags.includes(eff.byTag)) return false;
          return true;
        });
        break;
      }
      case 'newsTicker': {
        // Бафф Джимми Хайпа: раз в 10 ходов негатив превращается в мем (+5 Народ)
        if (
          eff.tone === 'alert' &&
          state.memeFlipCooldown <= 0 &&
          mods.some((m) => m.memeFlipEveryTurns)
        ) {
          state.memeFlipCooldown = 10;
          state.meters.public += 5;
          state.lastDeltas.public = (state.lastDeltas.public ?? 0) + 5;
          if (options?.events) options.events.didMemeFlip = true;
          pushNews(
            state,
            makeNews(state.turn, `МЕМ ДНЯ: «${eff.headline}» стал трендом (+5 Народ)!`, 'meme')
          );
        } else {
          pushNews(state, makeNews(state.turn, eff.headline, eff.tone ?? 'neutral'));
        }
        break;
      }
      case 'startCrisis': {
        const crisis = content.crises[eff.crisisId];
        if (crisis) {
          state.activeCrisis = {
            crisisId: crisis.id,
            escalation: 0,
            progress: 0,
            usedStepCardIds: []
          };
          state.turnsSinceLastCrisis = 0;
          if (
            crisis.startCardId &&
            content.cardsById[crisis.startCardId] &&
            !state.forcedQueue.includes(crisis.startCardId)
          ) {
            state.forcedQueue.unshift(crisis.startCardId);
          }
          if (options?.events) options.events.didTriggerCrisis = crisis.name;
          pushNews(state, makeNews(state.turn, `КРИЗИС: ${crisis.name}!`, 'alert'));
        }
        break;
      }
      case 'advanceCrisis': {
        if (!state.activeCrisis) break;
        const crisis = content.crises[state.activeCrisis.crisisId];
        if (!crisis) break;
        state.activeCrisis.escalation = Math.max(
          0,
          state.activeCrisis.escalation + eff.escalationDelta
        );
        state.activeCrisis.progress += eff.progressDelta ?? 1;
        const maxEsc = getEffectiveCrisisEscalationMax(crisis.escalationMax, state, content);

        if (state.activeCrisis.escalation >= maxEsc) {
          state.completedCrisisIds.push(crisis.id);
          state.activeCrisis = null;
          applyEffectsInternal(state, crisis.failEffects, content, null, { ignoreScaling: true });
          pushNews(state, makeNews(state.turn, crisis.failHeadline, 'alert'));
          if (options?.events) options.events.didResolveCrisis = 'fail';
        } else if (state.activeCrisis.progress >= crisis.requiredSteps) {
          state.completedCrisisIds.push(crisis.id);
          state.activeCrisis = null;
          state.crisesSurvivedThisRun += 1;
          applyEffectsInternal(state, crisis.successEffects, content, null, { ignoreScaling: true });
          pushNews(state, makeNews(state.turn, crisis.successHeadline, 'neutral'));
          if (options?.events) options.events.didResolveCrisis = 'success';
        } else {
          const remaining = crisis.stepCardIds.filter(
            (id) => !state.activeCrisis?.usedStepCardIds.includes(id)
          );
          if (remaining.length > 0 && !state.forcedQueue.includes(remaining[0])) {
            state.activeCrisis.usedStepCardIds.push(remaining[0]);
            state.forcedQueue.unshift(remaining[0]);
          }
        }
        break;
      }
      case 'resolveCrisis': {
        if (!state.activeCrisis) break;
        const crisis = content.crises[state.activeCrisis.crisisId];
        if (!crisis) break;
        state.completedCrisisIds.push(crisis.id);
        state.activeCrisis = null;
        if (eff.outcome === 'success') {
          state.crisesSurvivedThisRun += 1;
          applyEffectsInternal(state, crisis.successEffects, content, null, { ignoreScaling: true });
          pushNews(state, makeNews(state.turn, crisis.successHeadline, 'neutral'));
        } else {
          applyEffectsInternal(state, crisis.failEffects, content, null, { ignoreScaling: true });
          pushNews(state, makeNews(state.turn, crisis.failHeadline, 'alert'));
        }
        if (options?.events) options.events.didResolveCrisis = eff.outcome;
        break;
      }
      case 'setCapitalName': {
        const nationList = content.nations.length > 0 ? content.nations : NATIONS;
        const defaultCap =
          (state.nationId
            ? nationList.find((n) => n.id === state.nationId)?.capitalName
            : undefined) ?? 'Медиана';
        const resolvedName = eff.name === '__RESTORE_DEFAULT__' ? defaultCap : eff.name;
        state.capitalName = resolvedName;
        if (eff.name === '__RESTORE_DEFAULT__') {
          state.keyHighlights.push(`Столице возвращено имя: «${resolvedName}»`);
          pushNews(
            state,
            makeNews(state.turn, `ОФИЦИАЛЬНО: столице возвращено имя «${resolvedName}»!`, 'neutral')
          );
        } else {
          state.keyHighlights.push(`Столица переименована: «${resolvedName}»`);
          pushNews(
            state,
            makeNews(state.turn, `ОФИЦИАЛЬНО: столица теперь зовётся «${resolvedName}»!`, 'alert')
          );
        }
        break;
      }
      case 'addWorldTag': {
        if (!state.worldTags.some((t) => t.tag === eff.tag)) {
          state.worldTags.push({ tag: eff.tag, label: eff.label });
        }
        break;
      }
      case 'unlockMeta':
        break;
      case 'endRun': {
        state.endingId = eff.endingId;
        state.status = 'ended';
        if (options?.events) options.events.didEnd = true;
        break;
      }
    }
  }
}

export function startRun(
  leaderId: string,
  content: ContentDatabase,
  meta: MetaState,
  seed = Date.now() & 0x7fffffff,
  options?: {
    forcedQueue?: string[];
    mode?: GameMode;
    nationId?: string | null;
    inheritWorld?: boolean;
    runModifier?: RunModifierMode;
  }
): { state: GameState; nextMeta: MetaState } {
  const mode: GameMode = options?.mode ?? 'hero';
  const nationList = content.nations.length > 0 ? content.nations : NATIONS;
  const selectedNation =
    mode === 'nation' && options?.nationId
      ? (nationList.find((n) => n.id === options.nationId) ?? nationList[0])
      : null;

  const effectiveLeaderId = selectedNation ? selectedNation.defaultLeaderId : leaderId;
  const leader =
    content.leaders.find((l) => l.id === effectiveLeaderId) ?? content.leaders[0];
  const leaderChar = content.characters[leader.characterId];
  const trumpId = selectedNation ? selectedNation.startingTrumpId : leader.startingTrumpId;
  const trump = content.trumps[trumpId];
  const startingMeters = selectedNation
    ? { ...selectedNation.startingMeters }
    : { ...leader.startingMeters };
  const selectionBuffModifierId = selectedNation
    ? selectedNation.selectionBuffModifierId
    : leader.selectionBuffModifierId;
  const diplomacy = buildInitialDiplomacy(
    selectedNation ? selectedNation.id : 'nation_mediana',
    content
  );

  let capitalName = selectedNation ? selectedNation.capitalName : 'Медиана';
  let controlledTerritories: string[] = [];
  let worldTags: { tag: string; label: string }[] = [];
  let inheritedLegacyFrom: string | null = null;

  const loyalty: Record<string, number> = {};
  for (const ch of Object.values(content.characters)) {
    loyalty[ch.id] = ch.initialLoyalty;
  }
  for (const [cid, val] of Object.entries(leader.initialLoyaltyOverrides)) {
    loyalty[cid] = clamp(val, -3, 3);
  }
  if (meta.equippedRelicIds?.includes('meta_royal_seal')) {
    const preferred = ['char_elvira_key', 'char_general_gromov'];
    const targetIds: string[] = [];
    for (const cid of preferred) {
      if (cid !== leader.characterId && content.characters[cid]) {
        targetIds.push(cid);
      }
    }
    if (targetIds.length < 2) {
      for (const cid of Object.keys(content.characters)) {
        if (cid !== leader.characterId && !targetIds.includes(cid)) {
          targetIds.push(cid);
          if (targetIds.length >= 2) break;
        }
      }
    }
    for (const cid of targetIds) {
      loyalty[cid] = clamp((loyalty[cid] ?? 0) + 1, -3, 3);
    }
  }

  let prng = seed || 1337;
  // Уникальная вступительная реплика в бегущей строке
  const isFemale = FEMALE_CHAR_IDS.has(leader.characterId);
  const hlRoll = nextRandom(prng);
  prng = hlRoll.nextState;
  const openingHeadline =
    mode === 'nation' && selectedNation
      ? (
          NATION_INAUGURAL_HEADLINES[
            Math.floor(hlRoll.value * NATION_INAUGURAL_HEADLINES.length)
          ] ?? NATION_INAUGURAL_HEADLINES[0]
        )(selectedNation.name, selectedNation.capitalName)
      : (
          INAUGURAL_HEADLINES[Math.floor(hlRoll.value * INAUGURAL_HEADLINES.length)] ??
          INAUGURAL_HEADLINES[0]
        )(leaderChar.name, isFemale);

  const newsFeed: NewsItem[] = [makeNews(1, openingHeadline, 'alert')];

  if (options?.inheritWorld && meta.worldLegacy) {
    capitalName = meta.worldLegacy.capitalName || capitalName;
    controlledTerritories = [...meta.worldLegacy.controlledTerritories];
    worldTags = meta.worldLegacy.worldTags.slice(0, 2);
    for (const [nid, rel] of Object.entries(diplomacy)) {
      if (nid in meta.worldLegacy.neighborScores) {
        const softened = clamp(Math.round(meta.worldLegacy.neighborScores[nid] * 0.5), -3, 3);
        rel.score = softened;
        rel.status = scoreToNeighborStatus(softened, false);
      }
    }
    inheritedLegacyFrom = meta.worldLegacy.lastLeaderName;
    newsFeed.unshift(
      makeNews(
        1,
        `НАСЛЕДИЕ ЭПОХИ: прошло 5 лет со времён ${meta.worldLegacy.lastLeaderName}!`,
        'meme'
      )
    );
  }

  // 3 случайные задачи забега
  const objRoll = pickRunObjectives(prng, 3);
  prng = objRoll.nextPrngState;
  const initializedObjectives = objRoll.objectives.map((obj) => {
    if (obj.kind === 'meter_high' && obj.meter) {
      return {
        ...obj,
        progress: Math.min(obj.target, Math.round(startingMeters[obj.meter]))
      };
    }
    return obj;
  });

  const state: GameState = {
    runId: `run_${seed}_${Math.random().toString(36).slice(2, 6)}`,
    seed,
    prngState: prng,
    status: 'playing',
    endingId: null,
    turn: 1,
    term: 1,
    chapterId: 'ch1_honeymoon',
    leaderId: leader.id,
    mode,
    nationId: selectedNation ? selectedNation.id : null,
    meters: startingMeters,
    diplomacy,
    straitController: controlledTerritories.includes('Спорный Пролив') ? 'player' : 'enemy',
    warTheater: null,
    controlledTerritories,
    cabinetActionCooldown: 0,
    megaprojects: {},
    mapActionCooldown: 0,
    megaprojectCooldown: 0,
    neighborPacts: [],
    runModifier: options?.runModifier ?? 'normal',
    lastAllySave: null,
    reputationScores: createEmptyReputationScores(),
    activeTraits: [],
    pendingYearReport: null,
    yearlyHighlights: [],
    inheritedLegacyFrom,
    flags: {},
    loyalty,
    allySaveUsed: {},
    techShieldUsedThisTerm: false,
    patchSoftenNextSwipe: false,
    memeFlipCooldown: 0,
    deepfakesCaughtThisRun: 0,
    electionActive: false,
    consecutiveComfortTurns: 0,
    trumpsUsedThisRun: 0,
    policiesAppliedThisRun: [],
    crisesSurvivedThisRun: 0,
    openingCardId: null,
    objectives: initializedObjectives,
    activeModifiers: [
      {
        modifierId: selectionBuffModifierId,
        remainingTurns: null,
        appliedTurn: 1
      }
    ],
    activeTrump: {
      trumpId: trump?.id ?? trumpId,
      cooldownRemaining: 0
    },
    delayedEvents: [],
    newsFeed,
    activeCrisis: null,
    completedCrisisIds: [],
    turnsSinceLastCrisis: 0,
    stagnationStreak: 0,
    forcedQueue: options?.forcedQueue ? [...options.forcedQueue] : [],
    currentCardId: null,
    lastCharacterId: null,
    lastSeenTurn: {},
    playedCardIdsThisRun: [],
    keyHighlights: [
      selectedNation
        ? `Держава: ${selectedNation.name} (${leaderChar.name})`
        : `Присяга: ${leaderChar.name}`
    ],
    capitalName,
    worldTags,
    lastDeltas: {},
    lastShiftId: 0,
    goldenBalanceStreak: 0,
    goldenBalancePointsEarned: 0,
    runScoreBreakdown: null
  };

  let openingId: string;
  if (options?.forcedQueue && options.forcedQueue.length > 0) {
    const next = pickNextCard(state, content, meta);
    openingId = next.cardId;
    state.prngState = next.nextPrngState;
    state.forcedQueue = state.forcedQueue.filter((id) => id !== openingId);
  } else {
    const op = pickOpeningCard(leader.id, content, meta, state.prngState);
    openingId = op.cardId;
    state.prngState = op.nextPrngState;
  }

  state.openingCardId = openingId;
  state.currentCardId = openingId;
  state.playedCardIdsThisRun.push(openingId);
  state.lastSeenTurn[openingId] = 1;

  const recentOpenings = [
    ...(meta.recentOpeningCardIds ?? []).filter((id) => id !== openingId),
    openingId
  ].slice(-6);

  const recentCards = [
    ...(meta.recentCardIds ?? []).filter((id) => id !== openingId),
    openingId
  ].slice(-40);

  const nextMeta: MetaState = {
    ...meta,
    totalRuns: meta.totalRuns + 1,
    seenCharacterIds: Array.from(new Set([...meta.seenCharacterIds, leader.characterId])),
    seenCardIds: Array.from(new Set([...meta.seenCardIds, openingId])),
    recentOpeningCardIds: recentOpenings,
    recentCardIds: recentCards,
    completedObjectiveIds: meta.completedObjectiveIds ?? []
  };

  return { state, nextMeta };
}

export function resolveSwipe(
  prevState: GameState,
  direction: SwipeDirection,
  content: ContentDatabase,
  prevMeta: MetaState
): SwipeResult {
  const state: GameState = structuredClone(prevState);
  const nextMeta: MetaState = structuredClone(prevMeta);
  const events: SwipeResult['events'] = {};
  state.lastDeltas = {};
  state.lastAllySave = null;

  const currentCard = state.currentCardId ? content.cardsById[state.currentCardId] : null;
  if (!currentCard) {
    return { nextState: state, nextMeta, newlyUnlockedLeaders: [], events };
  }

  // Если игрок свайпает карту свержения -> завершаем забег
  if (currentCard.kind === 'death' || state.status === 'dying') {
    state.status = 'ended';
    events.didEnd = true;
    const endingId = state.endingId ?? 'public_min';
    const alreadyDiscovered = nextMeta.discoveredEndingIds.includes(endingId);
    const priorNewEndingItem = prevState.runScoreBreakdown?.items.find(
      (it) => it.label === 'Новый финал'
    );
    let isNewEnding = false;
    let newEndingPts = 0;
    if (!alreadyDiscovered) {
      isNewEnding = true;
      newEndingPts = scaleLegacyPoints(25, state.runModifier);
      nextMeta.discoveredEndingIds.push(endingId);
      nextMeta.legacyPoints += newEndingPts;
    } else if (priorNewEndingItem) {
      isNewEnding = true;
      newEndingPts = priorNewEndingItem.points;
    }
    const survivalPts = scaleLegacyPoints(
      Math.max(5, Math.floor(state.turn / 2)),
      state.runModifier
    );
    nextMeta.legacyPoints += survivalPts;
    state.runScoreBreakdown = computeRunScoreBreakdown(state, content, {
      isNewEnding,
      isVictory: Boolean(content.endings[endingId]?.isVictory),
      survivalPts,
      newEndingPts
    });
    nextMeta.bestTurnRecord = Math.max(nextMeta.bestTurnRecord, state.turn);
    recordWorldLegacy(state, nextMeta, content);
    const unlockCheck = checkLeaderUnlocks(nextMeta, content.leaders);
    nextMeta.unlockedLeaderIds = unlockCheck.unlockedLeaderIds;
    return {
      nextState: state,
      nextMeta,
      newlyUnlockedLeaders: unlockCheck.newlyUnlocked,
      events
    };
  }

  const choice = direction === 'left' ? currentCard.left : currentCard.right;
  const prevFlags = { ...state.flags };
  const displayChar = getDisplayCharacterId(currentCard, state);
  state.lastCharacterId = displayChar;
  state.lastSeenTurn[currentCard.id] = state.turn;
  state.playedCardIdsThisRun.push(currentCard.id);
  if (!nextMeta.seenCharacterIds.includes(displayChar)) {
    nextMeta.seenCharacterIds.push(displayChar);
  }
  if (!nextMeta.seenCardIds.includes(currentCard.id)) {
    nextMeta.seenCardIds.push(currentCard.id);
  }
  nextMeta.recentCardIds = [
    ...(nextMeta.recentCardIds ?? []).filter((id) => id !== currentCard.id),
    currentCard.id
  ].slice(-40);

  // Отслеживание дипфейков
  if (currentCard.kind === 'deepfake' && currentCard.isDeepfakeTrapSide) {
    if (direction === currentCard.isDeepfakeTrapSide) {
      events.didFailDeepfake = true;
      state.keyHighlights.push(`Повёлся на дипфейк (мес. ${state.turn})`);
    } else {
      events.didCatchDeepfake = true;
      state.deepfakesCaughtThisRun += 1;
      nextMeta.deepfakesCaught += 1;
      state.keyHighlights.push(`Разоблачён дипфейк (мес. ${state.turn})`);
    }
  }

  // 1. Применить эффекты выбора
  applyEffectsInternal(state, choice.effects, content, currentCard, { events });
  state.patchSoftenNextSwipe = false;
  state.flags['__MEDIA_STORM_ACTIVE'] = false;

  if (events.didTriggerCrisis) {
    pushYearlyHighlight(state, `Кризис: ${events.didTriggerCrisis}`);
  }
  if (events.didResolveCrisis === 'success') {
    pushYearlyHighlight(state, 'Кризис успешно преодолён');
  } else if (events.didResolveCrisis === 'fail') {
    pushYearlyHighlight(state, 'Кризис вышел из-под контроля');
  }

  // Репутация и черты правителя
  const toneToTrait: Partial<Record<NonNullable<typeof choice.tone>, ReputationTraitId>> = {
    hawk: 'hawk',
    diplomatic: 'peacemaker',
    cynical: 'oligarch',
    tech: 'technocrat',
    populist: 'tribune'
  };
  const earnedTraitKey = choice.tone ? toneToTrait[choice.tone] : undefined;
  if (earnedTraitKey) {
    state.reputationScores[earnedTraitKey] = (state.reputationScores[earnedTraitKey] ?? 0) + 2;
    if (
      state.reputationScores[earnedTraitKey] >= 6 &&
      !state.activeTraits.includes(earnedTraitKey) &&
      state.activeTraits.length < 2
    ) {
      state.activeTraits.push(earnedTraitKey);
      events.didEarnTrait = earnedTraitKey;
      const traitDef = REPUTATION_TRAITS[earnedTraitKey];
      pushNews(
        state,
        makeNews(state.turn, `НОВАЯ ЧЕРТА: ${traitDef.name} — ${traitDef.description}`, 'meme')
      );
      pushYearlyHighlight(state, `Новая черта правителя: «${traitDef.name}»`);
    }
  }

  if (choice.outcomeTicker) {
    pushNews(state, makeNews(state.turn, choice.outcomeTicker, 'neutral'));
  }

  // Если выбор сам завершил игру (секретная/победная концовка)
  if (state.status === 'ended' && state.endingId) {
    const isVictory = Boolean(content.endings[state.endingId]?.isVictory);
    const isNewEnding = !nextMeta.discoveredEndingIds.includes(state.endingId);
    const endingAward = isNewEnding ? scaleLegacyPoints(50, state.runModifier) : 0;
    const survivalPts = scaleLegacyPoints(Math.max(10, state.turn), state.runModifier);
    if (isNewEnding) {
      nextMeta.discoveredEndingIds.push(state.endingId);
      nextMeta.legacyPoints += endingAward;
    }
    nextMeta.legacyPoints += survivalPts;
    state.runScoreBreakdown = computeRunScoreBreakdown(state, content, {
      isNewEnding,
      isVictory,
      survivalPts,
      newEndingPts: isVictory ? 0 : endingAward,
      victoryPts: isVictory ? endingAward : 0
    });
    nextMeta.bestTurnRecord = Math.max(nextMeta.bestTurnRecord, state.turn);
    recordWorldLegacy(state, nextMeta, content);
    const unlockCheck = checkLeaderUnlocks(nextMeta, content.leaders);
    nextMeta.unlockedLeaderIds = unlockCheck.unlockedLeaderIds;
    return {
      nextState: state,
      nextMeta,
      newlyUnlockedLeaders: unlockCheck.newlyUnlocked,
      events
    };
  }

  // Трофей войны (по флагу из карт кампании) — обрабатываем ДО сброса warTheater
  if (state.flags['WAR_TROPHY_CLAIMED'] === true) {
    const enemyId = state.warTheater?.enemyNationId ?? SOUTH_STRAIT_META.id;
    const isSouthStrait = enemyId === SOUTH_STRAIT_META.id;
    const nationList = content.nations.length > 0 ? content.nations : NATIONS;
    const enemyNation = nationList.find((n) => n.id === enemyId);
    const trophyName = isSouthStrait
      ? 'Спорный Пролив'
      : (enemyNation?.territoryName ??
        `Округ ${state.warTheater?.enemyName ?? SOUTH_STRAIT_META.name}`);
    if (!state.controlledTerritories.includes(trophyName)) {
      state.controlledTerritories.push(trophyName);
      events.didClaimTerritory = trophyName;
      state.keyHighlights.push(`Присоединена территория: ${trophyName}`);
      pushNews(
        state,
        makeNews(state.turn, `ТРОФЕЙ: ${trophyName} перешёл под наш контроль!`, 'meme')
      );
      pushYearlyHighlight(state, `${trophyName} включён в состав державы`);
    }
    if (isSouthStrait) {
      state.straitController = 'player';
    }
    state.flags['WAR_TROPHY_CLAIMED'] = false;
  }

  // Военный театр (Спорный Пролив)
  if (state.flags['AT_WAR'] === true && !state.warTheater) {
    state.warTheater = {
      enemyNationId: SOUTH_STRAIT_META.id,
      enemyName: SOUTH_STRAIT_META.name,
      frontline: 0,
      warExhaustion: 10,
      startedTurn: state.turn,
      battleLog: ['Объявлена война за Спорный Пролив']
    };
    if (state.diplomacy[SOUTH_STRAIT_META.id]) {
      state.diplomacy[SOUTH_STRAIT_META.id].status = 'war';
    }
    pushYearlyHighlight(state, `Объявлена война: ${SOUTH_STRAIT_META.name}`);
  } else if (state.flags['AT_WAR'] === false && state.warTheater) {
    const endedEnemyId = state.warTheater.enemyNationId;
    state.warTheater = null;
    if (state.diplomacy[endedEnemyId]) {
      state.diplomacy[endedEnemyId].status = scoreToNeighborStatus(
        state.diplomacy[endedEnemyId].score,
        false
      );
    }
    pushYearlyHighlight(state, 'Боевые действия за Спорный Пролив остановлены');
  } else if (state.warTheater) {
    const exhaustionGain = state.megaprojects?.['mp_citadel']?.completed ? 6 : 7;
    const nextExhaustion = clamp(state.warTheater.warExhaustion + exhaustionGain, 0, 100);
    state.warTheater.warExhaustion = nextExhaustion;
    if (nextExhaustion >= 75) {
      state.meters.public -= 2;
      state.meters.economy -= 2;
      state.lastDeltas.public = (state.lastDeltas.public ?? 0) - 2;
      state.lastDeltas.economy = (state.lastDeltas.economy ?? 0) - 2;
    }

    const isWarCard =
      currentCard.tags.includes('war') ||
      currentCard.tags.includes('military') ||
      currentCard.crisisId === 'crisis_war_campaign';
    if (isWarCard) {
      let shift = 0;
      if (events.didResolveCrisis === 'success') {
        shift = 2;
      } else if ((state.lastDeltas.security ?? 0) > 0) {
        shift = 1;
      } else if (
        events.didResolveCrisis === 'fail' ||
        (state.lastDeltas.security ?? 0) <= -8
      ) {
        shift = -1;
      }
      if (shift !== 0) {
        state.warTheater.frontline = clamp(state.warTheater.frontline + shift, -3, 3);
        events.didFrontlineShift = shift;
        const pos = state.warTheater.frontline;
        const posStr = pos >= 0 ? `+${pos}` : String(pos);
        const logMsg =
          shift > 0
            ? `Прорыв на фронте (+${shift}, позиция ${posStr})`
            : `Откат на фронте (${shift}, позиция ${posStr})`;
        state.warTheater.battleLog = [logMsg, ...state.warTheater.battleLog].slice(0, 6);
        pushYearlyHighlight(state, logMsg);

        if (
          shift < 0 &&
          state.warTheater.frontline <= -3 &&
          !state.playedCardIdsThisRun.includes('card_war_climax_loss') &&
          !state.forcedQueue.includes('card_war_climax_loss') &&
          Boolean(content.cardsById['card_war_climax_loss'])
        ) {
          state.forcedQueue.unshift('card_war_climax_loss');
        }
      }
    }
  }

  // Трофеи контролируемых территорий
  if (state.controlledTerritories.length > 0) {
    const bonus = Math.min(2, state.controlledTerritories.length);
    state.meters.economy += bonus;
    state.lastDeltas.economy = (state.lastDeltas.economy ?? 0) + bonus;
  }

  // Мягкая синхронизация дипломатии соседей
  const syncNeighborDelta = (id: string, delta: number) => {
    const rel = state.diplomacy[id];
    if (!rel) return;
    rel.score = clamp(rel.score + delta, -3, 3);
    rel.status = scoreToNeighborStatus(rel.score, rel.status === 'war');
  };
  if (state.flags['STEPPE_ALLY'] === true && prevFlags['STEPPE_ALLY'] !== true) {
    syncNeighborDelta('nation_steppe', 2);
    pushYearlyHighlight(state, 'Степной Союз стал стратегическим союзником');
  }
  if (state.flags['PORT_CORRIDOR'] === true && prevFlags['PORT_CORRIDOR'] !== true) {
    syncNeighborDelta('nation_portonord', 2);
    pushYearlyHighlight(state, 'Открыт торговый коридор с Порто-Нордом');
  }
  if (state.flags['NEIGHBOR_PACT'] === true && prevFlags['NEIGHBOR_PACT'] !== true) {
    syncNeighborDelta('nation_steppe', 1);
    syncNeighborDelta('nation_portonord', 1);
    syncNeighborDelta('nation_mountain', 1);
    pushYearlyHighlight(state, 'Подписан пакт о сотрудничестве с соседями');
  }
  if (
    currentCard.tags.includes('neighbors') &&
    (state.lastDeltas.public ?? 0) + (state.lastDeltas.economy ?? 0) > 0 &&
    state.turn % 4 === 0
  ) {
    const candidates = Object.values(state.diplomacy).filter(
      (rel) => rel.status !== 'war' && rel.score < 3
    );
    if (candidates.length > 0) {
      const picked = candidates[state.turn % candidates.length];
      syncNeighborDelta(picked.nationId, 1);
    }
  }

  // Форсированная следующая карта
  if (choice.nextCardId && content.cardsById[choice.nextCardId]) {
    state.forcedQueue.unshift(choice.nextCardId);
  }

  // 2. Тики активных Указов и Баффов
  const mods = getActiveModifierDefs(state, content);
  const aiBonus = mods.reduce((sum, m) => sum + (m.aiPolicyEconomyBonus ?? 0), 0);
  const remainingMods = [];
  for (const inst of state.activeModifiers) {
    const def = content.modifiers[inst.modifierId];
    if (!def) continue;
    if (def.perTurnEffects) {
      applyEffectsInternal(state, def.perTurnEffects, content, null, { ignoreScaling: true });
    }
    // Сэмми Оракул: ИИ-указы дополнительно приносят +3 Казны/ход
    if (aiBonus > 0 && def.tags?.includes('ai')) {
      state.meters.economy += aiBonus;
      state.lastDeltas.economy = (state.lastDeltas.economy ?? 0) + aiBonus;
    }
    if (inst.remainingTurns !== null) {
      const nextDur = inst.remainingTurns - 1;
      if (nextDur > 0) {
        remainingMods.push({ ...inst, remainingTurns: nextDur });
      }
    } else {
      remainingMods.push(inst);
    }
  }
  state.activeModifiers = remainingMods;

  // Периодические бонусы государственных доктрин
  const doctrineEcoBonus = mods.reduce((sum, m) => sum + (m.per3TurnEconomy ?? 0), 0);
  if (doctrineEcoBonus > 0 && state.turn % 3 === 0) {
    state.meters.economy += doctrineEcoBonus;
    state.lastDeltas.economy = (state.lastDeltas.economy ?? 0) + doctrineEcoBonus;
  }
  const doctrineTechBonus = mods.reduce((sum, m) => sum + (m.per4TurnTech ?? 0), 0);
  if (doctrineTechBonus > 0 && state.turn % 4 === 0) {
    state.meters.tech += doctrineTechBonus;
    state.lastDeltas.tech = (state.lastDeltas.tech ?? 0) + doctrineTechBonus;
  }

  // Периодические бонусы завершённых мегапроектов
  if (state.megaprojects?.['mp_bridge']?.completed && state.turn % 2 === 0) {
    state.meters.economy += 1;
    state.lastDeltas.economy = (state.lastDeltas.economy ?? 0) + 1;
  }
  if (state.megaprojects?.['mp_cryptohub']?.completed && state.turn % 2 === 0) {
    state.meters.tech += 1;
    state.lastDeltas.tech = (state.lastDeltas.tech ?? 0) + 1;
  }
  if (state.megaprojects?.['mp_canal']?.completed && state.turn % 3 === 0) {
    state.meters.economy += 1;
    state.meters.public += 1;
    state.lastDeltas.economy = (state.lastDeltas.economy ?? 0) + 1;
    state.lastDeltas.public = (state.lastDeltas.public ?? 0) + 1;
  }
  if (state.megaprojects?.['mp_megaport']?.completed && state.turn % 3 === 0) {
    state.meters.economy += 2;
    state.lastDeltas.economy = (state.lastDeltas.economy ?? 0) + 2;
  }

  // Фрейя Норд: стабилизация Силы и Техно к 50 каждые 2 хода, пока Народ в [45..75]
  const nordBuff = mods.find((m) => m.streetStabilizeRange);
  if (nordBuff && nordBuff.streetStabilizeRange && state.turn % 2 === 0) {
    const [lo, hi] = nordBuff.streetStabilizeRange;
    if (state.meters.public >= lo && state.meters.public <= hi) {
      for (const k of ['security', 'tech'] as MeterKey[]) {
        if (state.meters[k] > 52) {
          state.meters[k] -= 2;
          state.lastDeltas[k] = (state.lastDeltas[k] ?? 0) - 2;
        } else if (state.meters[k] < 48) {
          state.meters[k] += 2;
          state.lastDeltas[k] = (state.lastDeltas[k] ?? 0) + 2;
        }
      }
    }
  }

  // Дебафф «Спорный мандат» (-2 Народ каждые 3 хода)
  if (
    state.activeModifiers.some((m) => m.modifierId === 'mod_disputed_mandate') &&
    state.turn % 3 === 0
  ) {
    state.meters.public -= 2;
    state.lastDeltas.public = (state.lastDeltas.public ?? 0) - 2;
  }

  // Проверка крупного сдвига для screen shake
  if (METER_KEYS.some((k) => Math.abs(state.lastDeltas[k] ?? 0) >= 18)) {
    events.bigShift = true;
  }

  // 3–4. Спасательные триггеры, страховка союзника, clamp и проверка 0/100
  const survival = checkThresholdAndAllySaves(state, content);
  if (survival.savedMessage) events.didSave = survival.savedMessage;
  if (survival.savedCharacterId) {
    events.didSaveCharacterId = survival.savedCharacterId;
    state.lastAllySave = {
      characterId: survival.savedCharacterId,
      headline: survival.savedMessage ?? '',
      id: state.lastShiftId + 1
    };
  }

  if (survival.dyingEndingId) {
    state.status = 'dying';
    state.endingId = survival.dyingEndingId;
    const deathNext = pickNextCard(state, content, nextMeta);
    state.currentCardId = deathNext.cardId;
    state.prngState = deathNext.nextPrngState;
    state.lastShiftId += 1;
    // Сразу фиксируем концовку в мета-архиве, чтобы даже при закрытии вкладки открылась!
    const isNewEnding = !nextMeta.discoveredEndingIds.includes(survival.dyingEndingId);
    const newEndingPts = isNewEnding ? scaleLegacyPoints(25, state.runModifier) : 0;
    const survivalPts = scaleLegacyPoints(
      Math.max(5, Math.floor(state.turn / 2)),
      state.runModifier
    );
    if (isNewEnding) {
      nextMeta.discoveredEndingIds.push(survival.dyingEndingId);
      nextMeta.legacyPoints += newEndingPts;
    }
    state.runScoreBreakdown = computeRunScoreBreakdown(state, content, {
      isNewEnding,
      isVictory: false,
      survivalPts,
      newEndingPts
    });
    nextMeta.bestTurnRecord = Math.max(nextMeta.bestTurnRecord, state.turn);
    recordWorldLegacy(state, nextMeta, content);
    const unlockCheck = checkLeaderUnlocks(nextMeta, content.leaders);
    nextMeta.unlockedLeaderIds = unlockCheck.unlockedLeaderIds;
    return {
      nextState: state,
      nextMeta,
      newlyUnlockedLeaders: unlockCheck.newlyUnlocked,
      events
    };
  }

  // Серия «Золотого баланса»: все 4 шкалы в коридоре 35..65
  const inGoldenBalance = METER_KEYS.every(
    (k) => state.meters[k] >= 35 && state.meters[k] <= 65
  );
  if (inGoldenBalance) {
    const streak = (state.goldenBalanceStreak ?? 0) + 1;
    state.goldenBalanceStreak = streak;
    if (streak > 0 && streak % 3 === 0) {
      const base = nextMeta.equippedRelicIds?.includes('meta_royal_seal') ? 3 : 2;
      const reward = scaleLegacyPoints(base, state.runModifier);
      nextMeta.legacyPoints += reward;
      state.goldenBalancePointsEarned = (state.goldenBalancePointsEarned ?? 0) + reward;
      pushNews(
        state,
        makeNews(
          state.turn,
          `ЗОЛОТОЙ БАЛАНС: 3 мес. в коридоре 35–65 (+${reward} ★)!`,
          'meme'
        )
      );
    }
  } else {
    state.goldenBalanceStreak = 0;
  }

  // 5. Продвинуть ход, кулдауны и главу
  state.turn += 1;
  state.turnsSinceLastCrisis += state.runModifier === 'chaos' && state.turn % 4 === 0 ? 2 : 1;
  if (state.activeTrump.cooldownRemaining > 0) {
    state.activeTrump.cooldownRemaining -= 1;
  }
  if (state.memeFlipCooldown > 0) state.memeFlipCooldown -= 1;
  if (state.cabinetActionCooldown > 0) state.cabinetActionCooldown -= 1;
  if ((state.mapActionCooldown ?? 0) > 0) state.mapActionCooldown -= 1;
  if ((state.megaprojectCooldown ?? 0) > 0) state.megaprojectCooldown -= 1;

  // Автономная дипломатия соседей (каждые 5 ходов)
  if (state.turn > 0 && state.turn % 5 === 0) {
    const npcNeighbors = Object.values(state.diplomacy).filter(
      (rel) => rel.nationId !== state.nationId && rel.nationId !== SOUTH_STRAIT_META.id
    );
    if (npcNeighbors.length >= 2) {
      const rA = nextRandom(state.prngState);
      state.prngState = rA.nextState;
      const idxA = Math.floor(rA.value * npcNeighbors.length);
      const rB = nextRandom(state.prngState);
      state.prngState = rB.nextState;
      const rest = npcNeighbors.filter((_, i) => i !== idxA);
      const idxB = Math.floor(rB.value * rest.length);
      const a = npcNeighbors[idxA];
      const b = rest[idxB];

      const rKind = nextRandom(state.prngState);
      state.prngState = rKind.nextState;
      const kinds: NeighborPactEvent['kind'][] = ['trade', 'defense', 'feud'];
      const kind = kinds[Math.floor(rKind.value * kinds.length)];

      const rTpl = nextRandom(state.prngState);
      state.prngState = rTpl.nextState;
      const templates: Record<NeighborPactEvent['kind'], string[]> = {
        trade: [
          `${a.shortName} и ${b.shortName} подписали торговый коридор`,
          `${a.shortName} и ${b.shortName} обнулили пошлины на транзит`
        ],
        defense: [
          `${a.shortName} и ${b.shortName} провели совместные учения`,
          `${a.shortName} и ${b.shortName} заключили оборонный пакт`
        ],
        feud: [
          `${a.shortName} и ${b.shortName} поспорили из-за квот и границ`,
          `${a.shortName} и ${b.shortName} отозвали послов на консультации`
        ]
      };
      const pool = templates[kind];
      const label = pool[Math.floor(rTpl.value * pool.length)];
      const pact: NeighborPactEvent = {
        id: `pact_${state.turn}_${a.nationId}_${b.nationId}`,
        a: a.nationId,
        b: b.nationId,
        kind,
        turn: state.turn,
        label
      };
      state.neighborPacts = [pact, ...(state.neighborPacts ?? [])].slice(0, 4);
      pushNews(state, makeNews(state.turn, `МИР: ${label}`, kind === 'feud' ? 'alert' : 'neutral'));
      events.didNeighborPact = label;
    }
  }

  // Застой (все шкалы в 35..65) и серия равновесия (30..70)
  const inComfort = METER_KEYS.every((k) => state.meters[k] >= 35 && state.meters[k] <= 65);
  state.stagnationStreak = inComfort ? state.stagnationStreak + 1 : 0;
  const inObjComfort = METER_KEYS.every((k) => state.meters[k] >= 30 && state.meters[k] <= 70);
  state.consecutiveComfortTurns = inObjComfort ? state.consecutiveComfortTurns + 1 : 0;

  // Проверка созревших отложенных событий (Медиа-шторм при 2+ одновременно)
  const due = state.delayedEvents.filter((ev) => ev.triggerTurn <= state.turn);
  const dueInstant = due.filter((ev) => !ev.payloadCardId && ev.instantEffects);
  const resolvedPayloads = state.delayedEvents.filter(
    (ev) => ev.triggerTurn <= state.turn && ev.payloadCardId === currentCard.id
  );
  const didFireDueEvent = dueInstant.length > 0 || resolvedPayloads.length > 0;
  if (due.length >= 2 && didFireDueEvent) {
    events.mediaStorm = true;
    state.flags['__MEDIA_STORM_ACTIVE'] = true;
    pushNews(
      state,
      makeNews(state.turn, 'МЕДИА-ШТОРМ! Скандалы наложились друг на друга (×1.25)!', 'alert')
    );
  }
  for (const ev of state.delayedEvents) {
    if (ev.triggerTurn > state.turn && ev.tickerStages.length > 0) {
      const elapsed = state.turn - ev.createdTurn;
      const idx = clamp(elapsed, 0, ev.tickerStages.length - 1);
      if (idx > 0 && elapsed === idx) {
        pushNews(state, makeNews(state.turn, ev.tickerStages[idx], 'alert'));
      }
    }
  }
  for (const ev of dueInstant) {
    if (ev.instantEffects) {
      applyEffectsInternal(state, ev.instantEffects, content, null, { ignoreScaling: true });
    }
  }
  state.delayedEvents = state.delayedEvents.filter(
    (ev) => ev.triggerTurn > state.turn || Boolean(ev.payloadCardId)
  );

  // Удаляем из очереди только что сыгранную карту или созревшее payload-событие
  state.forcedQueue = state.forcedQueue.filter((id) => id !== currentCard.id);
  if (resolvedPayloads.length > 0) {
    state.delayedEvents = state.delayedEvents.filter(
      (ev) => !resolvedPayloads.includes(ev)
    );
  }

  // Переход главы
  const newChapterId = getActiveChapterId(state.turn, content.chapters);
  if (newChapterId !== state.chapterId) {
    state.chapterId = newChapterId;
    events.didAdvanceChapter = newChapterId;
    const ch = content.chapters.find((c) => c.id === newChapterId);
    if (ch) {
      pushNews(state, makeNews(state.turn, `НОВАЯ ГЛАВА: ${ch.name} (${ch.eraLabel})!`, 'alert'));
      state.keyHighlights.push(`Глава ${ch.order}: ${ch.name}`);
      pushYearlyHighlight(state, `Глава ${ch.order}: ${ch.name}`);
    }
    if (!nextMeta.reachedChapterIds.includes(newChapterId)) {
      nextMeta.reachedChapterIds.push(newChapterId);
    }
  }

  // Выборы каждые 48 ходов (ходы 45..48)
  const modTurn = ((state.turn - 1) % ELECTION_INTERVAL) + 1;
  if (modTurn === 45 && !state.electionActive) {
    state.electionActive = true;
    state.forcedQueue = [
      'card_election_debates',
      'card_election_kompromat',
      'card_election_reform',
      'card_election_day',
      ...state.forcedQueue
    ];
    pushNews(state, makeNews(state.turn, 'ПРЕДВЫБОРНАЯ ГОНКА НАЧАЛАСЬ! Осталось 4 месяца!', 'alert'));
  }

  // Завершение полного срока (48 -> 49)
  if (currentCard.id === 'card_election_day') {
    state.electionActive = false;
    const adminThreshold =
      mods.find((m) => m.electionAdminThresholdOverride)?.electionAdminThresholdOverride ?? 65;
    const wonClean = state.meters.public >= 40;
    const wonAdmin =
      !wonClean && (state.meters.security >= adminThreshold || state.meters.tech >= 65);

    if (wonClean || wonAdmin) {
      state.term += 1;
      state.techShieldUsedThisTerm = false;
      nextMeta.termsSurvived += 1;
      events.didCompleteTerm = state.term - 1;
      state.keyHighlights.push(`Переизбран на срок ${state.term}!`);
      pushYearlyHighlight(state, `Переизбрание на срок ${state.term}`);
      if (wonAdmin) {
        addModifierToState(state, 'mod_disputed_mandate', content);
        pushNews(state, makeNews(state.turn, 'Спорная победа: активирован админресурс!', 'alert'));
      } else {
        pushNews(state, makeNews(state.turn, `ПОБЕДА НА ВЫБОРАХ! Срок ${state.term} начался!`, 'meme'));
      }
      if (state.term === 2 && state.flags['AI_IN_GOV'] === true && content.cardsById['card_secret_ai_avatar_check']) {
        state.forcedQueue.unshift('card_secret_ai_avatar_check');
      } else if (state.term === 2 && content.cardsById['card_summit_2035_finale']) {
        state.forcedQueue.unshift('card_summit_2035_finale');
      }
    } else {
      state.status = 'dying';
      state.endingId = 'public_min';
      const deathNext = pickNextCard(state, content, nextMeta);
      state.currentCardId = deathNext.cardId;
      state.prngState = deathNext.nextPrngState;
      const isNewEnding = !nextMeta.discoveredEndingIds.includes('public_min');
      const newEndingPts = isNewEnding ? scaleLegacyPoints(25, state.runModifier) : 0;
      const survivalPts = scaleLegacyPoints(
        Math.max(5, Math.floor(state.turn / 2)),
        state.runModifier
      );
      state.runScoreBreakdown = computeRunScoreBreakdown(state, content, {
        isNewEnding,
        isVictory: false,
        survivalPts,
        newEndingPts
      });
      nextMeta.bestTurnRecord = Math.max(nextMeta.bestTurnRecord, state.turn);
      recordWorldLegacy(state, nextMeta, content);
      const unlockCheck = checkLeaderUnlocks(nextMeta, content.leaders);
      nextMeta.unlockedLeaderIds = unlockCheck.unlockedLeaderIds;
      return {
        nextState: state,
        nextMeta,
        newlyUnlockedLeaders: unlockCheck.newlyUnlocked,
        events
      };
    }
  }

  // Газета года (каждые 12 ходов)
  if (state.status === 'playing' && state.turn > 1 && (state.turn - 1) % 12 === 0) {
    const year = 2025 + Math.floor((state.turn - 2) / 12);
    const stable = METER_KEYS.every((k) => state.meters[k] >= 35 && state.meters[k] <= 65);
    const volatile = METER_KEYS.some((k) => state.meters[k] <= 22 || state.meters[k] >= 78);
    let headline = `Большая политика: итоги ${year} года`;
    if (state.warTheater) {
      headline = `Год под грохот пролива: сводка ${year}`;
    } else if (state.controlledTerritories.length > 0) {
      headline = `Эпоха трофеев: хроника ${year} года`;
    } else if (stable) {
      headline = `Тихая стабильность: обзор ${year} года`;
    } else if (volatile) {
      headline = `Год на грани: экстренный выпуск ${year}`;
    }

    const highlights =
      state.yearlyHighlights.length > 0
        ? state.yearlyHighlights.slice(-4)
        : ['Кабинет министров удержал хрупкое равновесие сил.'];

    let bonusText = `Срок ${state.term} продолжается — ставки растут.`;
    if (state.controlledTerritories.length > 0) {
      bonusText = `Трофеи приносят +${Math.min(2, state.controlledTerritories.length)} Казны каждый месяц.`;
    } else if (state.activeTraits.length > 0) {
      bonusText = `Ведущая черта эпохи: «${REPUTATION_TRAITS[state.activeTraits[0]].name}».`;
    }

    const report: YearlyReport = {
      year,
      headline,
      highlights,
      territoriesCount: state.controlledTerritories.length,
      warsActive: Boolean(state.warTheater),
      traits: [...state.activeTraits],
      bonusText
    };
    state.pendingYearReport = report;
    state.yearlyHighlights = [];
    events.didReachNewYear = year;
  }

  // 6. Выбор следующей карты
  const next = pickNextCard(state, content, nextMeta);
  state.currentCardId = next.cardId;
  state.prngState = next.nextPrngState;
  state.forcedQueue = state.forcedQueue.filter((id) => id !== next.cardId);
  if (next.triggeredCrisisId) {
    const cr = content.crises[next.triggeredCrisisId];
    if (cr) {
      state.activeCrisis = {
        crisisId: cr.id,
        escalation: 0,
        progress: 0,
        usedStepCardIds: []
      };
      state.turnsSinceLastCrisis = 0;
      events.didTriggerCrisis = cr.name;
      pushNews(state, makeNews(state.turn, `ВНЕЗАПНЫЙ КРИЗИС: ${cr.name}!`, 'alert'));
    }
  }

  if (!nextMeta.seenCardIds.includes(next.cardId)) {
    nextMeta.seenCardIds.push(next.cardId);
  }
  nextMeta.bestTurnRecord = Math.max(nextMeta.bestTurnRecord, state.turn);
  state.lastShiftId += 1;

  // Проверка задач забега
  const doneObjs = evaluateObjectives(state, nextMeta);
  if (doneObjs.length > 0) events.didCompleteObjectives = doneObjs;

  const unlockCheck = checkLeaderUnlocks(nextMeta, content.leaders);
  nextMeta.unlockedLeaderIds = unlockCheck.unlockedLeaderIds;

  return {
    nextState: state,
    nextMeta,
    newlyUnlockedLeaders: unlockCheck.newlyUnlocked,
    events
  };
}

export function activateTrump(
  prevState: GameState,
  content: ContentDatabase,
  prevMeta: MetaState
): { nextState: GameState; nextMeta: MetaState; activated: boolean; message: string } {
  const state: GameState = structuredClone(prevState);
  const nextMeta: MetaState = structuredClone(prevMeta);
  if (state.status !== 'playing' || state.activeTrump.cooldownRemaining > 0) {
    return { nextState: state, nextMeta, activated: false, message: 'Козырь ещё перезаряжается' };
  }

  const trump = content.trumps[state.activeTrump.trumpId];
  if (!trump) {
    return { nextState: state, nextMeta, activated: false, message: 'Козырь недоступен' };
  }

  state.lastDeltas = {};
  let message = `${trump.name}!`;

  switch (trump.actionType) {
    case 'direct_line': {
      state.delayedEvents = state.delayedEvents.filter((e) => !e.tags.includes('scandal'));
      state.meters.public = clamp(state.meters.public + 10, 5, 95);
      state.meters.security = clamp(state.meters.security + 4, 5, 95);
      state.meters.economy = clamp(state.meters.economy - 7, 5, 95);
      state.lastDeltas.public = 10;
      state.lastDeltas.security = 4;
      state.lastDeltas.economy = -7;
      message = 'Прямая линия! Рейтинг +10, Сила +4, −7 Казна, скандалы сняты.';
      break;
    }
    case 'express_design': {
      state.meters.public = clamp(state.meters.public + 10, 5, 95);
      state.meters.economy = clamp(state.meters.economy + 6, 5, 95);
      state.meters.security = clamp(state.meters.security - 5, 5, 95);
      state.lastDeltas.public = 10;
      state.lastDeltas.economy = 6;
      state.lastDeltas.security = -5;
      message = 'Экспресс-дизайн! Все обсуждают логотип (+10 Народ, +6 Казна).';
      break;
    }
    case 'fifty_mil_donate': {
      state.meters.economy = clamp(state.meters.economy - 10, 5, 95);
      state.meters.public = clamp(state.meters.public + 16, 5, 95);
      state.lastDeltas.economy = -10;
      state.lastDeltas.public = 16;
      if (state.delayedEvents.length > 0) {
        state.delayedEvents[0].triggerTurn += 2;
      }
      message = 'Занос 50 млн! (-10 Казна, +16 Народ, скандал отложен)';
      break;
    }
    case 'ban_agenda': {
      const hadScandal = state.delayedEvents.length > 0;
      state.delayedEvents = state.delayedEvents.slice(1);
      state.meters.security = clamp(state.meters.security + 8, 5, 95);
      state.meters.tech = clamp(state.meters.tech - 6, 5, 95);
      state.lastDeltas.security = 8;
      state.lastDeltas.tech = -6;
      message = hadScandal
        ? 'Запретить! Событие удалено из повестки (+8 Сила, -6 Техно).'
        : 'Профилактическая блокировка! (+8 Сила, -6 Техно)';
      break;
    }
    case 'mega_tariff': {
      const delta = state.meters.economy > 75 ? -12 : 14;
      state.meters.economy = clamp(state.meters.economy + delta, 5, 95);
      state.lastDeltas.economy = delta;
      state.loyalty['char_chairman_wei'] = clamp((state.loyalty['char_chairman_wei'] ?? 0) - 1, -3, 3);
      message = `Мега-тариф! Казна ${delta > 0 ? `+${delta}` : delta}, Вэй недоволен.`;
      break;
    }
    case 'shitpost_cancel': {
      const hadScandal = state.delayedEvents.some((e) => e.tags.includes('scandal'));
      state.delayedEvents = state.delayedEvents.filter((e) => !e.tags.includes('scandal'));
      state.meters.tech = clamp(state.meters.tech + 7, 5, 95);
      state.meters.public = clamp(state.meters.public - 5, 5, 95);
      state.lastDeltas.tech = 7;
      state.lastDeltas.public = -5;
      message = hadScandal
        ? 'Шитпост снёс скандал из трендов! (+7 Техно, −5 Народ)'
        : 'Вирусный шитпост взорвал ленту! (+7 Техно, −5 Народ)';
      break;
    }
    case 'long_plan': {
      state.meters.economy = clamp(state.meters.economy - 4, 5, 95);
      state.lastDeltas.economy = -4;
      addModifierToState(state, 'mod_insider_brief', content, 3);
      message = 'Долгий план: −4 Казна, на 3 хода видны знаки ↑ / ↓!';
      break;
    }
    case 'ice_bath': {
      const debuff = state.activeModifiers.find(
        (m) => content.modifiers[m.modifierId]?.kind === 'debuff'
      );
      if (debuff) {
        state.activeModifiers = state.activeModifiers.filter((m) => m !== debuff);
        message = 'Ледяная купель: снят негативный дебафф!';
      } else if (state.currentCardId) {
        const curCard = content.cardsById[state.currentCardId];
        if (
          curCard &&
          (curCard.kind === 'election' || curCard.kind === 'crisis' || curCard.kind === 'death')
        ) {
          return {
            nextState: prevState,
            nextMeta: prevMeta,
            activated: false,
            message: 'Эту судьбоносную карту нельзя отложить!'
          };
        }
        const skipped = state.currentCardId;
        state.lastSeenTurn[skipped] = state.turn;
        if (curCard?.kind === 'delayed_payoff') {
          for (const ev of state.delayedEvents) {
            if (ev.payloadCardId === curCard.id) {
              ev.triggerTurn = Math.max(ev.triggerTurn, state.turn) + 4;
            }
          }
        }
        const next = pickNextCard(state, content, nextMeta);
        state.currentCardId = next.cardId;
        state.prngState = next.nextPrngState;
        message = 'Ледяная купель: карта отложена без потерь!';
      }
      break;
    }
    case 'red_folder_veto': {
      const curCard = state.currentCardId ? content.cardsById[state.currentCardId] : undefined;
      if (
        curCard &&
        (curCard.kind === 'election' || curCard.kind === 'crisis' || curCard.kind === 'death')
      ) {
        return {
          nextState: prevState,
          nextMeta: prevMeta,
          activated: false,
          message: 'Эту судьбоносную карту нельзя отложить!'
        };
      }
      if (state.currentCardId) {
        const skipped = state.currentCardId;
        state.lastSeenTurn[skipped] = state.turn;
        if (curCard?.kind === 'delayed_payoff') {
          for (const ev of state.delayedEvents) {
            if (ev.payloadCardId === curCard.id) {
              ev.triggerTurn = Math.max(ev.triggerTurn, state.turn) + 4;
            }
          }
        }
        const next = pickNextCard(state, content, nextMeta);
        state.currentCardId = next.cardId;
        state.prngState = next.nextPrngState;
      }
      state.meters.security = clamp(state.meters.security + 6, 5, 95);
      state.meters.tech = clamp(state.meters.tech - 6, 5, 95);
      state.lastDeltas.security = 6;
      state.lastDeltas.tech = -6;
      message = 'Красная папка: ВЕТО! (+6 Сила, -6 Техно)';
      break;
    }
    case 'key_rate_tranche': {
      let worstKey: MeterKey = 'economy';
      let worstDist = -1;
      for (const k of METER_KEYS) {
        const dist = Math.abs(state.meters[k] - 50);
        if (dist > worstDist) {
          worstDist = dist;
          worstKey = k;
        }
      }
      const dir = state.meters[worstKey] < 50 ? 14 : -14;
      state.meters[worstKey] = clamp(state.meters[worstKey] + dir, 5, 95);
      state.meters.public = clamp(state.meters.public - 6, 5, 95);
      state.lastDeltas[worstKey] = dir;
      state.lastDeltas.public = -6;
      message = 'Экстренная ставка: самая опасная шкала выровнена!';
      break;
    }
    case 'patch_vnext': {
      state.patchSoftenNextSwipe = true;
      state.meters.tech = clamp(state.meters.tech + 8, 5, 95);
      state.lastDeltas.tech = 8;
      message = 'Патч vNext: следующий выбор смягчён на 50%! (+8 Техно)';
      break;
    }
    case 'global_strike': {
      state.meters.economy = clamp(state.meters.economy - 12, 5, 95);
      state.lastDeltas.economy = -12;
      if (state.activeCrisis && state.activeCrisis.escalation > 0) {
        state.activeCrisis.escalation -= 1;
        message = 'Забастовка! (-12 Казна, -1 эскалация кризиса)';
      } else {
        message = 'Глобальная забастовка! (-12 Казна)';
      }
      break;
    }
    case 'state_council': {
      state.meters.security = clamp(state.meters.security + 6, 5, 95);
      state.meters.public = clamp(state.meters.public + 6, 5, 95);
      state.meters.economy = clamp(state.meters.economy - 6, 5, 95);
      state.lastDeltas.security = 6;
      state.lastDeltas.public = 6;
      state.lastDeltas.economy = -6;
      let removed = 0;
      state.delayedEvents = state.delayedEvents.filter((ev) => {
        if (removed < 2 && (ev.tags.includes('scandal') || ev.tags.includes('crisis'))) {
          removed += 1;
          return false;
        }
        return true;
      });
      message =
        removed > 0
          ? `Совет Безопасности! +6 Сила, +6 Народ, −6 Казна, снято угроз: ${removed}.`
          : 'Совет Безопасности! +6 Сила, +6 Народ, −6 Казна.';
      break;
    }
    case 'state_caravan': {
      state.meters.economy = clamp(state.meters.economy + 10, 5, 95);
      state.meters.security = clamp(state.meters.security - 5, 5, 95);
      state.lastDeltas.economy = 10;
      state.lastDeltas.security = -5;
      const nonWarNeighbor = Object.values(state.diplomacy)
        .filter((rel) => rel.status !== 'war' && rel.nationId !== state.nationId && rel.score < 3)
        .sort((a, b) => a.score - b.score)[0];
      if (nonWarNeighbor) {
        nonWarNeighbor.score = clamp(nonWarNeighbor.score + 1, -3, 3);
        nonWarNeighbor.status = scoreToNeighborStatus(nonWarNeighbor.score, false);
        message = `Великий караван! +10 Казна, −5 Сила, +1 отношения с ${nonWarNeighbor.shortName}.`;
      } else {
        message = 'Великий караван! +10 Казна, −5 Сила.';
      }
      break;
    }
    case 'state_embargo': {
      const hadEvent = state.delayedEvents.length > 0;
      if (hadEvent) {
        state.delayedEvents.shift();
      }
      let removedDebuff = false;
      const mediaFogIdx = state.activeModifiers.findIndex((m) => m.modifierId === 'mod_media_fog');
      if (mediaFogIdx >= 0) {
        state.activeModifiers.splice(mediaFogIdx, 1);
        removedDebuff = true;
      } else {
        const debuffIdx = state.activeModifiers.findIndex(
          (m) => content.modifiers[m.modifierId]?.kind === 'debuff'
        );
        if (debuffIdx >= 0) {
          state.activeModifiers.splice(debuffIdx, 1);
          removedDebuff = true;
        }
      }
      state.meters.tech = clamp(state.meters.tech + 6, 5, 95);
      state.meters.economy = clamp(state.meters.economy - 6, 5, 95);
      state.lastDeltas.tech = 6;
      state.lastDeltas.economy = -6;
      message = `Цифровое эмбарго! +6 Техно, −6 Казна${hadEvent ? ', событие отменено' : ''}${removedDebuff ? ', дебафф снят' : ''}.`;
      break;
    }
    case 'state_bastion': {
      state.meters.security = clamp(state.meters.security + 9, 5, 95);
      state.meters.economy = clamp(state.meters.economy - 6, 5, 95);
      state.lastDeltas.security = 9;
      state.lastDeltas.economy = -6;
      if (state.warTheater) {
        state.warTheater.warExhaustion = Math.max(0, state.warTheater.warExhaustion - 15);
        state.warTheater.frontline = clamp(state.warTheater.frontline + 1, -3, 3);
        const pos = state.warTheater.frontline;
        state.warTheater.battleLog = [
          `Каменный бастион укрепил линию (+1 фронт, ${pos >= 0 ? '+' : ''}${pos}, −15% усталости)`,
          ...state.warTheater.battleLog
        ].slice(0, 6);
        message = 'Каменный бастион! +9 Сила, −6 Казна, −15% усталости войны, +1 фронт.';
      } else {
        state.meters.public = clamp(state.meters.public + 3, 5, 95);
        state.lastDeltas.public = 3;
        message = 'Каменный бастион! +9 Сила, −6 Казна, +3 Народ.';
      }
      break;
    }
    case 'state_megaplan': {
      state.meters.tech = clamp(state.meters.tech + 6, 5, 95);
      state.meters.economy = clamp(state.meters.economy + 5, 5, 95);
      state.meters.public = clamp(state.meters.public - 6, 5, 95);
      state.lastDeltas.tech = 6;
      state.lastDeltas.economy = 5;
      state.lastDeltas.public = -6;
      addModifierToState(state, 'mod_insider_brief', content, 3);
      message = 'Столетний рывок! +6 Техно, +5 Казна, −6 Народ, Инсайдер на 3 хода.';
      break;
    }
    case 'state_sanctions': {
      const econDelta = state.meters.economy > 78 ? -6 : 10;
      state.meters.economy = clamp(state.meters.economy + econDelta, 5, 95);
      state.meters.security = clamp(state.meters.security + 4, 5, 95);
      state.meters.public = clamp(state.meters.public - 6, 5, 95);
      state.lastDeltas.economy = econDelta;
      state.lastDeltas.security = 4;
      state.lastDeltas.public = -6;
      const hostileNeighbor = Object.values(state.diplomacy)
        .filter((rel) => rel.nationId !== state.nationId && rel.score > -3)
        .sort((a, b) => a.score - b.score)[0];
      if (hostileNeighbor) {
        hostileNeighbor.score = clamp(hostileNeighbor.score - 1, -3, 3);
        hostileNeighbor.status = scoreToNeighborStatus(
          hostileNeighbor.score,
          hostileNeighbor.status === 'war'
        );
        message = `Пакет санкций! ${econDelta > 0 ? `+${econDelta}` : econDelta} Казна, +4 Сила, −6 Народ, −1 отношения с ${hostileNeighbor.shortName}.`;
      } else {
        message = `Пакет санкций! ${econDelta > 0 ? `+${econDelta}` : econDelta} Казна, +4 Сила, −6 Народ.`;
      }
      break;
    }
  }

  state.activeTrump.cooldownRemaining = getEffectiveTrumpCooldown(
    trump.cooldownTurns,
    state,
    content
  );
  state.trumpsUsedThisRun += 1;
  state.lastShiftId += 1;
  pushNews(state, makeNews(state.turn, `КОЗЫРЬ: ${message}`, 'meme'));
  evaluateObjectives(state, nextMeta);

  return { nextState: state, nextMeta, activated: true, message };
}

export function performCabinetAction(
  prevState: GameState,
  actionId: CabinetActionId,
  targetId: string | undefined,
  content: ContentDatabase,
  prevMeta: MetaState
): { nextState: GameState; nextMeta: MetaState; executed: boolean; message: string } {
  const state: GameState = structuredClone(prevState);
  const nextMeta: MetaState = structuredClone(prevMeta);

  if (state.status !== 'playing') {
    return { nextState: state, nextMeta, executed: false, message: 'Забег уже завершён' };
  }
  if (state.cabinetActionCooldown > 0) {
    return {
      nextState: state,
      nextMeta,
      executed: false,
      message: `Совет перезаряжается (${state.cabinetActionCooldown} мес.)`
    };
  }

  state.lastDeltas = {};
  let message = '';

  switch (actionId) {
    case 'summon_advisor': {
      const resolvedId =
        targetId && content.characters[targetId]
          ? targetId
          : Object.keys(content.characters).find((id) => id !== state.leaderId);
      if (!resolvedId) {
        return { nextState: state, nextMeta, executed: false, message: 'Советник не найден' };
      }
      const advisor = content.characters[resolvedId];
      state.loyalty[resolvedId] = clamp((state.loyalty[resolvedId] ?? 0) + 2, -3, 3);
      state.meters.economy = clamp(state.meters.economy - 6, 5, 95);
      state.lastDeltas.economy = -6;
      message = `Вызов ${advisor.shortName}: +2 лояльность (-6 Казна)`;
      break;
    }
    case 'diplomatic_envoy': {
      const resolvedTargetId =
        targetId && state.diplomacy[targetId]
          ? targetId
          : Object.values(state.diplomacy).sort((a, b) => a.score - b.score)[0]?.nationId;
      if (!resolvedTargetId || !state.diplomacy[resolvedTargetId]) {
        return { nextState: state, nextMeta, executed: false, message: 'Соседняя держава не найдена' };
      }
      const rel = state.diplomacy[resolvedTargetId];
      rel.score = clamp(rel.score + 1, -3, 3);
      const isAtWarWithTarget = state.warTheater?.enemyNationId === resolvedTargetId;
      if (isAtWarWithTarget && state.warTheater) {
        state.warTheater.warExhaustion = Math.max(0, state.warTheater.warExhaustion - 20);
        rel.status = scoreToNeighborStatus(rel.score, true);
        state.warTheater.battleLog = [
          'Дипломаты добились передышки (-20% усталости)',
          ...state.warTheater.battleLog
        ].slice(0, 6);
      } else {
        rel.status = scoreToNeighborStatus(rel.score, rel.status === 'war');
      }
      const isPeacemaker = prevState.activeTraits.includes('peacemaker');
      const econDelta = isPeacemaker ? -3 : -5;
      const pubDelta = isPeacemaker ? 6 : 4;
      state.meters.economy = clamp(state.meters.economy + econDelta, 5, 95);
      state.meters.public = clamp(state.meters.public + pubDelta, 5, 95);
      state.lastDeltas.economy = econDelta;
      state.lastDeltas.public = pubDelta;
      message = isAtWarWithTarget
        ? `Переговорщики в ${rel.shortName}: передышка (-20% усталости, +1 отношения, ${econDelta} Казна, +${pubDelta} Народ)`
        : `Посланец в ${rel.shortName}: отношения +1 (${econDelta} Казна, +${pubDelta} Народ)`;
      break;
    }
    case 'snap_drills': {
      const isHawk = prevState.activeTraits.includes('hawk');
      const secDelta = isHawk ? 10 : 8;
      state.meters.security = clamp(state.meters.security + secDelta, 5, 95);
      state.meters.economy = clamp(state.meters.economy - 6, 5, 95);
      state.meters.public = clamp(state.meters.public - 4, 5, 95);
      state.lastDeltas.security = secDelta;
      state.lastDeltas.economy = -6;
      state.lastDeltas.public = -4;
      if (state.warTheater) {
        state.warTheater.frontline = clamp(state.warTheater.frontline + 1, -3, 3);
        const pos = state.warTheater.frontline;
        state.warTheater.battleLog = [
          `Внезапные учения усилили фронт (позиция ${pos >= 0 ? '+' : ''}${pos})`,
          ...state.warTheater.battleLog
        ].slice(0, 6);
        message = `Учения: +${secDelta} Сила, -6 Казна, -4 Народ, фронт +1`;
      } else {
        message = `Внезапные учения: +${secDelta} Сила, -6 Казна, -4 Народ`;
      }
      break;
    }
    case 'secret_audit': {
      const scandalIdx = state.delayedEvents.findIndex((e) => e.tags.includes('scandal'));
      if (scandalIdx >= 0) {
        state.delayedEvents.splice(scandalIdx, 1);
        message = 'Тайный аудит снял зреющий скандал (-6 Сила, -4 Казна)';
      } else if (state.delayedEvents.length > 0) {
        state.delayedEvents.shift();
        message = 'Тайный аудит закрыл отложенное дело (-6 Сила, -4 Казна)';
      } else if (state.activeCrisis && state.activeCrisis.escalation > 0) {
        state.activeCrisis.escalation -= 1;
        message = 'Тайный аудит снизил эскалацию кризиса (-6 Сила, -4 Казна)';
      } else {
        message = 'Тайный аудит прошёл профилактически (-6 Сила, -4 Казна)';
      }
      state.meters.security = clamp(state.meters.security - 6, 5, 95);
      state.meters.economy = clamp(state.meters.economy - 4, 5, 95);
      state.lastDeltas.security = -6;
      state.lastDeltas.economy = -4;
      break;
    }
  }

  const cabinetMods = getActiveModifierDefs(state, content);
  const cabinetCdDelta = cabinetMods.reduce((sum, m) => sum + (m.cabinetCooldownDelta ?? 0), 0);
  const relicCdDelta = prevMeta.equippedRelicIds?.includes('meta_crisis_dossier') ? -1 : 0;
  state.cabinetActionCooldown = Math.max(2, 7 + cabinetCdDelta + relicCdDelta);
  state.lastShiftId += 1;
  pushNews(state, makeNews(state.turn, `СОВЕТ: ${message}`, 'neutral'));
  pushYearlyHighlight(state, message);
  evaluateObjectives(state, nextMeta);

  return { nextState: state, nextMeta, executed: true, message };
}

export function declareWarOnNation(
  prevState: GameState,
  enemyNationId: string,
  content: ContentDatabase,
  prevMeta: MetaState
): { nextState: GameState; nextMeta: MetaState; executed: boolean; message: string } {
  if (prevState.status !== 'playing') {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Забег уже завершён'
    };
  }
  if (prevState.warTheater !== null) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Военная кампания уже идёт'
    };
  }
  if (enemyNationId === prevState.nationId) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Нельзя объявить войну своей державе'
    };
  }
  const prevEnemy = prevState.diplomacy[enemyNationId];
  if (!prevEnemy) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Держава не найдена'
    };
  }
  if (prevEnemy.status === 'ally') {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Нельзя объявить войну союзнику'
    };
  }

  const state: GameState = structuredClone(prevState);
  const nextMeta: MetaState = structuredClone(prevMeta);
  const enemy = state.diplomacy[enemyNationId];

  state.lastDeltas = {};
  state.flags['AT_WAR'] = true;

  if (!state.worldTags.some((t) => t.tag === 'war')) {
    state.worldTags.push({ tag: 'war', label: 'Военная кампания' });
  }

  if (!state.activeModifiers.some((m) => m.modifierId === 'mod_martial_law')) {
    addModifierToState(state, 'mod_martial_law', content);
  }

  enemy.score = -3;
  enemy.status = 'war';

  state.warTheater = {
    enemyNationId,
    enemyName: enemy.name,
    frontline: 0,
    warExhaustion: 0,
    startedTurn: state.turn,
    battleLog: [`Объявлена война: ${enemy.name}`]
  };

  const neighborCandidates = Object.values(state.diplomacy).filter(
    (rel) =>
      rel.nationId !== enemyNationId &&
      rel.nationId !== state.nationId &&
      rel.status !== 'ally' &&
      rel.status !== 'war'
  );
  if (neighborCandidates.length > 0) {
    const pickRoll = nextRandom(state.prngState);
    state.prngState = pickRoll.nextState;
    const affected =
      neighborCandidates[Math.floor(pickRoll.value * neighborCandidates.length)];
    affected.score = clamp(affected.score - 1, -3, 3);
    affected.status = scoreToNeighborStatus(affected.score, false);
    const FEMININE_NATION_IDS = new Set(['nation_mediana', 'nation_mountain']);
    const condemnedVerb = FEMININE_NATION_IDS.has(affected.nationId) ? 'осудила' : 'осудил';
    state.warTheater.battleLog.push(
      `${affected.shortName} ${condemnedVerb} эскалацию (-1 к отношениям)`
    );
  }

  state.lastShiftId += 1;
  const message = `Объявлена война державе «${enemy.name}»! Введено военное положение.`;
  state.keyHighlights.push(`Объявлена война: ${enemy.name}`);
  pushNews(state, makeNews(state.turn, `ВОЙНА: ${message}`, 'alert'));
  pushYearlyHighlight(state, `Объявлена война: ${enemy.name}`);

  return { nextState: state, nextMeta, executed: true, message };
}

export function resolveWarOffer(
  prevState: GameState,
  action: 'claim_strait' | 'sign_peace' | 'victory_end',
  content: ContentDatabase,
  prevMeta: MetaState
): {
  nextState: GameState;
  nextMeta: MetaState;
  executed: boolean;
  message: string;
  newlyUnlockedLeaders?: string[];
} {
  const state: GameState = structuredClone(prevState);
  const nextMeta: MetaState = structuredClone(prevMeta);

  if (state.status !== 'playing' || !state.warTheater) {
    return { nextState: state, nextMeta, executed: false, message: 'Активной войны нет' };
  }

  const { enemyNationId, enemyName } = state.warTheater;
  const isSouthStrait = enemyNationId === SOUTH_STRAIT_META.id;
  const nationList = content.nations.length > 0 ? content.nations : NATIONS;
  const enemyNation = nationList.find((n) => n.id === enemyNationId);
  const trophyName = isSouthStrait
    ? 'Спорный Пролив'
    : (enemyNation?.territoryName ?? `Округ ${enemyName}`);

  switch (action) {
    case 'claim_strait': {
      if (state.warTheater.frontline < 3) {
        return {
          nextState: state,
          nextMeta,
          executed: false,
          message: 'Для аннексии нужен контроль фронта +3'
        };
      }
      if (!state.controlledTerritories.includes(trophyName)) {
        state.controlledTerritories.push(trophyName);
      }
      if (isSouthStrait) {
        state.straitController = 'player';
      }
      state.flags['AT_WAR'] = false;
      state.warTheater = null;
      state.activeModifiers = state.activeModifiers.filter(
        (m) => m.modifierId !== 'mod_martial_law'
      );
      addModifierToState(state, 'mod_peace_treaty', content);
      state.meters.public = clamp(state.meters.public + 10, 5, 95);
      state.meters.economy = clamp(state.meters.economy + 10, 5, 95);
      state.lastDeltas = { public: 10, economy: 10 };
      if (state.diplomacy[enemyNationId]) {
        state.diplomacy[enemyNationId].status = 'neutral';
      }
      const message = `${trophyName} перешёл под наш контроль! (+10 Народ, +10 Казна)`;
      state.lastShiftId += 1;
      state.keyHighlights.push(`Присоединена территория: ${trophyName}`);
      pushNews(state, makeNews(state.turn, `ТРИУМФ: ${message}`, 'meme'));
      pushYearlyHighlight(state, `${trophyName} включён в состав державы`);
      return { nextState: state, nextMeta, executed: true, message };
    }
    case 'sign_peace': {
      const isCapitulation = state.warTheater.frontline <= -3;
      const canRegularPeace =
        state.warTheater.frontline >= 2 || state.warTheater.warExhaustion >= 55;
      if (!isCapitulation && !canRegularPeace) {
        return {
          nextState: state,
          nextMeta,
          executed: false,
          message: 'Нужен фронт +2, усталость тыла от 55% или капитуляция (-3)'
        };
      }
      state.flags['AT_WAR'] = false;
      state.warTheater = null;
      state.activeModifiers = state.activeModifiers.filter(
        (m) => m.modifierId !== 'mod_martial_law'
      );

      if (isCapitulation) {
        state.meters.economy = clamp(state.meters.economy - 10, 0, 100);
        state.meters.public = clamp(state.meters.public - 8, 0, 100);
        state.lastDeltas = { economy: -10, public: -8 };
        if (state.diplomacy[enemyNationId]) {
          state.diplomacy[enemyNationId].status = 'tense';
        }
        const message = `Тяжёлое перемирие с «${enemyName}»: -10 Казна, -8 Народ.`;
        state.lastShiftId += 1;
        state.keyHighlights.push(`Тяжёлое перемирие с «${enemyName}»`);
        pushNews(state, makeNews(state.turn, `ПЕРЕМИРИЕ: ${message}`, 'alert'));
        pushYearlyHighlight(state, `Тяжёлое перемирие: ${enemyName} (-10 Казна, -8 Народ)`);

        const fatalKey = METER_KEYS.find(
          (k) => state.meters[k] <= 0 || state.meters[k] >= 100
        );
        if (fatalKey) {
          const endingId = getDeathEndingForMeter(fatalKey, state.meters[fatalKey]);
          state.endingId = endingId;
          state.status = 'ended';
          const isNewEnding = !nextMeta.discoveredEndingIds.includes(endingId);
          const newEndingPts = isNewEnding ? scaleLegacyPoints(25, state.runModifier) : 0;
          const survivalPts = scaleLegacyPoints(
            Math.max(5, Math.floor(state.turn / 2)),
            state.runModifier
          );
          if (isNewEnding) {
            nextMeta.discoveredEndingIds.push(endingId);
            nextMeta.legacyPoints += newEndingPts;
          }
          nextMeta.legacyPoints += survivalPts;
          state.runScoreBreakdown = computeRunScoreBreakdown(state, content, {
            isNewEnding,
            isVictory: false,
            survivalPts,
            newEndingPts
          });
          nextMeta.bestTurnRecord = Math.max(nextMeta.bestTurnRecord, state.turn);
          recordWorldLegacy(state, nextMeta, content);
          const unlockCheck = checkLeaderUnlocks(nextMeta, content.leaders);
          nextMeta.unlockedLeaderIds = unlockCheck.unlockedLeaderIds;
          return {
            nextState: state,
            nextMeta,
            executed: true,
            message: `${message} Кабинет не выдержал удара!`,
            newlyUnlockedLeaders: unlockCheck.newlyUnlocked
          };
        }

        return { nextState: state, nextMeta, executed: true, message };
      }

      addModifierToState(state, 'mod_peace_treaty', content);
      if (state.diplomacy[enemyNationId]) {
        const rel = state.diplomacy[enemyNationId];
        if (prevState.activeTraits.includes('peacemaker')) {
          rel.score = Math.max(0, rel.score);
          rel.status = 'neutral';
        } else {
          rel.status = scoreToNeighborStatus(rel.score, false);
        }
      }
      const message = `Подписан мирный договор с «${enemyName}». Военное положение снято!`;
      state.lastShiftId += 1;
      state.keyHighlights.push(`Подписан мирный договор: ${enemyName}`);
      pushNews(state, makeNews(state.turn, `МИР: ${message}`, 'neutral'));
      pushYearlyHighlight(state, `Подписан мирный договор: ${enemyName}`);
      return { nextState: state, nextMeta, executed: true, message };
    }
    case 'victory_end': {
      if (state.warTheater.frontline < 3) {
        return {
          nextState: state,
          nextMeta,
          executed: false,
          message: 'Для победы нужно удержать фронт +3'
        };
      }
      if (!state.controlledTerritories.includes(trophyName)) {
        state.controlledTerritories.push(trophyName);
      }
      if (isSouthStrait) {
        state.straitController = 'player';
      }
      state.endingId = 'war_victory';
      state.status = 'ended';
      const isNewEnding = !nextMeta.discoveredEndingIds.includes('war_victory');
      const endingAward = isNewEnding ? scaleLegacyPoints(50, state.runModifier) : 0;
      const survivalPts = scaleLegacyPoints(Math.max(10, state.turn), state.runModifier);
      if (isNewEnding) {
        nextMeta.discoveredEndingIds.push('war_victory');
        nextMeta.legacyPoints += endingAward;
      }
      nextMeta.legacyPoints += survivalPts;
      state.runScoreBreakdown = computeRunScoreBreakdown(state, content, {
        isNewEnding,
        isVictory: true,
        survivalPts,
        newEndingPts: 0,
        victoryPts: endingAward
      });
      nextMeta.bestTurnRecord = Math.max(nextMeta.bestTurnRecord, state.turn);
      recordWorldLegacy(state, nextMeta, content);
      const unlockCheck = checkLeaderUnlocks(nextMeta, content.leaders);
      nextMeta.unlockedLeaderIds = unlockCheck.unlockedLeaderIds;
      state.lastShiftId += 1;
      const message = `Военная победа! ${trophyName} навсегда под нашим контролем.`;
      return {
        nextState: state,
        nextMeta,
        executed: true,
        message,
        newlyUnlockedLeaders: unlockCheck.newlyUnlocked
      };
    }
  }
}

export function dismissYearReport(prevState: GameState): GameState {
  return {
    ...prevState,
    pendingYearReport: null
  };
}

export function performMapAction(
  prevState: GameState,
  action: MapActionId,
  targetNationId: string,
  content: ContentDatabase,
  prevMeta: MetaState
): { nextState: GameState; nextMeta: MetaState; executed: boolean; message: string } {
  if (prevState.status !== 'playing') {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Забег уже завершён'
    };
  }
  if ((prevState.mapActionCooldown ?? 0) > 0) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: `Действие на карте перезаряжается (${prevState.mapActionCooldown} мес.)`
    };
  }
  if (targetNationId === prevState.nationId || !prevState.diplomacy[targetNationId]) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Выберите соседнюю державу'
    };
  }

  const prevRel = prevState.diplomacy[targetNationId];
  if (action === 'trade_pact' && prevRel.status === 'war') {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Нельзя торговать во время войны'
    };
  }
  if (action === 'defense_pact' && (prevRel.status === 'war' || prevRel.score < 1)) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Нужны мир и отношения от +1'
    };
  }
  if (action === 'ultimatum' && (prevRel.status === 'war' || prevRel.status === 'ally')) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Ультиматум недоступен союзнику или врагу на фронте'
    };
  }

  const state: GameState = structuredClone(prevState);
  const nextMeta: MetaState = structuredClone(prevMeta);
  const rel = state.diplomacy[targetNationId];
  state.lastDeltas = {};
  let message = '';

  switch (action) {
    case 'trade_pact': {
      rel.score = clamp(rel.score + 1, -3, 3);
      rel.status = scoreToNeighborStatus(rel.score, false);
      state.meters.economy = clamp(state.meters.economy + 5, 5, 95);
      state.meters.security = clamp(state.meters.security - 4, 5, 95);
      state.lastDeltas = { economy: 5, security: -4 };
      message = `Торговый пакт с ${rel.shortName}: +1 отношения, +5 Казна, −4 Сила.`;
      break;
    }
    case 'defense_pact': {
      rel.score = clamp(rel.score + 1, -3, 3);
      rel.status = scoreToNeighborStatus(rel.score, false);
      state.meters.economy = clamp(state.meters.economy - 5, 5, 95);
      state.lastDeltas = { economy: -5 };
      addModifierToState(state, 'mod_defense_pact', content);
      message = `Оборонный пакт с ${rel.shortName}: +1 отношения, −5 Казна, щит на 10 ходов.`;
      break;
    }
    case 'spy_network': {
      state.meters.economy = clamp(state.meters.economy - 6, 5, 95);
      state.meters.public = clamp(state.meters.public - 3, 5, 95);
      state.lastDeltas = { economy: -6, public: -3 };
      addModifierToState(state, 'mod_insider_brief', content, 3);
      if (state.warTheater?.enemyNationId === targetNationId) {
        state.warTheater.frontline = clamp(state.warTheater.frontline + 1, -3, 3);
        const pos = state.warTheater.frontline;
        state.warTheater.battleLog = [
          `Разведсеть в ${rel.shortName} вскрыла планы (+1 фронт, ${pos >= 0 ? '+' : ''}${pos})`,
          ...state.warTheater.battleLog
        ].slice(0, 6);
        message = `Разведсеть в ${rel.shortName}: −6 Казна, −3 Народ, Инсайдер (3 хода), +1 фронт.`;
      } else {
        message = `Разведсеть в ${rel.shortName}: −6 Казна, −3 Народ, Инсайдер на 3 хода.`;
      }
      break;
    }
    case 'ultimatum': {
      rel.score = clamp(rel.score - 1, -3, 3);
      rel.status = scoreToNeighborStatus(rel.score, false);
      state.meters.economy = clamp(state.meters.economy + 7, 5, 95);
      state.meters.security = clamp(state.meters.security + 4, 5, 95);
      state.meters.public = clamp(state.meters.public - 6, 5, 95);
      state.lastDeltas = { economy: 7, security: 4, public: -6 };
      message = `Ультиматум ${rel.shortName}: −1 отношения, +7 Казна, +4 Сила, −6 Народ.`;
      break;
    }
  }

  state.mapActionCooldown = 5;
  state.lastShiftId += 1;
  state.keyHighlights.push(message);
  pushYearlyHighlight(state, message);
  pushNews(state, makeNews(state.turn, `КАРТА: ${message}`, action === 'ultimatum' ? 'alert' : 'neutral'));
  evaluateObjectives(state, nextMeta);

  return { nextState: state, nextMeta, executed: true, message };
}

export function advanceMegaproject(
  prevState: GameState,
  projectId: MegaprojectId,
  content: ContentDatabase,
  prevMeta: MetaState
): { nextState: GameState; nextMeta: MetaState; executed: boolean; message: string } {
  if (prevState.status !== 'playing') {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Забег уже завершён'
    };
  }
  if ((prevState.megaprojectCooldown ?? 0) > 0) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: `Стройка перезаряжается (${prevState.megaprojectCooldown} мес.)`
    };
  }
  const def = content.megaprojects.find((m) => m.id === projectId);
  if (!def) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Мегапроект не найден'
    };
  }
  const current = prevState.megaprojects?.[projectId];
  if (current?.completed || (current?.stage ?? 0) >= 3) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Мегапроект уже завершён'
    };
  }
  if (prevState.meters.economy < 10) {
    return {
      nextState: prevState,
      nextMeta: prevMeta,
      executed: false,
      message: 'Недостаточно Казны (нужно от 10)'
    };
  }

  const state: GameState = structuredClone(prevState);
  const nextMeta: MetaState = structuredClone(prevMeta);

  state.meters.economy = clamp(state.meters.economy - 7, 0, 100);
  state.lastDeltas = { economy: -7 };

  const nextStage = Math.min(3, (current?.stage ?? 0) + 1);
  const completed = nextStage >= 3;
  state.megaprojects = {
    ...(state.megaprojects ?? {}),
    [projectId]: { stage: nextStage, completed }
  };
  state.megaprojectCooldown = 4;
  state.lastShiftId += 1;

  let message: string;
  if (completed) {
    const reward = scaleLegacyPoints(10, state.runModifier);
    nextMeta.legacyPoints += reward;
    message = `Мегапроект «${def.name}» завершён! ${def.bonusText} (+${reward} очков наследия)`;
    state.keyHighlights.push(`Построен мегапроект: ${def.name}`);
    pushYearlyHighlight(state, `Завершён мегапроект «${def.name}»`);
    pushNews(state, makeNews(state.turn, `СТРОЙКА ВЕКА: ${message}`, 'meme'));
  } else {
    message = `Мегапроект «${def.name}»: этап ${nextStage}/3 (−7 Казна)`;
    pushNews(state, makeNews(state.turn, `СТРОЙКА: ${message}`, 'neutral'));
  }

  evaluateObjectives(state, nextMeta);
  return { nextState: state, nextMeta, executed: true, message };
}

export function purchaseMetaUnlock(
  prevMeta: MetaState,
  itemId: string
): { nextMeta: MetaState; purchased: boolean; message: string } {
  const item = META_SHOP_ITEMS.find((it) => it.id === itemId);
  if (!item) {
    return { nextMeta: prevMeta, purchased: false, message: 'Товар не найден' };
  }
  const unlocked = prevMeta.unlockedMetaItems ?? [];
  if (unlocked.includes(itemId)) {
    return { nextMeta: prevMeta, purchased: false, message: `«${item.name}» уже открыт` };
  }
  if (prevMeta.legacyPoints < item.cost) {
    return {
      nextMeta: prevMeta,
      purchased: false,
      message: `Не хватает очков наследия (нужно ${item.cost})`
    };
  }
  const equippedRelicIds = prevMeta.equippedRelicIds ?? [];
  const nextMeta: MetaState = {
    ...prevMeta,
    legacyPoints: prevMeta.legacyPoints - item.cost,
    unlockedMetaItems: [...unlocked, itemId],
    equippedRelicIds:
      item.kind === 'relic' && !equippedRelicIds.includes(itemId)
        ? [...equippedRelicIds, itemId]
        : equippedRelicIds
  };
  return {
    nextMeta,
    purchased: true,
    message: `Открыто: «${item.name}»!`
  };
}
