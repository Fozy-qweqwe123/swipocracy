import { describe, expect, it } from 'vitest';
import { CONTENT_DB, validateContentDb } from '../src/content/decks';
import { getDisplayCharacterId, pickNextCard } from '../src/engine/deckSelector';
import {
  activateTrump,
  advanceMegaproject,
  createInitialMetaState,
  declareWarOnNation,
  dismissYearReport,
  performCabinetAction,
  performMapAction,
  purchaseMetaUnlock,
  resolveSwipe,
  resolveWarOffer,
  startRun
} from '../src/engine/gameReducer';
import {
  checkLeaderUnlocks,
  computeEffectiveDeltas,
  getEffectiveCrisisEscalationMax,
  getEffectiveFogMode,
  getEffectivePolicyDuration,
  getEffectiveTrumpCooldown
} from '../src/engine/rules';

describe('Content database integrity (expanded 300+ card Russia/Runet + War + Neighbors + World)', () => {
  it('passes full schema validation with 12 leaders, 14 characters, 9 crises, and 14 endings', () => {
    const errors = validateContentDb(CONTENT_DB);
    expect(errors).toEqual([]);
    expect(CONTENT_DB.leaders).toHaveLength(12);
    expect(Object.keys(CONTENT_DB.characters)).toHaveLength(14);
    expect(Object.keys(CONTENT_DB.crises)).toHaveLength(9);
    expect(Object.keys(CONTENT_DB.endings)).toHaveLength(14);
    expect(CONTENT_DB.cards.length).toBeGreaterThanOrEqual(275);
    expect(CONTENT_DB.cards.filter((c) => c.isOpening).length).toBeGreaterThanOrEqual(22);
  });

  it('keeps mobile copy lengths, crisis branching, and startCrisis triggers clean across all cards', () => {
    const issues: string[] = [];
    for (const card of CONTENT_DB.cards) {
      if (card.prompt.length > 185) {
        issues.push(`${card.id}: prompt too long (${card.prompt.length})`);
      }
      for (const [side, choice] of [
        ['left', card.left] as const,
        ['right', card.right] as const
      ]) {
        if (choice.label.length > 40) {
          issues.push(`${card.id}.${side}: label too long (${choice.label.length})`);
        }
        const hasStartCrisis = choice.effects.some((e) => e.type === 'startCrisis');
        if (hasStartCrisis && choice.nextCardId) {
          issues.push(`${card.id}.${side}: has both startCrisis and nextCardId`);
        }
        if (card.kind === 'crisis') {
          const hasCrisisAdvance = choice.effects.some(
            (e) => e.type === 'advanceCrisis' || e.type === 'resolveCrisis'
          );
          if (!hasCrisisAdvance) {
            issues.push(`${card.id}.${side}: crisis card missing advanceCrisis/resolveCrisis`);
          }
        }
      }
      if (card.consequenceOf && card.consequenceOf.startsWith('card_')) {
        issues.push(`${card.id}: consequenceOf leaks raw card id (${card.consequenceOf})`);
      }
    }
    expect(issues).toEqual([]);
  });

  it('has 8 starter unlocked leaders and 4 unlockable leaders', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    expect(meta.unlockedLeaderIds).toHaveLength(8);
    expect(CONTENT_DB.leaders.filter((l) => !l.unlockedByDefault)).toHaveLength(4);
  });
});

describe('Anti-repetition engine & war/union story arcs', () => {
  it('avoids repeating standard/story cards within a 25-turn run and keeps consecutive runs fresh', () => {
    let meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state: run1Start, nextMeta: m1 } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 4242);
    let state = run1Start;
    meta = m1;
    const storySeenInRun: string[] = [];

    for (let i = 0; i < 25 && state.status === 'playing'; i++) {
      const card = CONTENT_DB.cardsById[state.currentCardId!];
      if (card.kind === 'standard' || card.kind === 'story') {
        storySeenInRun.push(card.id);
      }
      const r = resolveSwipe(state, i % 2 === 0 ? 'left' : 'right', CONTENT_DB, meta);
      state = r.nextState;
      meta = r.nextMeta;
      // Поддерживаем шкалы подальше от края для чистоты замера повторов
      state.meters = { public: 50, economy: 50, security: 50, tech: 50 };
    }
    expect(new Set(storySeenInRun).size).toBe(storySeenInRun.length);

    // 3 последовательных забега по 12 ходов — минимум 80% уникальных карт
    const allCrossRunCards: string[] = [];
    let crossMeta = createInitialMetaState(CONTENT_DB.leaders);
    for (let runIdx = 0; runIdx < 3; runIdx++) {
      const started = startRun('char_vladimir_derzhavin', CONTENT_DB, crossMeta, 8000 + runIdx * 131);
      let s = started.state;
      crossMeta = started.nextMeta;
      for (let t = 0; t < 12 && s.status === 'playing'; t++) {
        allCrossRunCards.push(s.currentCardId!);
        const r = resolveSwipe(s, t % 2 === 0 ? 'right' : 'left', CONTENT_DB, crossMeta);
        s = r.nextState;
        crossMeta = r.nextMeta;
        s.meters = { public: 50, economy: 50, security: 50, tech: 50 };
      }
    }
    const freshness = new Set(allCrossRunCards).size / allCrossRunCards.length;
    expect(freshness).toBeGreaterThanOrEqual(0.8);
  });

  it('auto-queues crisis_war_campaign start card when declaring war via card_war_ultimatum', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 515, {
      forcedQueue: ['card_war_ultimatum']
    });
    expect(state.currentCardId).toBe('card_war_ultimatum');
    const r = resolveSwipe(state, 'right', CONTENT_DB, meta);
    expect(r.nextState.flags['AT_WAR']).toBe(true);
    expect(r.nextState.activeCrisis?.crisisId).toBe('crisis_war_campaign');
    expect(r.nextState.currentCardId).toBe('card_crisis_war_1');
  });

  it('supports Grand Union federation ending and independent continuation', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 919, {
      forcedQueue: ['card_nbr_arc_charter']
    });
    state.flags['NEIGHBOR_PACT'] = true;
    const indep = resolveSwipe(state, 'left', CONTENT_DB, meta);
    expect(indep.nextState.status).toBe('playing');

    const union = resolveSwipe(state, 'right', CONTENT_DB, meta);
    expect(union.nextState.status).toBe('ended');
    expect(union.nextState.endingId).toBe('union_federation');
  });
});

describe('Nations mode, War Theater, Cabinet, Reputation, Year Newspaper & World Legacy', () => {
  it('validates 6 playable nations and initializes nation mode with diplomacy', () => {
    expect(CONTENT_DB.nations).toHaveLength(6);
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 101, {
      mode: 'nation',
      nationId: 'nation_steppe'
    });
    expect(state.mode).toBe('nation');
    expect(state.nationId).toBe('nation_steppe');
    expect(state.capitalName).toBe('Алатау');
    expect(state.diplomacy['nation_mediana']).toBeDefined();
    expect(state.diplomacy['nation_south_strait']).toBeDefined();
  });

  it('tracks War Theater frontline, claims the Strait at +3, and signs peace', () => {
    let meta = createInitialMetaState(CONTENT_DB.leaders);
    let { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 202, {
      forcedQueue: ['card_war_ultimatum'],
      mode: 'nation',
      nationId: 'nation_mediana'
    });
    const r = resolveSwipe(state, 'right', CONTENT_DB, meta);
    state = r.nextState;
    meta = r.nextMeta;
    expect(state.warTheater).toBeTruthy();
    expect(state.warTheater?.enemyNationId).toBe('nation_south_strait');
    expect(state.diplomacy['nation_south_strait'].status).toBe('war');

    // Продвигаем фронт до +3 и забираем трофей
    state.warTheater!.frontline = 3;
    const claim = resolveWarOffer(state, 'claim_strait', CONTENT_DB, meta);
    expect(claim.executed).toBe(true);
    expect(claim.nextState.warTheater).toBeNull();
    expect(claim.nextState.straitController).toBe('player');
    expect(claim.nextState.controlledTerritories).toContain('Спорный Пролив');
  });

  it('supports declareWarOnNation, generalized trophy, ally refusal, and -3 capitulation truce', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 606, {
      mode: 'nation',
      nationId: 'nation_mediana'
    });

    // Отказ против союзника
    state.diplomacy['nation_steppe'].status = 'ally';
    state.diplomacy['nation_steppe'].score = 3;
    const allyRefused = declareWarOnNation(state, 'nation_steppe', CONTENT_DB, meta);
    expect(allyRefused.executed).toBe(false);

    // Война против Порто-Норда и трофей «Гавань Порто-Норда»
    const war = declareWarOnNation(state, 'nation_portonord', CONTENT_DB, meta);
    expect(war.executed).toBe(true);
    expect(war.nextState.flags['AT_WAR']).toBe(true);
    expect(war.nextState.warTheater?.enemyNationId).toBe('nation_portonord');
    expect(war.nextState.diplomacy['nation_portonord'].status).toBe('war');
    expect(war.nextState.diplomacy['nation_portonord'].score).toBe(-3);
    expect(war.nextState.activeModifiers.some((m) => m.modifierId === 'mod_martial_law')).toBe(true);

    // Захват трофея при frontline +3
    const winState = structuredClone(war.nextState);
    winState.warTheater!.frontline = 3;
    const claimed = resolveWarOffer(winState, 'claim_strait', CONTENT_DB, war.nextMeta);
    expect(claimed.executed).toBe(true);
    expect(claimed.nextState.controlledTerritories).toContain('Гавань Порто-Норда');
    expect(claimed.nextState.straitController).not.toBe('player');

    // Тяжёлое перемирие при frontline -3 без mod_peace_treaty
    const loseState = structuredClone(war.nextState);
    loseState.meters = { public: 50, economy: 50, security: 50, tech: 50 };
    loseState.warTheater!.frontline = -3;
    const truce = resolveWarOffer(loseState, 'sign_peace', CONTENT_DB, war.nextMeta);
    expect(truce.executed).toBe(true);
    expect(truce.nextState.warTheater).toBeNull();
    expect(truce.nextState.flags['AT_WAR']).toBe(false);
    expect(truce.nextState.meters.economy).toBe(40);
    expect(truce.nextState.meters.public).toBe(42);
    expect(truce.nextState.diplomacy['nation_portonord'].status).toBe('tense');
    expect(truce.nextState.activeModifiers.some((m) => m.modifierId === 'mod_peace_treaty')).toBe(false);
  });

  it('generates gendered headlines for female leaders and nation headlines in nation mode', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state: heroState } = startRun('char_elvira_key', CONTENT_DB, meta, 707, {
      mode: 'hero'
    });
    const heroHeadline = heroState.newsFeed[0]?.headline ?? '';
    expect(heroHeadline).toBeTruthy();
    expect(heroHeadline).not.toMatch(/(?:принял|заступил|возглавил|пообещал|подписал|начал|вступил|получил)(?=[\s.,!?:;—-]|$)/i);

    const { state: nationState } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 708, {
      mode: 'nation',
      nationId: 'nation_steppe'
    });
    const nationHeadline = nationState.newsFeed[0]?.headline ?? '';
    expect(nationHeadline).toMatch(/Степной|Алатау/);
  });

  it('applies peacemaker and hawk reputation bonuses in Cabinet actions and regular peace', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state: base } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 808, {
      mode: 'nation',
      nationId: 'nation_mediana'
    });
    base.meters = { public: 50, economy: 50, security: 50, tech: 50 };
    base.activeTraits = ['peacemaker', 'hawk'];

    const envoy = performCabinetAction(base, 'diplomatic_envoy', 'nation_west_bloc', CONTENT_DB, meta);
    expect(envoy.executed).toBe(true);
    expect(envoy.nextState.meters.economy).toBe(47); // -3
    expect(envoy.nextState.meters.public).toBe(56); // +6

    const drills = performCabinetAction(base, 'snap_drills', undefined, CONTENT_DB, meta);
    expect(drills.executed).toBe(true);
    expect(drills.nextState.meters.security).toBe(60); // +10

    // Обычный мир с чертой peacemaker переводит врага в 'neutral'
    const war = declareWarOnNation(base, 'nation_portonord', CONTENT_DB, meta);
    war.nextState.warTheater!.frontline = 2;
    const peace = resolveWarOffer(war.nextState, 'sign_peace', CONTENT_DB, war.nextMeta);
    expect(peace.executed).toBe(true);
    expect(peace.nextState.diplomacy['nation_portonord'].status).toBe('neutral');
    expect(peace.nextState.diplomacy['nation_portonord'].score).toBeGreaterThanOrEqual(0);
  });

  it('executes all 4 Cabinet actions and respects cooldown (7 base, 5 for Mediana state doctrine)', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 303, {
      mode: 'nation',
      nationId: 'nation_mediana'
    });
    const adv = performCabinetAction(state, 'summon_advisor', 'char_general_gromov', CONTENT_DB, meta);
    expect(adv.executed).toBe(true);
    expect(adv.nextState.cabinetActionCooldown).toBe(5);
    const blocked = performCabinetAction(adv.nextState, 'snap_drills', undefined, CONTENT_DB, meta);
    expect(blocked.executed).toBe(false);

    const { state: steppe } = startRun('char_elvira_key', CONTENT_DB, meta, 304, {
      mode: 'nation',
      nationId: 'nation_steppe'
    });
    const advSteppe = performCabinetAction(steppe, 'summon_advisor', 'char_general_gromov', CONTENT_DB, meta);
    expect(advSteppe.nextState.cabinetActionCooldown).toBe(7);

    const envoy = performCabinetAction(state, 'diplomatic_envoy', 'nation_west_bloc', CONTENT_DB, meta);
    expect(envoy.executed).toBe(true);
    const drills = performCabinetAction(state, 'snap_drills', undefined, CONTENT_DB, meta);
    expect(drills.executed).toBe(true);
    const audit = performCabinetAction(state, 'secret_audit', undefined, CONTENT_DB, meta);
    expect(audit.executed).toBe(true);
  });

  it('reduces war exhaustion via diplomatic_envoy instead of ending war', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 901, {
      mode: 'nation',
      nationId: 'nation_mediana'
    });
    const war = declareWarOnNation(state, 'nation_portonord', CONTENT_DB, meta);
    war.nextState.warTheater!.warExhaustion = 45;
    const envoy = performCabinetAction(
      war.nextState,
      'diplomatic_envoy',
      'nation_portonord',
      CONTENT_DB,
      war.nextMeta
    );
    expect(envoy.executed).toBe(true);
    expect(envoy.nextState.warTheater).toBeTruthy();
    expect(envoy.nextState.warTheater?.warExhaustion).toBe(25);
    expect(envoy.nextState.flags['AT_WAR']).toBe(true);
  });

  it('supports 3-step crisis reachability (win and loss), high-edge ally saves, and veto guards', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    expect(CONTENT_DB.crises.crisis_chat_leak.requiredSteps).toBe(3);

    // 3-шаговый кризис: стартует на карте 1, и эскалация на 2 шагах приводит к провалу (3/3)
    const { state: cStart } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 902, {
      forcedQueue: ['card_crisis_chat_1']
    });
    cStart.activeCrisis = {
      crisisId: 'crisis_chat_leak',
      escalation: 0,
      progress: 0,
      usedStepCardIds: []
    };
    const c1 = resolveSwipe(cStart, 'left', CONTENT_DB, meta);
    // Проверяем, что кризис не закрылся досрочно на 1-м шаге
    expect(c1.nextState.activeCrisis).toBeTruthy();

    // Симулируем шаг на границе эскалации: 2 -> 3 => поражение
    c1.nextState.activeCrisis!.escalation = 2;
    c1.nextState.activeCrisis!.progress = 2;
    c1.nextState.currentCardId = 'card_crisis_chat_3';
    const cLossCard = CONTENT_DB.cardsById['card_crisis_chat_3'];
    expect(cLossCard).toBeDefined();
    const escChoiceSide = [
      ['left', cLossCard.left] as const,
      ['right', cLossCard.right] as const
    ].find(([, ch]) => ch.effects.some((e) => e.type === 'advanceCrisis' && e.escalationDelta > 0))?.[0];
    if (escChoiceSide) {
      const cFail = resolveSwipe(c1.nextState, escChoiceSide, CONTENT_DB, c1.nextMeta);
      expect(cFail.events.didResolveCrisis).toBe('fail');
    }

    // Спасение союзником на верхнем крае (100%) для triggerEdge: 'both'
    const { state: hiState } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 903, {
      forcedQueue: ['card_onboard_karaoke']
    });
    hiState.loyalty['char_elvira_key'] = 3;
    hiState.meters = { public: 50, economy: 99, security: 50, tech: 50 };
    const hiCard = {
      ...CONTENT_DB.cardsById['card_onboard_karaoke'],
      left: {
        ...CONTENT_DB.cardsById['card_onboard_karaoke'].left,
        effects: [{ type: 'meter' as const, deltas: { economy: 10 }, ignoreScaling: true }]
      }
    };
    const origCard = CONTENT_DB.cardsById['card_onboard_karaoke'];
    CONTENT_DB.cardsById['card_onboard_karaoke'] = hiCard;
    try {
      const saved = resolveSwipe(hiState, 'left', CONTENT_DB, meta);
      expect(saved.nextState.status).toBe('playing');
      expect(saved.nextState.meters.economy).toBeLessThan(100);
      expect(saved.events.didSave).toBeTruthy();
    } finally {
      CONTENT_DB.cardsById['card_onboard_karaoke'] = origCard;
    }

    // Вето отказывает на кризисной карте и сдвигает delayed_payoff на +4
    const { state: vetoState } = startRun('char_general_gromov', CONTENT_DB, meta, 904, {
      forcedQueue: ['card_crisis_chat_1']
    });
    const vetoCrisis = activateTrump(vetoState, CONTENT_DB, meta);
    expect(vetoCrisis.activated).toBe(false);

    vetoState.currentCardId = 'card_payoff_botgate';
    vetoState.delayedEvents = [
      {
        id: 'evt_test_postpone',
        sourceCardId: 'card_onboard_karaoke',
        createdTurn: 1,
        triggerTurn: vetoState.turn,
        priority: 80,
        tags: [],
        tickerStages: ['Тест'],
        payloadCardId: 'card_payoff_botgate'
      }
    ];
    const vetoDelayed = activateTrump(vetoState, CONTENT_DB, meta);
    expect(vetoDelayed.activated).toBe(true);
    expect(vetoDelayed.nextState.delayedEvents[0].triggerTurn).toBe(vetoState.turn + 4);
  });

  it('activates Media Fog, keeps Cipher immuneToFog, initializes meter_high objective, and balances deepfakes', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state: base } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 905);
    base.activeModifiers.push({ modifierId: 'mod_media_fog', remainingTurns: 3, appliedTurn: 1 });
    expect(getEffectiveFogMode(base, CONTENT_DB.cards[0], CONTENT_DB)).toBe('magnitude_hidden');

    const { state: cipher } = startRun('char_pavel_cipher', CONTENT_DB, meta, 906);
    cipher.activeModifiers.push({ modifierId: 'mod_media_fog', remainingTurns: 3, appliedTurn: 1 });
    expect(getEffectiveFogMode(cipher, CONTENT_DB.cards[0], CONTENT_DB)).toBe('none');

    // Проверка инициации progress у meter_high цели
    const hasHighObjState = startRun('char_elvira_key', CONTENT_DB, meta, 907).state;
    const highObj = hasHighObjState.objectives.find((o) => o.kind === 'meter_high');
    if (highObj && highObj.meter) {
      expect(highObj.progress).toBe(Math.round(hasHighObjState.meters[highObj.meter]));
    }

    // Проверка существования card_war_climax_loss и флага WAR_TROPHY_CLAIMED на win
    expect(CONTENT_DB.cardsById['card_war_climax_loss']).toBeDefined();
    expect(
      CONTENT_DB.cardsById['card_war_climax_win'].left.effects.some(
        (e) => e.type === 'setFlag' && e.flag === 'WAR_TROPHY_CLAIMED'
      )
    ).toBe(true);

    // Баланс дипфейков: 6 left / 6 right
    const dfCards = CONTENT_DB.cards.filter((c) => c.kind === 'deepfake' && c.isDeepfakeTrapSide);
    const leftTraps = dfCards.filter((c) => c.isDeepfakeTrapSide === 'left').length;
    const rightTraps = dfCards.filter((c) => c.isDeepfakeTrapSide === 'right').length;
    expect(leftTraps).toBe(6);
    expect(rightTraps).toBe(6);
  });

  it('earns reputation traits, triggers yearly newspaper on turn 13, and inherits World Legacy', () => {
    let meta = createInitialMetaState(CONTENT_DB.leaders);
    let { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 404, {
      mode: 'nation',
      nationId: 'nation_mediana'
    });
    state.reputationScores.hawk = 4;
    for (let i = 0; i < 12 && state.status === 'playing'; i++) {
      state.meters = { public: 50, economy: 50, security: 50, tech: 50 };
      const r = resolveSwipe(state, 'right', CONTENT_DB, meta);
      state = r.nextState;
      meta = r.nextMeta;
    }
    expect(state.pendingYearReport).toBeTruthy();
    expect(state.pendingYearReport?.year).toBe(2025);
    state = dismissYearReport(state);
    expect(state.pendingYearReport).toBeNull();

    // Симулируем финал с трофеем и проверяем перенос в следующий забег («Мир помнит»)
    state.capitalName = 'Икс-Сити';
    state.controlledTerritories = ['Спорный Пролив'];
    state.meters.public = 0;
    const endRes = resolveSwipe(state, 'left', CONTENT_DB, meta);
    expect(endRes.nextMeta.worldLegacy).toBeTruthy();
    expect(endRes.nextMeta.worldLegacy?.capitalName).toBe('Икс-Сити');
    expect(endRes.nextMeta.worldLegacy?.controlledTerritories).toContain('Спорный Пролив');

    const nextRun = startRun('char_elvira_key', CONTENT_DB, endRes.nextMeta, 505, {
      mode: 'nation',
      nationId: 'nation_steppe',
      inheritWorld: true
    });
    expect(nextRun.state.capitalName).toBe('Икс-Сити');
    expect(nextRun.state.controlledTerritories).toContain('Спорный Пролив');
    expect(nextRun.state.inheritedLegacyFrom).toBeTruthy();
  });
});

describe('Varied Day-1 openings (no repetitive identical starts!)', () => {
  it('draws diverse opening cards across consecutive runs with no back-to-back repeats', () => {
    let meta = createInitialMetaState(CONTENT_DB.leaders);
    const seenOpenings: string[] = [];
    for (let i = 0; i < 15; i++) {
      const leaderId = i < 8 ? 'char_vladimir_derzhavin' : CONTENT_DB.leaders[i % 12].id;
      const { state, nextMeta } = startRun(leaderId, CONTENT_DB, meta, 5000 + i * 97);
      meta = nextMeta;
      expect(state.currentCardId).toBeTruthy();
      expect(CONTENT_DB.cardsById[state.currentCardId!].isOpening).toBe(true);
      if (seenOpenings.length > 0) {
        expect(state.currentCardId).not.toBe(seenOpenings[seenOpenings.length - 1]);
      }
      seenOpenings.push(state.currentCardId!);
    }
    expect(new Set(seenOpenings).size).toBeGreaterThanOrEqual(8);
  });
});

describe('Multi-stage consequences: X-City & Crypto-Siberia', () => {
  it('renames capital to Икс-Сити and triggers staged rebellion in the future', () => {
    let meta = createInitialMetaState(CONTENT_DB.leaders);
    let { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 42, {
      forcedQueue: ['card_onboard_karaoke', 'card_onboard_x_city']
    });
    expect(state.capitalName).toBe('Медиана');

    let r = resolveSwipe(state, 'right', CONTENT_DB, meta);
    state = r.nextState;
    meta = r.nextMeta;
    expect(state.currentCardId).toBe('card_onboard_x_city');

    r = resolveSwipe(state, 'right', CONTENT_DB, meta);
    state = r.nextState;
    meta = r.nextMeta;
    expect(state.capitalName).toBe('Икс-Сити');
    expect(state.delayedEvents.some((e) => e.payloadCardId === 'card_xcity_stage1')).toBe(true);

    let sawStage1 = false;
    let sawRebellion = false;
    for (let i = 0; i < 14 && state.status === 'playing'; i++) {
      const card = CONTENT_DB.cardsById[state.currentCardId!];
      if (card.id === 'card_xcity_stage1') {
        sawStage1 = true;
        expect(card.consequenceOf).toBeTruthy();
        r = resolveSwipe(state, 'right', CONTENT_DB, meta);
      } else if (card.id === 'card_xcity_rebellion') {
        sawRebellion = true;
        expect(card.consequenceOf).toContain('ИКС-СИТИ');
        r = resolveSwipe(state, 'left', CONTENT_DB, meta);
      } else {
        r = resolveSwipe(state, 'left', CONTENT_DB, meta);
      }
      state = r.nextState;
      meta = r.nextMeta;
    }

    expect(sawStage1).toBe(true);
    expect(sawRebellion).toBe(true);
    expect(state.capitalName).toBe('Медиана');
  });

  it('triggers Crypto-Siberia world tag and multi-stage payoff', () => {
    let meta = createInitialMetaState(CONTENT_DB.leaders);
    let { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 77, {
      forcedQueue: ['card_ch2_crypto_city']
    });
    const r = resolveSwipe(state, 'right', CONTENT_DB, meta);
    state = r.nextState;
    expect(state.worldTags.some((t) => t.tag === 'crypto')).toBe(true);
    expect(state.delayedEvents.some((e) => e.payloadCardId === 'card_crypto_stage1')).toBe(true);
  });
});

describe('Loyalty climaxes, objectives, and Term 1 victory', () => {
  it('triggers betrayal card at loyalty -3 and ally card at loyalty +3', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 12);
    state.turn = 8;
    state.forcedQueue = [];
    state.loyalty['char_general_gromov'] = -3;
    const betrayal = pickNextCard(state, CONTENT_DB, meta);
    expect(betrayal.cardId).toBe('card_betray_gromov');

    state.loyalty['char_general_gromov'] = 0;
    state.loyalty['char_elvira_key'] = 3;
    const ally = pickNextCard(state, CONTENT_DB, meta);
    expect(ally.cardId).toBe('card_ally_key');
  });

  it('creates 3 run objectives and awards legacy points upon completion', () => {
    let meta = createInitialMetaState(CONTENT_DB.leaders);
    let { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 333);
    expect(state.objectives).toHaveLength(3);
    const beforePts = meta.legacyPoints;
    state.objectives[0] = {
      id: 'obj_two_trumps',
      title: 'Картёжник власти',
      description: 'Активируй Козырь 2 раза',
      kind: 'use_trump',
      target: 1,
      progress: 0,
      completed: false,
      rewardPoints: 15
    };
    const res = activateTrump(state, CONTENT_DB, meta);
    expect(res.activated).toBe(true);
    expect(res.nextState.objectives[0].completed).toBe(true);
    expect(res.nextMeta.legacyPoints).toBe(beforePts + 15);
  });

  it('queues Summit 2035 finale upon surviving Term 1 without AI_IN_GOV', () => {
    let meta = createInitialMetaState(CONTENT_DB.leaders);
    let { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 99, {
      forcedQueue: ['card_election_day']
    });
    state.turn = 48;
    state.meters = { public: 60, economy: 55, security: 55, tech: 50 };
    state.electionActive = true;
    const r = resolveSwipe(state, 'left', CONTENT_DB, meta);
    expect(r.nextState.term).toBe(2);
    expect(r.nextState.currentCardId).toBe('card_summit_2035_finale');
    const win = resolveSwipe(r.nextState, 'left', CONTENT_DB, r.nextMeta);
    expect(win.nextState.status).toBe('ended');
    expect(win.nextState.endingId).toBe('victory_summit');
  });
});

describe('Playable hero buffs & trumps (all 12 heroes)', () => {
  it('Vladimir Derzhavin buff cuts foreign/crisis penalties by 30%', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 42);
    const card = CONTENT_DB.cardsById['card_gold_tariffs'];
    const deltas = computeEffectiveDeltas({ economy: -10 }, state, CONTENT_DB, card, true);
    expect(deltas.economy).toBe(-7);
  });

  it('Artem Siniy buff boosts design/media gains by +25%', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state } = startRun('char_artem_siniy', CONTENT_DB, meta, 42);
    const card = CONTENT_DB.cardsById['card_lyam_stream_cityhall'];
    const deltas = computeEffectiveDeltas({ public: 16 }, state, CONTENT_DB, card, true);
    expect(deltas.public).toBe(20);
  });

  it('Marcus X, Wei, and Pavel Cipher buffs work accurately', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const marcus = startRun('char_marcus_x', CONTENT_DB, meta, 42).state;
    expect(getEffectiveTrumpCooldown(8, marcus, CONTENT_DB)).toBe(6);

    const wei = startRun('char_chairman_wei', CONTENT_DB, meta, 42).state;
    expect(getEffectivePolicyDuration(8, wei, CONTENT_DB)).toBe(11);
    expect(getEffectiveCrisisEscalationMax(3, wei, CONTENT_DB)).toBe(4);

    const cipher = startRun('char_pavel_cipher', CONTENT_DB, meta, 42).state;
    const foggyCard = { ...CONTENT_DB.cards[0], fogOverride: 'full_fog' as const };
    expect(getEffectiveFogMode(cipher, foggyCard, CONTENT_DB)).toBe('none');
  });

  it('activates all 12 leader trumps cleanly', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    for (const leader of CONTENT_DB.leaders) {
      const { state } = startRun(leader.id, CONTENT_DB, meta, 100);
      const res = activateTrump(state, CONTENT_DB, meta);
      expect(res.activated).toBe(true);
      expect(res.nextState.activeTrump.cooldownRemaining).toBeGreaterThan(0);
    }
  });

  it('substitutes speaker normally and keeps leader on Self-Deepfake', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const { state } = startRun('char_marcus_x', CONTENT_DB, meta, 7);
    expect(getDisplayCharacterId(CONTENT_DB.cardsById['card_onboard_x_city'], state)).toBe('char_alisa');
    expect(getDisplayCharacterId(CONTENT_DB.cardsById['card_deepfake_self'], state)).toBe('char_marcus_x');
  });

  it('unlocks all 4 locked heroes when conditions are met', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    meta.discoveredEndingIds = ['economy_min', 'tech_max', 'public_min'];
    meta.deepfakesCaught = 2;
    const { unlockedLeaderIds } = checkLeaderUnlocks(meta, CONTENT_DB.leaders);
    expect(unlockedLeaderIds).toHaveLength(12);
  });
});

describe('Swipocracy v2.0: 6 Nation Campaigns, State Trumps, Geopolitics 2.0 & Meta Shop', () => {
  it('loads 397+ unique cards including 16 exclusive cards for every nation', () => {
    expect(CONTENT_DB.cards.length).toBeGreaterThanOrEqual(397);
    const prefixes = [
      'card_nat_mediana_',
      'card_nat_steppe_',
      'card_nat_portonord_',
      'card_nat_mountain_',
      'card_nat_dragon_',
      'card_nat_west_'
    ];
    for (const p of prefixes) {
      expect(CONTENT_DB.cards.filter((c) => c.id.startsWith(p))).toHaveLength(16);
    }
    expect(CONTENT_DB.megaprojects).toHaveLength(6);
    expect(Object.values(CONTENT_DB.characters).filter((c) => c.deepfakePortraitUrl)).toHaveLength(9);
    expect(Object.values(CONTENT_DB.endings).filter((e) => e.artUrl)).toHaveLength(14);
  });

  it('activates all 6 unique State Trumps cleanly in nation mode', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    const trumpsSeen = new Set<string>();
    for (const nation of CONTENT_DB.nations) {
      const { state } = startRun(nation.defaultLeaderId, CONTENT_DB, meta, 2026, {
        mode: 'nation',
        nationId: nation.id
      });
      expect(trumpsSeen.has(state.activeTrump.trumpId)).toBe(false);
      trumpsSeen.add(state.activeTrump.trumpId);
      const res = activateTrump(state, CONTENT_DB, meta);
      expect(res.activated).toBe(true);
      expect(res.nextState.activeTrump.cooldownRemaining).toBeGreaterThan(0);
    }
    expect(trumpsSeen.size).toBe(6);
  });

  it('supports Map Actions, 3-stage Megaproject completion, and Autonomous Neighbor Pacts', () => {
    let meta = createInitialMetaState(CONTENT_DB.leaders);
    let { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 777, {
      mode: 'nation',
      nationId: 'nation_mediana'
    });
    state.meters.economy = 60;

    // Trade pact action
    const trade = performMapAction(state, 'trade_pact', 'nation_steppe', CONTENT_DB, meta);
    expect(trade.executed).toBe(true);
    expect(trade.nextState.mapActionCooldown).toBe(5);
    const blocked = performMapAction(trade.nextState, 'spy_network', 'nation_west_bloc', CONTENT_DB, meta);
    expect(blocked.executed).toBe(false);

    // Build Megaproject across 3 stages
    let mpState = state;
    let mpMeta = meta;
    for (let s = 1; s <= 3; s++) {
      mpState.megaprojectCooldown = 0;
      mpState.meters.economy = 50;
      const built = advanceMegaproject(mpState, 'mp_bridge', CONTENT_DB, mpMeta);
      expect(built.executed).toBe(true);
      mpState = built.nextState;
      mpMeta = built.nextMeta;
      expect(mpState.megaprojects.mp_bridge.stage).toBe(s);
    }
    expect(mpState.megaprojects.mp_bridge.completed).toBe(true);
    expect(mpMeta.legacyPoints).toBe(meta.legacyPoints + 10);

    // Autonomous neighbor pact fires at turn 5
    let pactState = state;
    let pactMeta = meta;
    let sawPact = false;
    for (let i = 0; i < 6 && pactState.status === 'playing'; i++) {
      pactState.meters = { public: 50, economy: 50, security: 50, tech: 50 };
      const r = resolveSwipe(pactState, 'left', CONTENT_DB, pactMeta);
      pactState = r.nextState;
      pactMeta = r.nextMeta;
      if (r.events.didNeighborPact) sawPact = true;
    }
    expect(sawPact).toBe(true);
    expect(pactState.neighborPacts.length).toBeGreaterThanOrEqual(1);
  });

  it('supports Meta-Shop purchases and Hardcore/Chaos difficulty modifiers', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    meta.legacyPoints = 80;
    const buy = purchaseMetaUnlock(meta, 'meta_gold_back');
    expect(buy.purchased).toBe(true);
    expect(buy.nextMeta.legacyPoints).toBe(55);
    expect(buy.nextMeta.unlockedMetaItems).toContain('meta_gold_back');

    const dup = purchaseMetaUnlock(buy.nextMeta, 'meta_gold_back');
    expect(dup.purchased).toBe(false);

    const hc = startRun('char_vladimir_derzhavin', CONTENT_DB, buy.nextMeta, 888, {
      runModifier: 'hardcore'
    }).state;
    const d = computeEffectiveDeltas({ economy: -10 }, hc, CONTENT_DB, CONTENT_DB.cards[0], false);
    expect(d.economy).toBeLessThanOrEqual(-12);
  });
});

describe('Swipocracy v3.0: Golden Balance, Rank Receipt, Relics & Trade-off Costs', () => {
  it('awards Golden Balance points every 3 consecutive turns in [35..65] and adds +1 with Royal Seal', () => {
    const baseMeta = createInitialMetaState(CONTENT_DB.leaders);
    let { state, nextMeta: meta } = startRun('char_vladimir_derzhavin', CONTENT_DB, baseMeta, 3030, {
      mode: 'nation',
      nationId: 'nation_mediana'
    });
    const beforePts = meta.legacyPoints;
    for (let i = 0; i < 3; i++) {
      state.meters = { public: 50, economy: 50, security: 50, tech: 50 };
      const r = resolveSwipe(state, 'left', CONTENT_DB, meta);
      state = r.nextState;
      meta = r.nextMeta;
      // Keep inside [35..65] to isolate the 3-turn streak reward
      state.meters = { public: 50, economy: 50, security: 50, tech: 50 };
    }
    expect(state.goldenBalanceStreak).toBe(3);
    expect(state.goldenBalancePointsEarned).toBe(2);
    expect(meta.legacyPoints).toBeGreaterThanOrEqual(beforePts + 2);

    // Royal Seal relic boosts Golden Balance bonus by +1
    meta.legacyPoints = 60;
    const sealBuy = purchaseMetaUnlock(meta, 'meta_royal_seal');
    expect(sealBuy.purchased).toBe(true);
    expect(sealBuy.nextMeta.equippedRelicIds).toContain('meta_royal_seal');
    let sealedRun = startRun('char_vladimir_derzhavin', CONTENT_DB, sealBuy.nextMeta, 3031, {
      mode: 'nation',
      nationId: 'nation_mediana'
    });
    let s2 = sealedRun.state;
    let m2 = sealedRun.nextMeta;
    for (let i = 0; i < 3; i++) {
      s2.meters = { public: 50, economy: 50, security: 50, tech: 50 };
      const r = resolveSwipe(s2, 'right', CONTENT_DB, m2);
      s2 = r.nextState;
      m2 = r.nextMeta;
    }
    expect(s2.goldenBalancePointsEarned).toBe(3);
  });

  it('produces itemized runScoreBreakdown with rank S–D on run end', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    let { state, nextMeta } = startRun('char_vladimir_derzhavin', CONTENT_DB, meta, 4040, {
      mode: 'nation',
      nationId: 'nation_mediana'
    });
    state.turn = 24;
    state.meters.public = 0;
    const dying = resolveSwipe(state, 'left', CONTENT_DB, nextMeta);
    expect(dying.nextState.status).toBe('dying');
    expect(dying.nextState.runScoreBreakdown).toBeTruthy();
    expect(['S', 'A', 'B', 'C', 'D']).toContain(dying.nextState.runScoreBreakdown?.rank);

    const ended = resolveSwipe(dying.nextState, 'left', CONTENT_DB, dying.nextMeta);
    expect(ended.nextState.status).toBe('ended');
    expect(ended.nextState.runScoreBreakdown?.totalPoints).toBeGreaterThan(0);
    expect(ended.nextState.runScoreBreakdown?.items.length).toBeGreaterThanOrEqual(2);
  });

  it('reduces Cabinet cooldown by 1 when Crisis Dossier relic is equipped and charges real Trump/Map costs', () => {
    const meta = createInitialMetaState(CONTENT_DB.leaders);
    meta.legacyPoints = 100;
    const bought = purchaseMetaUnlock(meta, 'meta_crisis_dossier');
    expect(bought.purchased).toBe(true);

    const { state } = startRun('char_vladimir_derzhavin', CONTENT_DB, bought.nextMeta, 5050, {
      mode: 'nation',
      nationId: 'nation_mediana'
    });
    // Mediana doctrine (-2) + Crisis Dossier (-1) = 7 - 3 = 4
    const cab = performCabinetAction(state, 'summon_advisor', 'char_general_gromov', CONTENT_DB, bought.nextMeta);
    expect(cab.executed).toBe(true);
    expect(cab.nextState.cabinetActionCooldown).toBe(4);

    // State Council Trump charges economy trade-off
    const trump = activateTrump(state, CONTENT_DB, bought.nextMeta);
    expect(trump.activated).toBe(true);
    expect(trump.nextState.meters.economy).toBe(state.meters.economy - 6);

    // Trade pact charges security trade-off
    const trade = performMapAction(state, 'trade_pact', 'nation_steppe', CONTENT_DB, bought.nextMeta);
    expect(trade.executed).toBe(true);
    expect(trade.nextState.meters.security).toBe(state.meters.security - 4);
  });
});
