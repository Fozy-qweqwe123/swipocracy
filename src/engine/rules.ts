import type {
  Card,
  Chapter,
  ContentDatabase,
  FogMode,
  GameState,
  LeaderUnlockRule,
  MetaState,
  MeterDelta,
  MeterKey,
  MeterPreviewDot,
  Modifier,
  PlayableLeaderConfig,
  SwipeDirection,
  SwipePreview
} from './types';

export const METER_KEYS: MeterKey[] = ['public', 'economy', 'security', 'tech'];
export const DEFAULT_COOLDOWN_TURNS = 34;
export const ELECTION_INTERVAL = 48;

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function getVolatilityMultiplier(turn: number): number {
  const year = Math.floor((Math.max(1, turn) - 1) / 12) + 1;
  return 1.0 + Math.min(0.65, 0.08 * (year - 1));
}

export function getActiveChapterId(turn: number, chapters: Chapter[]): string {
  // Внутри каждого срока (1..48, 49..96, ...) эпохи идут циклами; после 1-го срока — финал Саммит/NG+
  if (turn > 48) return 'ch5_summit_2035';
  for (const ch of chapters) {
    if (turn >= ch.minTurn && turn <= ch.maxTurn) {
      return ch.id;
    }
  }
  return chapters[chapters.length - 1]?.id ?? 'ch1_honeymoon';
}

export function getActiveModifierDefs(state: GameState, content: ContentDatabase): Modifier[] {
  return state.activeModifiers
    .map((inst) => content.modifiers[inst.modifierId])
    .filter((m): m is Modifier => Boolean(m));
}

export function getEffectiveFogMode(state: GameState, card: Card, content: ContentDatabase): FogMode {
  const mods = getActiveModifierDefs(state, content);
  // Иммунитет Павла Шифра
  const immune = mods.some((m) => m.immuneToFog);
  // Активный режим Инсайдер («Долгий план» Вэя) всегда побеждает
  if (mods.some((m) => m.fogOverride === 'sign_revealed')) return 'sign_revealed';
  if (card.fogOverride && !immune) return card.fogOverride;
  if (mods.some((m) => m.fogOverride === 'full_fog') && !immune) return 'full_fog';
  if (mods.some((m) => m.fogOverride === 'magnitude_hidden') && !immune) return 'magnitude_hidden';
  return 'none';
}

export function computeEffectiveDeltas(
  rawDeltas: MeterDelta,
  state: GameState,
  content: ContentDatabase,
  card: Card | null,
  ignoreScaling = false
): MeterDelta {
  const mods = getActiveModifierDefs(state, content);
  const chapter = content.chapters.find((c) => c.id === state.chapterId);
  const volMult = ignoreScaling ? 1.0 : getVolatilityMultiplier(state.turn);
  const chapterMult = ignoreScaling ? 1.0 : (chapter?.baseVolatilityMultiplier ?? 1.0);
  const softenMult = state.patchSoftenNextSwipe ? 0.5 : 1.0;
  const mediaStormMult =
    !ignoreScaling && state.flags['__MEDIA_STORM_ACTIVE'] === true ? 1.25 : 1.0;
  const tags = card?.tags ?? [];

  const result: MeterDelta = {};
  const isWarOrCrisisCard =
    tags.includes('war') ||
    tags.includes('military') ||
    tags.includes('crisis') ||
    card?.kind === 'crisis';
  const totalWarDefenseReduction = Math.min(
    0.55,
    mods.reduce((sum, m) => sum + (m.warDefenseBonus ?? 0), 0) +
      (state.megaprojects?.['mp_dome']?.completed ? 0.15 : 0)
  );

  for (const key of METER_KEYS) {
    const base = rawDeltas[key];
    if (base === undefined || base === 0) continue;

    let delta = base * volMult * chapterMult * softenMult * mediaStormMult;

    for (const mod of mods) {
      const mKey = (base > 0 ? `${key}Positive` : `${key}Negative`) as
        | `${MeterKey}Positive`
        | `${MeterKey}Negative`;
      const mult = mod.deltaMultipliers?.[mKey];
      if (mult !== undefined) {
        delta *= mult;
      }

      // Доктрина: усиление положительных сдвигов Техно
      if (mod.techPositiveBonus && key === 'tech' && delta > 0) {
        delta *= 1 + mod.techPositiveBonus;
      }

      // Голд: торговые конфликты не снижают Народ при выборе
      if (mod.tradeNoPublicLoss && key === 'public' && delta < 0 && tags.includes('trade')) {
        delta = 0;
      }

      // Маркус Икс: падения Народа от медиа/скандалов -30%
      if (
        mod.mediaScandalPublicReduce &&
        key === 'public' &&
        delta < 0 &&
        (tags.includes('media') || tags.includes('scandal'))
      ) {
        delta *= 1 - mod.mediaScandalPublicReduce;
      }

      // Громов: штрафы от протестов/утечек/дипфейков -40%
      if (
        mod.protestScandalDeepfakeReduce &&
        delta < 0 &&
        (tags.includes('protest') ||
          tags.includes('scandal') ||
          tags.includes('deepfake') ||
          card?.kind === 'deepfake')
      ) {
        delta *= 1 - mod.protestScandalDeepfakeReduce;
      }

      // Шифр: двойной бонус за разоблачение дипфейка
      if (
        mod.deepfakeRewardMultiplier &&
        delta > 0 &&
        card?.kind === 'deepfake'
      ) {
        delta *= mod.deepfakeRewardMultiplier;
      }

      // Фрейя Норд: эко-карты смягчают негатив и дают мягкий бонус
      if (mod.ecoBonus && tags.includes('eco')) {
        if (delta < 0 && key !== 'economy') delta *= 0.6;
        if (delta > 0 && key === 'public') delta *= 1.25;
      }

      // Владимир Державин: «Вертикаль власти» — -30% штрафов на внешних, военных и кризисных картах
      if (
        mod.foreignCrisisReduce &&
        delta < 0 &&
        (tags.includes('foreign') ||
          tags.includes('trade') ||
          tags.includes('war') ||
          tags.includes('military') ||
          card?.kind === 'crisis')
      ) {
        delta *= 1 - mod.foreignCrisisReduce;
      }

      // Артём Синий: «Ребрендинг» — +25% плюсов на медиа/культуре/дизайне и мягче скандалы
      if (
        mod.cultureMediaBoost &&
        (tags.includes('media') || tags.includes('design') || tags.includes('culture'))
      ) {
        if (delta > 0) delta *= 1 + mod.cultureMediaBoost;
        else if (delta < 0 && key === 'public') delta *= 0.75;
      }
    }

    for (const trait of state.activeTraits ?? []) {
      if (
        trait === 'hawk' &&
        delta > 0 &&
        (key === 'security' || tags.includes('war') || tags.includes('military'))
      ) {
        delta *= 1.1;
      } else if (
        trait === 'peacemaker' &&
        delta < 0 &&
        (tags.includes('foreign') || tags.includes('neighbors') || card?.kind === 'crisis')
      ) {
        delta *= 0.9;
      } else if (trait === 'oligarch' && delta > 0 && key === 'economy') {
        delta *= 1.1;
      } else if (trait === 'technocrat' && delta > 0 && key === 'tech') {
        delta *= 1.1;
      } else if (trait === 'tribune' && delta > 0 && key === 'public') {
        delta *= 1.1;
      }
    }

    // Оборонная доктрина и завершённый «Орбитальный купол» (суммарный кап 55%)
    if (delta < 0 && isWarOrCrisisCard && totalWarDefenseReduction > 0) {
      delta *= 1 - totalWarDefenseReduction;
    }

    if (!ignoreScaling) {
      if (state.runModifier === 'hardcore' && delta < 0) {
        delta *= 1.25;
      } else if (state.runModifier === 'chaos') {
        delta *= 1.15;
      }

      const currentVal = state.meters[key];
      if (delta > 0 && currentVal >= 80) {
        delta *= 0.55;
      } else if (delta > 0 && currentVal >= 65) {
        delta *= 0.72;
      } else if (delta < 0 && currentVal >= 75) {
        delta *= 1.18;
      } else if (delta < 0 && currentVal <= 22) {
        delta *= 0.85;
      }
    }

    const rounded = clamp(Math.round(delta), -35, 35);
    if (rounded !== 0) result[key] = rounded;
  }

  // Фрейя Норд: небольшой бонус Народа на эко-событиях
  if (
    card &&
    tags.includes('eco') &&
    mods.some((m) => m.ecoBonus) &&
    (result.public ?? 0) >= 0 &&
    rawDeltas.public === undefined
  ) {
    result.public = 4;
  }

  return result;
}

export function aggregateChoiceDeltas(
  choiceEffects: { type: string; deltas?: MeterDelta; ignoreScaling?: boolean }[],
  state: GameState,
  content: ContentDatabase,
  card: Card
): MeterDelta {
  const combined: MeterDelta = {};
  for (const eff of choiceEffects) {
    if (eff.type === 'meter' && eff.deltas) {
      const effDeltas = computeEffectiveDeltas(eff.deltas, state, content, card, eff.ignoreScaling);
      for (const k of METER_KEYS) {
        if (effDeltas[k]) {
          combined[k] = (combined[k] ?? 0) + (effDeltas[k] ?? 0);
        }
      }
    }
  }
  return combined;
}

export function willChoiceKill(
  state: GameState,
  direction: SwipeDirection,
  content: ContentDatabase,
  card: Card
): boolean {
  const choice = direction === 'left' ? card.left : card.right;
  const deltas = aggregateChoiceDeltas(
    choice.effects as { type: string; deltas?: MeterDelta; ignoreScaling?: boolean }[],
    state,
    content,
    card
  );
  for (const k of METER_KEYS) {
    const projected = state.meters[k] + (deltas[k] ?? 0);
    if (projected <= 0 || projected >= 100) return true;
  }
  return false;
}

export function computeSwipePreview(
  state: GameState,
  direction: SwipeDirection | null,
  content: ContentDatabase
): SwipePreview {
  const emptyDots = METER_KEYS.reduce(
    (acc, key) => {
      acc[key] = { size: 'none', danger: false };
      return acc;
    },
    {} as Record<MeterKey, MeterPreviewDot>
  );

  if (!direction || !state.currentCardId) {
    return {
      dots: emptyDots,
      showEchoHint: false,
      loyaltyDelta: 0,
      safeHint: false,
      isLethal: false
    };
  }

  const card = content.cardsById[state.currentCardId];
  if (!card || card.kind === 'death') {
    return {
      dots: emptyDots,
      showEchoHint: false,
      loyaltyDelta: 0,
      safeHint: false,
      isLethal: false
    };
  }

  const choice = direction === 'left' ? card.left : card.right;
  const mods = getActiveModifierDefs(state, content);
  const fog = getEffectiveFogMode(state, card, content);
  const revealMeters = new Set<MeterKey>();
  for (const m of mods) {
    if (m.revealMeterSign) revealMeters.add(m.revealMeterSign);
  }
  const hasTelemetry = mods.some((m) => m.alwaysShowTelemetry);
  const hasNeuroHint = mods.some((m) => m.highlightSafeChoiceOnDanger) && state.turn % 2 === 0;

  const deltas = aggregateChoiceDeltas(
    choice.effects as { type: string; deltas?: MeterDelta; ignoreScaling?: boolean }[],
    state,
    content,
    card
  );

  let isLethal = false;
  for (const key of METER_KEYS) {
    const d = deltas[key] ?? 0;
    const abs = Math.abs(d);
    const current = state.meters[key];
    const projected = current + d;
    if (projected <= 0 || projected >= 100) {
      isLethal = true;
    }

    if (fog === 'full_fog' && !revealMeters.has(key)) {
      emptyDots[key] = {
        size: 'hidden',
        danger: current <= 15 || current >= 85
      };
      continue;
    }

    if (abs === 0) {
      emptyDots[key] = { size: 'none', danger: false };
      continue;
    }

    if (fog === 'magnitude_hidden' && !revealMeters.has(key)) {
      emptyDots[key] = {
        size: 'hidden',
        danger: current <= 15 || current >= 85
      };
      continue;
    }

    const willBeDanger =
      projected <= 10 || projected >= 90 || ((current <= 15 || current >= 85) && abs > 0);
    const size =
      abs > 20 || projected <= 5 || projected >= 95
        ? 'critical'
        : abs >= 11
          ? 'large'
          : 'small';

    const showSign = fog === 'sign_revealed' || revealMeters.has(key);
    emptyDots[key] = {
      size,
      danger: willBeDanger,
      sign: showSign ? (d > 0 ? 'up' : 'down') : undefined
    };
  }

  const hasEchoEffect = choice.effects.some((e) => e.type === 'scheduleEvent');
  const showEchoHint = Boolean(choice.showEchoHint || (hasTelemetry && hasEchoEffect));

  let loyaltyDelta = 0;
  for (const e of choice.effects) {
    if (e.type === 'loyalty') loyaltyDelta += e.delta;
  }
  const visibleLoyalty = hasTelemetry || Math.abs(loyaltyDelta) > 0 ? loyaltyDelta : 0;

  const otherDir: SwipeDirection = direction === 'left' ? 'right' : 'left';
  const otherKills = willChoiceKill(state, otherDir, content, card);
  const safeHint = hasNeuroHint && !isLethal && otherKills;

  return {
    dots: emptyDots,
    showEchoHint,
    loyaltyDelta: visibleLoyalty,
    safeHint,
    isLethal
  };
}

export function evaluateUnlockRule(rule: LeaderUnlockRule, meta: MetaState): boolean {
  switch (rule.kind) {
    case 'default':
      return true;
    case 'terms_survived':
      return meta.termsSurvived >= Number(rule.value ?? 1);
    case 'ending_id':
      return meta.discoveredEndingIds.includes(String(rule.value));
    case 'unique_endings':
      return meta.discoveredEndingIds.length >= Number(rule.value ?? 1);
    case 'reach_chapter':
      return meta.reachedChapterIds.includes(String(rule.value));
    case 'deepfakes_caught':
      return meta.deepfakesCaught >= Number(rule.value ?? 1);
    case 'any_of':
      return (rule.rules ?? []).some((sub) => evaluateUnlockRule(sub, meta));
  }
}

export function checkLeaderUnlocks(
  meta: MetaState,
  leaders: PlayableLeaderConfig[]
): { unlockedLeaderIds: string[]; newlyUnlocked: string[] } {
  const set = new Set(meta.unlockedLeaderIds);
  const newlyUnlocked: string[] = [];
  for (const leader of leaders) {
    if (!set.has(leader.id) && evaluateUnlockRule(leader.unlockRule, meta)) {
      set.add(leader.id);
      newlyUnlocked.push(leader.id);
    }
  }
  return { unlockedLeaderIds: Array.from(set), newlyUnlocked };
}

export function getEffectiveTrumpCooldown(
  baseCooldown: number,
  state: GameState,
  content: ContentDatabase
): number {
  const mods = getActiveModifierDefs(state, content);
  let delta = 0;
  for (const m of mods) {
    if (m.trumpCooldownDelta) delta += m.trumpCooldownDelta;
  }
  return Math.max(3, baseCooldown + delta);
}

export function getEffectiveCrisisEscalationMax(
  baseMax: number,
  state: GameState,
  content: ContentDatabase
): number {
  const mods = getActiveModifierDefs(state, content);
  let bonus = 0;
  for (const m of mods) {
    if (m.crisisEscalationBonus) bonus += m.crisisEscalationBonus;
  }
  return baseMax + bonus;
}

export function getEffectivePolicyDuration(
  baseDuration: number | null,
  state: GameState,
  content: ContentDatabase
): number | null {
  if (baseDuration === null) return null;
  const mods = getActiveModifierDefs(state, content);
  let bonus = 0;
  for (const m of mods) {
    if (m.policyDurationBonus) bonus += m.policyDurationBonus;
  }
  return baseDuration + bonus;
}
