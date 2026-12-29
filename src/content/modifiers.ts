import type { Modifier, TrumpCard } from '../engine/types';

export const MODIFIERS: Record<string, Modifier> = {
  // === 12 БАФФОВ ПРИ ВЫБОРЕ ГЕРОЕВ ===
  mod_buff_derzhavin: {
    id: 'mod_buff_derzhavin',
    name: 'Вертикаль власти',
    shortLabel: 'ВЕРТИКАЛЬ',
    description: '-30% штрафов от внешних конфликтов, торговли и кризисов.',
    kind: 'leader_buff',
    icon: 'shield',
    accentHex: '#E5536A',
    durationTurns: null,
    foreignCrisisReduce: 0.3
  },
  mod_buff_cipher: {
    id: 'mod_buff_cipher',
    name: 'Сквозное шифрование',
    shortLabel: 'ШИФР',
    description: 'Иммунитет к Туману Медиа; доп. подсказка и ×2 бонус за дипфейки.',
    kind: 'leader_buff',
    icon: 'lock',
    accentHex: '#4BBFE0',
    durationTurns: null,
    immuneToFog: true,
    deepfakeRewardMultiplier: 2.0
  },
  mod_buff_siniy: {
    id: 'mod_buff_siniy',
    name: 'Ребрендинг всея Руси',
    shortLabel: 'ДИЗАЙН',
    description: '+25% плюсов от медиа и дизайна; падения Народа от хейта -25%.',
    kind: 'leader_buff',
    icon: 'star',
    accentHex: '#4BBFE0',
    durationTurns: null,
    cultureMediaBoost: 0.25
  },
  mod_buff_lyam: {
    id: 'mod_buff_lyam',
    name: 'Вирусный донат',
    shortLabel: 'ХАЙП',
    description: '+25% к плюсам Народа; раз в 10 ходов негатив становится мемом (+5 Народ).',
    kind: 'leader_buff',
    icon: 'people',
    accentHex: '#B48CE8',
    durationTurns: null,
    deltaMultipliers: { publicPositive: 1.25 },
    memeFlipEveryTurns: 10
  },
  mod_buff_gromov: {
    id: 'mod_buff_gromov',
    name: 'Режим тишины',
    shortLabel: 'ТИШИНА',
    description: 'Штрафы от бунтов, утечек и дипфейков -40%; силовой порог Выборов 55.',
    kind: 'leader_buff',
    icon: 'shield',
    accentHex: '#E5536A',
    durationTurns: null,
    protestScandalDeepfakeReduce: 0.4,
    electionAdminThresholdOverride: 55
  },
  mod_buff_gold: {
    id: 'mod_buff_gold',
    name: 'Искусство Сделки',
    shortLabel: 'СДЕЛКА',
    description: '+25% к плюсам Казны; торговые конфликты не бьют по Народу при выборе.',
    kind: 'leader_buff',
    icon: 'coin',
    accentHex: '#E6B85C',
    durationTurns: null,
    deltaMultipliers: { economyPositive: 1.25 },
    tradeNoPublicLoss: true
  },
  mod_buff_marcus: {
    id: 'mod_buff_marcus',
    name: 'Владелец Алгоритма',
    shortLabel: 'АЛГОРИТМ',
    description: 'Падения Народа от медиаскандалов -30%; КД Козыря быстрее на 2 хода.',
    kind: 'leader_buff',
    icon: 'chip',
    accentHex: '#4BBFE0',
    durationTurns: null,
    mediaScandalPublicReduce: 0.3,
    trumpCooldownDelta: -2
  },
  mod_buff_wei: {
    id: 'mod_buff_wei',
    name: 'Стратегия на 100 лет',
    shortLabel: '100 ЛЕТ',
    description: 'Все Указы действуют на +3 хода дольше; Кризисы выдерживают 4 эскалации.',
    kind: 'leader_buff',
    icon: 'shield',
    accentHex: '#E88D5C',
    durationTurns: null,
    policyDurationBonus: 3,
    crisisEscalationBonus: 1
  },
  mod_buff_key: {
    id: 'mod_buff_key',
    name: 'Сигнал брошкой',
    shortLabel: 'БРОШКА',
    description: 'Всегда видит ↑/↓ для Казны; падения Казны ослаблены на 25%.',
    kind: 'leader_buff',
    icon: 'coin',
    accentHex: '#E6B85C',
    durationTurns: null,
    revealMeterSign: 'economy',
    deltaMultipliers: { economyNegative: 0.75 }
  },
  mod_buff_censor: {
    id: 'mod_buff_censor',
    name: 'Стоп-лист Рунета',
    shortLabel: 'ЦЕНЗУРА',
    description: 'Видит ▲/▼ и ⏳ на 100% карт; 1 раз за срок переводит крах любой шкалы в Техно.',
    kind: 'leader_buff',
    icon: 'lock',
    accentHex: '#E5536A',
    durationTurns: null,
    alwaysShowTelemetry: true,
    autoTechShieldOnce: true
  },
  mod_buff_oracle: {
    id: 'mod_buff_oracle',
    name: 'Нейро-прогноз',
    shortLabel: 'ПРОГНОЗ',
    description: 'На каждой 2-й карте подсвечивает безопасный край; ИИ-указы дают +3 Казны.',
    kind: 'leader_buff',
    icon: 'chip',
    accentHex: '#4BBFE0',
    durationTurns: null,
    highlightSafeChoiceOnDanger: true,
    aiPolicyEconomyBonus: 3
  },
  mod_buff_nord: {
    id: 'mod_buff_nord',
    name: 'Сила Улицы',
    shortLabel: 'УЛИЦА',
    description: 'При Народе [45..75] каждые 2 хода Сила и Техно тянутся к 50; эко-карты в плюс.',
    kind: 'leader_buff',
    icon: 'people',
    accentHex: '#3EC98A',
    durationTurns: null,
    streetStabilizeRange: [45, 75],
    ecoBonus: true
  },

  // === 6 ДОКТРИН ДЕРЖАВ ===
  mod_state_mediana: {
    id: 'mod_state_mediana',
    name: 'Державный аппарат',
    shortLabel: 'АППАРАТ',
    description: 'Совет откатывается на 2 мес. быстрее; штрафы кризисов −20%.',
    kind: 'leader_buff',
    icon: 'crown',
    accentHex: '#E6B85C',
    durationTurns: null,
    cabinetCooldownDelta: -2,
    foreignCrisisReduce: 0.2
  },
  mod_state_steppe: {
    id: 'mod_state_steppe',
    name: 'Великий шёлковый путь',
    shortLabel: 'ТРАНЗИТ',
    description: 'Каждые 3 мес. +2 Казны; торговые потери Народа снижены.',
    kind: 'leader_buff',
    icon: 'coin',
    accentHex: '#3EC98A',
    durationTurns: null,
    per3TurnEconomy: 2,
    tradeNoPublicLoss: true
  },
  mod_state_portonord: {
    id: 'mod_state_portonord',
    name: 'Цифровая гавань',
    shortLabel: 'ГАВАНЬ',
    description: 'Иммунитет к Туману Медиа; ×2 бонус за раскрытые дипфейки.',
    kind: 'leader_buff',
    icon: 'lock',
    accentHex: '#4BBFE0',
    durationTurns: null,
    immuneToFog: true,
    deepfakeRewardMultiplier: 2.0
  },
  mod_state_mountain: {
    id: 'mod_state_mountain',
    name: 'Крепость Перевала',
    shortLabel: 'ПЕРЕВАЛ',
    description: 'Потери в войнах и кризисах −25%; силовой порог Выборов 55.',
    kind: 'leader_buff',
    icon: 'shield',
    accentHex: '#E5536A',
    durationTurns: null,
    warDefenseBonus: 0.25,
    electionAdminThresholdOverride: 55
  },
  mod_state_dragon: {
    id: 'mod_state_dragon',
    name: 'Столетний план',
    shortLabel: 'ПЛАН',
    description: 'Указы действуют +3 мес.; каждые 4 мес. +2 Техно; +20% к плюсам Техно.',
    kind: 'leader_buff',
    icon: 'chip',
    accentHex: '#E88D5C',
    durationTurns: null,
    policyDurationBonus: 3,
    per4TurnTech: 2,
    techPositiveBonus: 0.2
  },
  mod_state_west: {
    id: 'mod_state_west',
    name: 'Биржевой щит',
    shortLabel: 'БИРЖА',
    description: '+25% к плюсам Казны; падения Казны ослаблены на 20%.',
    kind: 'leader_buff',
    icon: 'coin',
    accentHex: '#4BBFE0',
    durationTurns: null,
    deltaMultipliers: { economyPositive: 1.25, economyNegative: 0.8 }
  },

  // === ИГРОВЫЕ УКАЗЫ И ДЕБАФФЫ ===
  mod_bot_farm: {
    id: 'mod_bot_farm',
    name: 'Фабрика ботов',
    shortLabel: 'БОТЫ',
    description: 'Падения Народа -25%, но каждый ход +1 к Техно.',
    kind: 'policy',
    icon: 'chip',
    accentHex: '#4BBFE0',
    durationTurns: 8,
    tags: ['ai', 'media'],
    perTurnEffects: [{ type: 'meter', deltas: { tech: 1 }, ignoreScaling: true }],
    deltaMultipliers: { publicNegative: 0.75 }
  },
  mod_offshore_cushion: {
    id: 'mod_offshore_cushion',
    name: 'Офшорная подушка',
    shortLabel: 'ОФШОР',
    description: 'Если Казна упадёт ≤ 15, разово вернёт её к 30 ценой скандала.',
    kind: 'policy',
    icon: 'coin',
    accentHex: '#E6B85C',
    durationTurns: 12,
    onThresholdTriggers: [
      {
        meter: 'economy',
        op: 'lte',
        value: 15,
        consumeOnTrigger: true,
        effects: [
          { type: 'meter', deltas: { economy: 18, public: -6 }, ignoreScaling: true },
          {
            type: 'scheduleEvent',
            eventId: 'evt_offshore_leak',
            delayTurns: 3,
            priority: 75,
            tags: ['scandal'],
            tickerStages: ['Слухи: в архивах нашли офшорную подушку!', 'ТРЕНД: #ОфшорГейт растёт!'],
            payloadCardId: 'card_payoff_botgate'
          }
        ],
        headline: 'Сработала Офшорная подушка — бюджет спасён, но жди утечки!'
      }
    ]
  },
  mod_ai_ministries: {
    id: 'mod_ai_ministries',
    name: 'ИИ в министерствах',
    shortLabel: 'ИИ-АПП',
    description: 'Каждый ход: +1 Техно, +1 Казна, но -1 Народ.',
    kind: 'policy',
    icon: 'chip',
    accentHex: '#4BBFE0',
    durationTurns: 10,
    tags: ['ai'],
    perTurnEffects: [{ type: 'meter', deltas: { tech: 1, economy: 1, public: -1 }, ignoreScaling: true }]
  },
  mod_green_tax: {
    id: 'mod_green_tax',
    name: 'Зелёный налог',
    shortLabel: 'ЭКО',
    description: 'Народ +1/ход, Казна -1/ход.',
    kind: 'policy',
    icon: 'people',
    accentHex: '#3EC98A',
    durationTurns: 7,
    tags: ['eco'],
    perTurnEffects: [{ type: 'meter', deltas: { public: 1, economy: -1 }, ignoreScaling: true }]
  },
  mod_ubi: {
    id: 'mod_ubi',
    name: 'Базовый доход',
    shortLabel: 'ББД',
    description: 'Народ +2/ход, Казна -2/ход.',
    kind: 'policy',
    icon: 'people',
    accentHex: '#3EC98A',
    durationTurns: 6,
    perTurnEffects: [{ type: 'meter', deltas: { public: 2, economy: -2 }, ignoreScaling: true }]
  },
  mod_sovereign_net: {
    id: 'mod_sovereign_net',
    name: 'Суверенная сеть',
    shortLabel: 'БАРЬЕР',
    description: 'Сила +1/ход, Техно -2/ход.',
    kind: 'policy',
    icon: 'shield',
    accentHex: '#E5536A',
    durationTurns: 6,
    perTurnEffects: [{ type: 'meter', deltas: { security: 1, tech: -2 }, ignoreScaling: true }]
  },
  mod_insider_brief: {
    id: 'mod_insider_brief',
    name: 'Инсайдер',
    shortLabel: 'ИНСАЙД',
    description: 'Показывает точные направления ↑ / ↓ на всех 4 шкалах.',
    kind: 'policy',
    icon: 'eye',
    accentHex: '#E6B85C',
    durationTurns: 3,
    fogOverride: 'sign_revealed'
  },
  mod_media_fog: {
    id: 'mod_media_fog',
    name: 'Туман Медиа',
    shortLabel: 'ТУМАН',
    description: 'Правда утонула в шуме: сила последствий на шкалах скрыта.',
    kind: 'debuff',
    icon: 'eye',
    accentHex: '#B48CE8',
    durationTurns: 4,
    fogOverride: 'magnitude_hidden'
  },
  mod_disputed_mandate: {
    id: 'mod_disputed_mandate',
    name: 'Спорный мандат',
    shortLabel: 'СПОРНЫЙ',
    description: 'Победа через админресурс: каждые 3 хода Народ -2.',
    kind: 'debuff',
    icon: 'alert',
    accentHex: '#E5536A',
    durationTurns: 18,
    fogOverride: 'magnitude_hidden'
  },
  mod_martial_law: {
    id: 'mod_martial_law',
    name: 'Военное положение',
    shortLabel: 'ВОЕНПОЛ',
    description: 'Каждый ход: +1 Сила, -1 Народ, -1 Казна; штрафы от бунтов и дипфейков -25%.',
    kind: 'policy',
    icon: 'shield',
    accentHex: '#E5536A',
    durationTurns: 8,
    tags: ['war', 'security'],
    perTurnEffects: [{ type: 'meter', deltas: { security: 1, public: -1, economy: -1 }, ignoreScaling: true }],
    protestScandalDeepfakeReduce: 0.25
  },
  mod_war_economy: {
    id: 'mod_war_economy',
    name: 'Военные рельсы',
    shortLabel: 'ОПК',
    description: 'Каждый ход: +1 Сила, +1 Техно, -2 Казна.',
    kind: 'policy',
    icon: 'shield',
    accentHex: '#E88D5C',
    durationTurns: 8,
    tags: ['war', 'economy'],
    perTurnEffects: [{ type: 'meter', deltas: { security: 1, tech: 1, economy: -2 }, ignoreScaling: true }]
  },
  mod_drone_shield: {
    id: 'mod_drone_shield',
    name: 'Купол ПВО и дронов',
    shortLabel: 'ПВО',
    description: 'Каждый ход: +1 Техно, -1 Казна; внешние и военные штрафы -20%.',
    kind: 'policy',
    icon: 'chip',
    accentHex: '#4BBFE0',
    durationTurns: 9,
    tags: ['war', 'tech'],
    perTurnEffects: [{ type: 'meter', deltas: { tech: 1, economy: -1 }, ignoreScaling: true }],
    foreignCrisisReduce: 0.2
  },
  mod_defense_pact: {
    id: 'mod_defense_pact',
    name: 'Оборонный пакт соседей',
    shortLabel: 'ПАКТ',
    description: 'Каждый ход: +1 Сила, -1 Народ; внешние и военные штрафы -25%.',
    kind: 'policy',
    icon: 'shield',
    accentHex: '#3EC98A',
    durationTurns: 10,
    tags: ['neighbors', 'foreign'],
    perTurnEffects: [{ type: 'meter', deltas: { security: 1, public: -1 }, ignoreScaling: true }],
    foreignCrisisReduce: 0.25
  },
  mod_trade_corridor: {
    id: 'mod_trade_corridor',
    name: 'Транзитный коридор',
    shortLabel: 'ТРАНЗИТ',
    description: 'Каждый ход: +1 Казна, +1 Народ, -1 Сила.',
    kind: 'policy',
    icon: 'coin',
    accentHex: '#E6B85C',
    durationTurns: 9,
    tags: ['neighbors', 'trade'],
    perTurnEffects: [{ type: 'meter', deltas: { economy: 1, public: 1, security: -1 }, ignoreScaling: true }]
  },
  mod_peace_treaty: {
    id: 'mod_peace_treaty',
    name: 'Мирный договор',
    shortLabel: 'МИР',
    description: 'Каждый ход: +1 Народ, +1 Казна, -1 Сила.',
    kind: 'policy',
    icon: 'people',
    accentHex: '#3EC98A',
    durationTurns: 8,
    tags: ['diplomacy', 'neighbors'],
    perTurnEffects: [{ type: 'meter', deltas: { public: 1, economy: 1, security: -1 }, ignoreScaling: true }]
  }
};

export const TRUMPS: Record<string, TrumpCard> = {
  trump_direct_line: {
    id: 'trump_direct_line',
    name: 'Прямая линия',
    shortName: 'ЛИНИЯ',
    description: 'Снимает скандалы из ленты: +10 Народа, +4 Силы, −7 Казны.',
    icon: 'shield',
    cooldownTurns: 10,
    actionType: 'direct_line'
  },
  trump_ice_bath: {
    id: 'trump_ice_bath',
    name: 'Ледяная купель',
    shortName: 'КУПЕЛЬ',
    description: 'Снимает 1 дебафф или откладывает карту без потерь.',
    icon: 'lock',
    cooldownTurns: 9,
    actionType: 'ice_bath'
  },
  trump_express_design: {
    id: 'trump_express_design',
    name: 'Экспресс-дизайн',
    shortName: 'РЕДИЗАЙН',
    description: '+10 Народа и +6 Казны за счёт хайпа (-5 Силы).',
    icon: 'star',
    cooldownTurns: 9,
    actionType: 'express_design'
  },
  trump_fifty_mil_donate: {
    id: 'trump_fifty_mil_donate',
    name: 'Занос 50 млн',
    shortName: 'ДОНАТ',
    description: '-10 Казны → +16 Народа и отсрочка 1 последствия.',
    icon: 'people',
    cooldownTurns: 9,
    actionType: 'fifty_mil_donate'
  },
  trump_red_folder_veto: {
    id: 'trump_red_folder_veto',
    name: 'Красная папка',
    shortName: 'ВЕТО',
    description: 'Откладывает текущую карту, +6 Силы, -6 Техно.',
    icon: 'shield',
    cooldownTurns: 10,
    actionType: 'red_folder_veto'
  },
  trump_mega_tariff: {
    id: 'trump_mega_tariff',
    name: 'Мега-тариф',
    shortName: 'ТАРИФ',
    description: '+14 Казны (или -12, если > 75); -1 лояльность Пред. Вэя.',
    icon: 'coin',
    cooldownTurns: 10,
    actionType: 'mega_tariff'
  },
  trump_shitpost_cancel: {
    id: 'trump_shitpost_cancel',
    name: 'Пост в Птичке-Х',
    shortName: 'ШИТПОСТ',
    description: 'Отменяет 1 скандал из ленты: +7 Техно, −5 Народа.',
    icon: 'chip',
    cooldownTurns: 8,
    actionType: 'shitpost_cancel'
  },
  trump_long_plan: {
    id: 'trump_long_plan',
    name: 'Долгий план',
    shortName: 'ИНСАЙД',
    description: 'На 3 хода показывает знаки ↑ / ↓ на всех шкалах (−4 Казны).',
    icon: 'eye',
    cooldownTurns: 10,
    actionType: 'long_plan'
  },
  trump_key_rate_tranche: {
    id: 'trump_key_rate_tranche',
    name: 'Экстренная ставка',
    shortName: 'СТАВКА',
    description: 'Тянет самую опасную шкалу на 14 пунктов к центру, -6 Народа.',
    icon: 'coin',
    cooldownTurns: 10,
    actionType: 'key_rate_tranche'
  },
  trump_ban_agenda: {
    id: 'trump_ban_agenda',
    name: 'Запретить!',
    shortName: 'ЗАПРЕТ',
    description: 'Удаляет ближайшее последствие из очереди (+8 Сила, -6 Техно).',
    icon: 'lock',
    cooldownTurns: 9,
    actionType: 'ban_agenda'
  },
  trump_patch_vnext: {
    id: 'trump_patch_vnext',
    name: 'Патч vNext',
    shortName: 'ПАТЧ',
    description: 'Смягчает дельты следующего выбора на 50% и даёт +8 Техно.',
    icon: 'chip',
    cooldownTurns: 11,
    actionType: 'patch_vnext'
  },
  trump_global_strike: {
    id: 'trump_global_strike',
    name: 'Забастовка',
    shortName: 'БУНТ',
    description: '-12 Казны и снимает 1 уровень эскалации активного Кризиса.',
    icon: 'people',
    cooldownTurns: 10,
    actionType: 'global_strike'
  },

  // === 6 КОЗЫРЕЙ ДЕРЖАВ ===
  trump_state_council: {
    id: 'trump_state_council',
    name: 'Совет Безопасности',
    shortName: 'СОВБЕЗ',
    description: '+6 Силы, +6 Народа, −6 Казны и отмена до 2 скандалов в ленте.',
    icon: 'crown',
    cooldownTurns: 9,
    actionType: 'state_council'
  },
  trump_state_caravan: {
    id: 'trump_state_caravan',
    name: 'Великий караван',
    shortName: 'КАРАВАН',
    description: '+10 Казны, −5 Силы и +1 к отношениям с соседом.',
    icon: 'coin',
    cooldownTurns: 9,
    actionType: 'state_caravan'
  },
  trump_state_embargo: {
    id: 'trump_state_embargo',
    name: 'Цифровое эмбарго',
    shortName: 'ЭМБАРГО',
    description: 'Снимает дебафф/Туман, отменяет 1 последствие: +6 Техно, −6 Казны.',
    icon: 'lock',
    cooldownTurns: 8,
    actionType: 'state_embargo'
  },
  trump_state_bastion: {
    id: 'trump_state_bastion',
    name: 'Каменный бастион',
    shortName: 'БАСТИОН',
    description: '+9 Силы, −6 Казны; в войне −15% усталости и +1 фронт, иначе +3 Народа.',
    icon: 'shield',
    cooldownTurns: 10,
    actionType: 'state_bastion'
  },
  trump_state_megaplan: {
    id: 'trump_state_megaplan',
    name: 'Столетний рывок',
    shortName: 'РЫВОК',
    description: '+6 Техно, +5 Казны, −6 Народа и Инсайдер (↑/↓) на 3 мес.',
    icon: 'chip',
    cooldownTurns: 10,
    actionType: 'state_megaplan'
  },
  trump_state_sanctions: {
    id: 'trump_state_sanctions',
    name: 'Пакет санкций',
    shortName: 'САНКЦИИ',
    description: '+10 Казны (−6 при >78), +4 Силы, −6 Народа, −1 враждебному соседу.',
    icon: 'coin',
    cooldownTurns: 9,
    actionType: 'state_sanctions'
  }
};
