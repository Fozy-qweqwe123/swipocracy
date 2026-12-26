import type { PlayableLeaderConfig } from '../engine/types';

export const PLAYABLE_LEADERS: PlayableLeaderConfig[] = [
  // === 8 СТАРТОВЫХ ГЕРОЕВ (РОССИЯ, РУНЕТ И МИР) ===
  {
    id: 'char_vladimir_derzhavin',
    characterId: 'char_vladimir_derzhavin',
    title: 'Стратег Северной Империи',
    unlockedByDefault: true,
    unlockHint: 'Открыт со старта',
    unlockRule: { kind: 'default' },
    startingMeters: { public: 50, economy: 45, security: 70, tech: 35 },
    selectionBuffModifierId: 'mod_buff_derzhavin',
    startingTrumpId: 'trump_direct_line',
    initialLoyaltyOverrides: { char_general_gromov: 1, char_chairman_wei: 1, char_ronald_gold: -1 },
    playstyle: 'Броня на внешних кризисах и «Прямая линия», гасящая скандалы.'
  },
  {
    id: 'char_pavel_cipher',
    characterId: 'char_pavel_cipher',
    title: 'Кочевник Приватности',
    unlockedByDefault: true,
    unlockHint: 'Открыт со старта',
    unlockRule: { kind: 'default' },
    startingMeters: { public: 55, economy: 45, security: 35, tech: 65 },
    selectionBuffModifierId: 'mod_buff_cipher',
    startingTrumpId: 'trump_ice_bath',
    initialLoyaltyOverrides: { char_artem_siniy: 1, char_ekaterina_censor: -1 },
    playstyle: 'Иммунитет к Туману Медиа и контригра против дипфейков.'
  },
  {
    id: 'char_artem_siniy',
    characterId: 'char_artem_siniy',
    title: 'Дизайнер всея Рунета',
    unlockedByDefault: true,
    unlockHint: 'Открыт со старта',
    unlockRule: { kind: 'default' },
    startingMeters: { public: 60, economy: 55, security: 35, tech: 50 },
    selectionBuffModifierId: 'mod_buff_siniy',
    startingTrumpId: 'trump_express_design',
    initialLoyaltyOverrides: { char_pavel_cipher: 1, char_ekaterina_censor: -1 },
    playstyle: 'Усиливает медиа и культурные решения, мягче переживает хейт.'
  },
  {
    id: 'char_mikhail_lyam',
    characterId: 'char_mikhail_lyam',
    title: 'Король Донатов Рунета',
    unlockedByDefault: true,
    unlockHint: 'Открыт со старта',
    unlockRule: { kind: 'default' },
    startingMeters: { public: 70, economy: 55, security: 30, tech: 45 },
    selectionBuffModifierId: 'mod_buff_lyam',
    startingTrumpId: 'trump_fifty_mil_donate',
    initialLoyaltyOverrides: { char_freya_nord: 1, char_elvira_key: -1 },
    playstyle: 'Взрывные рейтинги и превращение скандалов в вирусные мемы.'
  },
  {
    id: 'char_general_gromov',
    characterId: 'char_general_gromov',
    title: 'Хранитель Красной Папки',
    unlockedByDefault: true,
    unlockHint: 'Открыт со старта',
    unlockRule: { kind: 'default' },
    startingMeters: { public: 45, economy: 40, security: 75, tech: 40 },
    selectionBuffModifierId: 'mod_buff_gromov',
    startingTrumpId: 'trump_red_folder_veto',
    initialLoyaltyOverrides: { char_vladimir_derzhavin: 1, char_pavel_cipher: -1 },
    playstyle: 'Срезает урон от бунтов и скандалов, силовой порог выборов 55.'
  },
  {
    id: 'char_ronald_gold',
    characterId: 'char_ronald_gold',
    title: 'Мастер Сделок',
    unlockedByDefault: true,
    unlockHint: 'Открыт со старта',
    unlockRule: { kind: 'default' },
    startingMeters: { public: 60, economy: 60, security: 45, tech: 35 },
    selectionBuffModifierId: 'mod_buff_gold',
    startingTrumpId: 'trump_mega_tariff',
    initialLoyaltyOverrides: { char_marcus_x: 1, char_chairman_wei: -1 },
    playstyle: 'Жёсткий торг и шоу: +25% к Казне без потерь Народа на тарифах.'
  },
  {
    id: 'char_marcus_x',
    characterId: 'char_marcus_x',
    title: 'Техно-мессия',
    unlockedByDefault: true,
    unlockHint: 'Открыт со старта',
    unlockRule: { kind: 'default' },
    startingMeters: { public: 45, economy: 60, security: 30, tech: 65 },
    selectionBuffModifierId: 'mod_buff_marcus',
    startingTrumpId: 'trump_shitpost_cancel',
    initialLoyaltyOverrides: { char_ronald_gold: 1, char_sammy_oracle: -1 },
    playstyle: 'Медиа-броня и быстрый Козырь (-2 хода перезарядки).'
  },
  {
    id: 'char_chairman_wei',
    characterId: 'char_chairman_wei',
    title: 'Гранд-стратег',
    unlockedByDefault: true,
    unlockHint: 'Открыт со старта',
    unlockRule: { kind: 'default' },
    startingMeters: { public: 35, economy: 60, security: 55, tech: 50 },
    selectionBuffModifierId: 'mod_buff_wei',
    startingTrumpId: 'trump_long_plan',
    initialLoyaltyOverrides: { char_vladimir_derzhavin: 1, char_ronald_gold: -1 },
    playstyle: 'Длинные Указы (+3 хода) и стойкость в кризисах (4/4).'
  },

  // === 4 ОТКРЫВАЕМЫХ ГЕРОЯ ===
  {
    id: 'char_elvira_key',
    characterId: 'char_elvira_key',
    title: 'Глава Центробанка',
    unlockedByDefault: false,
    unlockHint: 'Переживи 1 срок (48 мес.) ИЛИ концовка «С молотка за $1»',
    unlockRule: {
      kind: 'any_of',
      rules: [
        { kind: 'terms_survived', value: 1 },
        { kind: 'ending_id', value: 'economy_min' }
      ]
    },
    startingMeters: { public: 35, economy: 70, security: 50, tech: 45 },
    selectionBuffModifierId: 'mod_buff_key',
    startingTrumpId: 'trump_key_rate_tranche',
    initialLoyaltyOverrides: { char_chairman_wei: 1, char_mikhail_lyam: -1 },
    playstyle: 'Всегда видит знаки ↑/↓ для Казны и смягчает удары по бюджету.'
  },
  {
    id: 'char_ekaterina_censor',
    characterId: 'char_ekaterina_censor',
    title: 'Лига Чистого Рунета',
    unlockedByDefault: false,
    unlockHint: 'Разоблачи 2 дипфейка ИЛИ открой 4 любые концовки',
    unlockRule: {
      kind: 'any_of',
      rules: [
        { kind: 'deepfakes_caught', value: 2 },
        { kind: 'unique_endings', value: 4 }
      ]
    },
    startingMeters: { public: 40, economy: 45, security: 70, tech: 45 },
    selectionBuffModifierId: 'mod_buff_censor',
    startingTrumpId: 'trump_ban_agenda',
    initialLoyaltyOverrides: { char_general_gromov: 1, char_pavel_cipher: -1 },
    playstyle: 'Видит все последствия и отношения заранее + авто-щит от краха.'
  },
  {
    id: 'char_sammy_oracle',
    characterId: 'char_sammy_oracle',
    title: 'Пророк ИИ',
    unlockedByDefault: false,
    unlockHint: 'Дойди до Главы III ИЛИ концовка «Замещён патчем v2.0»',
    unlockRule: {
      kind: 'any_of',
      rules: [
        { kind: 'reach_chapter', value: 'ch3_algorithms' },
        { kind: 'ending_id', value: 'tech_max' }
      ]
    },
    startingMeters: { public: 40, economy: 55, security: 35, tech: 70 },
    selectionBuffModifierId: 'mod_buff_oracle',
    startingTrumpId: 'trump_patch_vnext',
    initialLoyaltyOverrides: { char_marcus_x: -1, char_pavel_cipher: 1 },
    playstyle: 'Подсказывает безопасный край и усиливает ИИ-указы (+3 Казны/ход).'
  },
  {
    id: 'char_freya_nord',
    characterId: 'char_freya_nord',
    title: 'Голос Улицы',
    unlockedByDefault: false,
    unlockHint: 'Открой 3 концовки ИЛИ свержение «Отмена в прямом эфире»',
    unlockRule: {
      kind: 'any_of',
      rules: [
        { kind: 'unique_endings', value: 3 },
        { kind: 'ending_id', value: 'public_min' }
      ]
    },
    startingMeters: { public: 65, economy: 35, security: 45, tech: 55 },
    selectionBuffModifierId: 'mod_buff_nord',
    startingTrumpId: 'trump_global_strike',
    initialLoyaltyOverrides: { char_mikhail_lyam: 1, char_ronald_gold: -1 },
    playstyle: 'Удерживает Силу и Техно в равновесии, пока Народ доволен.'
  }
];
