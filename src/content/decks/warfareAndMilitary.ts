import type { Card } from '../../engine/types';

/**
 * Военно-геополитическая колода «Свайпократии» (40 карт):
 * - 9 кризисных карт (crisis_border_clash, crisis_war_campaign, crisis_drone_swarm)
 * - 4 стартовые военные завязки (isOpening: true)
 * - 11 карт главной ветвящейся арки «Война за Спорный Пролив»
 * - 16 карт военпрома, обороны, разведки и тыла (Главы I–V)
 */
export const WARFARE_CARDS: Card[] = [
  // =========================================================================
  // 1. КРИЗИСНЫЕ КАРТЫ (9 шт.): kind: 'crisis', ignoreScaling: true
  // =========================================================================

  // --- КРИЗИС 1: Приграничный инцидент (crisis_border_clash) ---
  {
    id: 'card_crisis_border_1',
    kind: 'crisis',
    crisisId: 'crisis_border_clash',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch4_cold_divide'],
    tags: ['war', 'security', 'neighbors'],
    prompt:
      '«Застава на стыке с Горной Республикой! Чужой патруль передвинул пограничный столб на двести метров и поставил там чайник.»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Отправить ноту и ждать',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: -10, public: 4, economy: 6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: 'Посольство Султан-Порта назвало чайник «культурным объектом».'
    },
    right: {
      label: 'Выдвинуть бронегруппу!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ],
      outcomeTicker: 'Бронетехника встала вплотную к столбу — спор стал громче.'
    }
  },
  {
    id: 'card_crisis_border_2',
    kind: 'crisis',
    crisisId: 'crisis_border_clash',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch4_cold_divide'],
    tags: ['war', 'security', 'neighbors'],
    prompt:
      '«Ночью по пустой вышке дали очередь. Южный Пролив уверяет, что это фейерверк к свадьбе племянника губернатора.»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Дать предупредительный залп',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: '«Свадьба» прервалась, в новостях требуют карту обстрелов.'
    },
    right: {
      label: 'Стянуть камеры и ОБСЕ-дрон',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 4, public: 6, security: -10 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ],
      outcomeTicker: 'Трансляция с границы стала хитом — стороны остыли.'
    }
  },
  {
    id: 'card_crisis_border_3',
    kind: 'crisis',
    crisisId: 'crisis_border_clash',
    characterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch4_cold_divide'],
    tags: ['war', 'diplomacy', 'neighbors'],
    prompt:
      '«На линии связи министры Горной Республики и Степного Союза. Ждут решения: разводим патрули или закрываем шлагбаум навсегда?»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Отодвинуть всех на километр',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: 10, security: -10 }, ignoreScaling: true },
        { type: 'resolveCrisis', outcome: 'success' }
      ],
      outcomeTicker: 'Столб вернули на место, а чайник передали в музей дружбы.'
    },
    right: {
      label: 'Захлопнуть границу силой',
      tone: 'hawk',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: 'Фуры встали в десятикилометровую очередь у заставы.'
    }
  },

  // --- КРИЗИС 2: Военная кампания за Пролив (crisis_war_campaign) ---
  {
    id: 'card_crisis_war_1',
    kind: 'crisis',
    crisisId: 'crisis_war_campaign',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'military'],
    prompt:
      '«Кампания за Спорный Пролив началась! Флот Южного Пролива заминировал фарватер. Входим с ходу или ищем обходной берег?»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Форсировать пролив в лоб',
      tone: 'hawk',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -8, public: -6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: 'Брифинг бодрый, но тральщики просят двойной паёк и ремонт.'
    },
    right: {
      label: 'Обходной удар катерами',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 6, security: 4, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ],
      outcomeTicker: 'Безэкипажные катера обошли мины и сбили береговой радар!'
    }
  },
  {
    id: 'card_crisis_war_2',
    kind: 'crisis',
    crisisId: 'crisis_war_campaign',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'economy'],
    prompt:
      '«Цены на снаряды взлетели втрое, а поставщики просят предоплату в золоте. Урезать тыловые премии или вскрыть резерв ЦБ?»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Урезать премии и логистику',
      tone: 'cynical',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 12, security: -10, public: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: 'Фронтовые чаты кипят: бойцы копят на батарейки сами.'
    },
    right: {
      label: 'Вскрыть золотой резерв ЦБ',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: -8, security: 8, public: 4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ],
      outcomeTicker: 'Брошка Эльвиры блестит сталью — эшелоны ушли на юг.'
    }
  },
  {
    id: 'card_crisis_war_3',
    kind: 'crisis',
    crisisId: 'crisis_war_campaign',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'military'],
    prompt:
      '«Ключевая высота над маяком почти наша! Бросить резервный батальон в решающий штурм или закрепиться и выдохнуть?»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Закрепиться на текущих',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: -4, economy: 8, security: -8 }, ignoreScaling: true },
        { type: 'resolveCrisis', outcome: 'fail' }
      ],
      outcomeTicker: 'Пауза позволила противнику подтянуть свежие батареи.'
    },
    right: {
      label: 'Взять маяк на рассвете!',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 8, public: 6, economy: -8, tech: -4 }, ignoreScaling: true },
        { type: 'resolveCrisis', outcome: 'success' }
      ],
      outcomeTicker: 'Флаг над маяком в Проливе! Инициатива перешла к нам.'
    }
  },

  // --- КРИЗИС 3: Налёт роя дронов (crisis_drone_swarm) ---
  {
    id: 'card_crisis_drone_1',
    kind: 'crisis',
    crisisId: 'crisis_drone_swarm',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'tech', 'security'],
    prompt:
      '«В три ночи к складам и подстанциям пошёл рой из двухсот дешёвых дронов! Навигаторы сходят с ума. Глушим всё в радиусе?»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Пустить только зенитки',
      tone: 'hawk',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 4, economy: -6, tech: -6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: 'Ракеты дороже дронов в сто раз — бухгалтерия рыдает.'
    },
    right: {
      label: 'Полный РЭБ по всем частотам',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: -8, security: 6, public: -4, economy: 4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ],
      outcomeTicker: 'Дроны легли в огороды, заодно зависли все самокаты.'
    }
  },
  {
    id: 'card_crisis_drone_2',
    kind: 'crisis',
    crisisId: 'crisis_drone_swarm',
    characterId: 'char_ekaterina_censor',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'media', 'security'],
    prompt:
      '«Сеть забита ночными роликами дыма над нефтебазой! Требовать удаления видео со штрафами или выдать честную сводку?»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Банить любые съёмки дыма',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -8, tech: -6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: 'Паника растёт по слухам: теперь ждут рой даже в метро.'
    },
    right: {
      label: 'Честная сводка и сирены',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 8, security: -6, economy: 6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ],
      outcomeTicker: 'Люди ушли в укрытия без давки — службам легче работать.'
    }
  },
  {
    id: 'card_crisis_drone_3',
    kind: 'crisis',
    crisisId: 'crisis_drone_swarm',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'tech', 'security'],
    prompt:
      '«Вторая волна идёт к порту! Можно врубить опытный лазерный щит на подстанции или отдать команду на ручной перехват.»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Ручной перехват пулемётами',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: -6, security: 4, public: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: 'Порт окутан трассерами, половина складов в саже.'
    },
    right: {
      label: 'Врубить лазерный прототип!',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 6, security: 6, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'resolveCrisis', outcome: 'success' }
      ],
      outcomeTicker: 'Небо засветилось зелёным — рой выжгло за четыре минуты!'
    }
  },

  // =========================================================================
  // 2. СТАРТОВЫЕ ВОЕННЫЕ ЗАВЯЗКИ (4 шт.): isOpening: true, oncePerRun: true
  // =========================================================================
  {
    id: 'card_war_open_drills',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_general_gromov', 'char_vladimir_derzhavin'],
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['war', 'military', 'neighbors'],
    prompt:
      '«С назначением! В календаре масштабные учения «Степной Гром» прямо у границы со Степным Союзом. Проводим с размахом?»',
    weight: 50,
    oncePerRun: true,
    left: {
      label: 'Сократить до смотра штаба',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 10, public: 6, security: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -1 }
      ],
      outcomeTicker: 'Соседи выдохнули, но Громов хмурит брови над картой.'
    },
    right: {
      label: 'Выгнать всю технику в поле!',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -8, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      outcomeTicker: 'Рёв танков у границы стал главным роликом утра!'
    }
  },
  {
    id: 'card_war_open_lighthouse',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_ronald_gold', 'char_vladimir_derzhavin'],
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['war', 'diplomacy', 'neighbors'],
    prompt:
      '«Южный Пролив требует вернуть старый маяк на спорном мысе. Маяк ржавый, зато мимо него ходят все танкеры региона.»',
    weight: 50,
    oncePerRun: true,
    left: {
      label: 'Предложить совместную аренду',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 10, public: 6, security: -8 }, ignoreScaling: true }
      ],
      outcomeTicker: 'На маяке повесили сразу два флага и кофейный автомат.'
    },
    right: {
      label: 'Поставить наш флот у мыса',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 6, public: 4, economy: -8 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'warm' }
      ],
      outcomeTicker: 'Султан-Порт обиделся, но страховка танкеров выросла.'
    }
  },
  {
    id: 'card_war_open_uav',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_pavel_cipher', 'char_marcus_x'],
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['war', 'tech', 'security'],
    prompt:
      '«Первый рабочий рассвет: над президентским прудом кружит неизвестный дрон с надписью «не наше». Сбить или взломать?»',
    weight: 48,
    oncePerRun: true,
    left: {
      label: 'Перехватить канал и изучить',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 6, economy: 4, security: -6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 }
      ],
      outcomeTicker: 'На флешке дрона нашли селфи соседа и мем про бюджет.'
    },
    right: {
      label: 'Сбить из зенитки прямо сейчас',
      tone: 'hawk',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -4, economy: -6, tech: -4 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Обломки упали на клумбу, зато охрана выспалась с чувством долга.'
    }
  },
  {
    id: 'card_war_open_doctrine',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_general_gromov', 'char_chairman_wei'],
    characterId: 'char_chairman_wei',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['war', 'military', 'tech'],
    prompt:
      '«Пора утвердить военную доктрину республики: ставку на тяжёлые бронеполки старой школы или на дешёвые рои дронов?»',
    weight: 48,
    oncePerRun: true,
    left: {
      label: 'Тяжёлая броня и парады',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -6, tech: -8 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Брутальные танки красиво смотрятся в утреннем тумане.'
    },
    right: {
      label: 'Ставка на дроны и ИИ-связь',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 6, economy: 4, security: -6 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Заводы закупают текстолит и переобучают геймеров.'
    }
  },

  // =========================================================================
  // 3. ГЛАВНАЯ ВЕТВЯЩАЯСЯ АРКА «ВОЙНА ЗА СПОРНЫЙ ПРОЛИВ» (11 шт.)
  // =========================================================================
  {
    id: 'card_war_ultimatum',
    kind: 'story',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    minTurn: 12,
    tags: ['war', 'military', 'foreign', 'polarizing'],
    prompt:
      '«Султан-Порт удвоил пошлину за вход в Спорный Пролив! Ультиматум готов: торгуемся или объявляем военную кампанию?»',
    weight: 30,
    oncePerRun: true,
    urgent: true,
    conditions: [{ type: 'not', condition: { type: 'flag', flag: 'AT_WAR', expected: true } }],
    left: {
      label: 'Заморозить спор и торговать',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 10, public: 6, security: -10 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'calm' },
        { type: 'addModifier', modifierId: 'mod_trade_corridor', durationOverride: 7 },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -1 }
      ],
      outcomeTicker: 'Компромисс открыл транзитный коридор — генералы недовольны.'
    },
    right: {
      label: 'Объявить войну за Пролив!',
      tone: 'hawk',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -8, public: -4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'AT_WAR', value: true },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'war' },
        { type: 'addWorldTag', tag: 'war', label: 'ВОЙНА' },
        { type: 'addModifier', modifierId: 'mod_martial_law', durationOverride: 8 },
        { type: 'startCrisis', crisisId: 'crisis_war_campaign' },
        {
          type: 'newsTicker',
          headline: 'МОЛНИЯ: Введено военное положение — флот идёт к Проливу!',
          tone: 'alert'
        }
      ],
      outcomeTicker: 'Страна перешла в режим кампании за Спорный Пролив.'
    }
  },
  {
    id: 'card_war_rails',
    kind: 'story',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['war', 'economy'],
    prompt:
      '«Фронт прожорлив! Автозаводы просят перевести цеха на военные рельсы в три смены. Режем гражданский сектор?»',
    weight: 28,
    oncePerRun: true,
    conditions: [{ type: 'flag', flag: 'AT_WAR', expected: true }],
    left: {
      label: 'Сохранить гражданский бюджет',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: 8, security: -10 } }
      ],
      outcomeTicker: 'В магазинах всё есть, но снаряды едут втрое медленнее.'
    },
    right: {
      label: 'Ввести военные рельсы ОПК',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, tech: 4, economy: -8, public: -4 } },
        { type: 'addModifier', modifierId: 'mod_war_economy', durationOverride: 8 }
      ],
      outcomeTicker: 'Заводы штампуют броню круглые сутки — рынок напрягся.'
    }
  },
  {
    id: 'card_war_draft',
    kind: 'story',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['war', 'military', 'polarizing'],
    prompt:
      '«Потери на мысе растут — нужны свежие люди! Заманивать контрактников жирными выплатами или объявить широкую мобилизацию?»',
    weight: 30,
    oncePerRun: true,
    conditions: [{ type: 'flag', flag: 'AT_WAR', expected: true }],
    left: {
      label: 'Только дорогие контракты',
      tone: 'populist',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: -8, public: 6, security: -4 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_war_front_echo',
          delayTurns: 3,
          priority: 85,
          tags: ['war'],
          tickerStages: [
            'Пункты отбора завалены заявками ради подъёмных…',
            'Банки считают, хватит ли денег на выплаты фронту.'
          ],
          payloadCardId: 'card_war_front_echo'
        }
      ],
      outcomeTicker: 'Очереди у военкоматов добровольные, но казна худеет.'
    },
    right: {
      label: 'Запустить волну мобилизации',
      tone: 'hawk',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 8, public: -10, economy: -4 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_war_front_echo',
          delayTurns: 3,
          priority: 88,
          tags: ['war', 'protest'],
          tickerStages: [
            'Электронные повестки уронили серверы госуслуг…',
            'Тысячи айтишников ищут билеты в Порто-Норд!'
          ],
          payloadCardId: 'card_war_front_echo'
        }
      ],
      outcomeTicker: 'Резервы набраны быстро — жди эха в тылу и на фронте.'
    }
  },
  {
    id: 'card_war_front_echo',
    kind: 'delayed_payoff',
    consequenceOf: 'НАБОР НА ФРОНТ',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['war', 'public'],
    prompt:
      '«Слушай, народ на районе шумит после твоего указа о наборе! Бойцы требуют раций, а их жёны — понятного срока службы.»',
    weight: 30,
    oncePerRun: true,
    left: {
      label: 'Ввести строгую ротацию',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: 4, security: -6 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Пообещали честный отпуск — напряжение в семьях спало.'
    },
    right: {
      label: 'Доплатить за молчание',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: -8, public: -4, security: 6 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Выплаты закрыли часть вопросов, но мемы про бюджет остались.'
    }
  },
  {
    id: 'card_war_satellites',
    kind: 'story',
    characterId: 'char_marcus_x',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['war', 'tech', 'foreign'],
    prompt:
      '«Мои спутники видят каждую лодку в Проливе! Открою доступ вашим дронам — всего 1% ВВП или пожизненный логотип X на ракетах.»',
    weight: 26,
    oncePerRun: true,
    conditions: [{ type: 'flag', flag: 'AT_WAR', expected: true }],
    left: {
      label: 'Обойдёмся своей радиосвязью',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: -4, tech: -8, economy: 6 } },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: -1 }
      ],
      outcomeTicker: 'Маркус обиделся и пошутил про голубиную почту.'
    },
    right: {
      label: 'Оплатить спутниковый канал',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 6, security: 6, economy: -8, public: -4 } },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 }
      ],
      outcomeTicker: 'Фронтовые дроны теперь ловят 4K даже в шторм!'
    }
  },
  {
    id: 'card_war_censorship',
    kind: 'story',
    characterId: 'char_ekaterina_censor',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['war', 'media', 'security'],
    prompt:
      '«Военкоры спорят с пресс-релизом Минобороны! Оставим только утверждённые графики побед или пустим живой репортаж?»',
    weight: 26,
    oncePerRun: true,
    conditions: [{ type: 'flag', flag: 'AT_WAR', expected: true }],
    left: {
      label: 'Пустить военкоров без купюр',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 8, security: -10, tech: 4 } }
      ],
      outcomeTicker: 'Сводки суровые, но люди верят новостям больше.'
    },
    right: {
      label: 'Только единая сводка штаба',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -8, tech: -6 } },
        { type: 'addModifier', modifierId: 'mod_sovereign_net', durationOverride: 5 }
      ],
      outcomeTicker: 'В телевизоре всё идеально — в телеграме шёпотом.'
    }
  },
  {
    id: 'card_war_pow_swap',
    kind: 'story',
    characterId: 'char_freya_nord',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['war', 'diplomacy', 'public'],
    prompt:
      '«Порто-Норд предлагает обмен пленными «всех на всех» и зелёный коридор для судов с зерном. Соглашаемся без условий?»',
    weight: 24,
    oncePerRun: true,
    conditions: [{ type: 'flag', flag: 'AT_WAR', expected: true }],
    left: {
      label: 'Потребовать порт взамен',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 8, security: 4, public: -8 } }
      ],
      outcomeTicker: 'Торг затянулся — гуманитарные фонды бьют в набат.'
    },
    right: {
      label: 'Вернуть людей домой сейчас',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: 6, security: -10 } }
      ],
      outcomeTicker: 'Автобусы с пленными встретили цветами на границе!'
    }
  },
  {
    id: 'card_war_budget_bleed',
    kind: 'story',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['war', 'economy'],
    prompt:
      '«Кампания съела квартальный резерв за месяц! Печатать деньги на станок или заморозить стройки мостов и школ?»',
    weight: 26,
    oncePerRun: true,
    conditions: [{ type: 'flag', flag: 'AT_WAR', expected: true }],
    left: {
      label: 'Включить печатный станок',
      tone: 'cynical',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { economy: -10, security: 6, public: -4 } },
        { type: 'newsTicker', headline: 'Инфляция обогнала новости с фронта!', tone: 'alert' }
      ],
      outcomeTicker: 'Снаряды оплачены свежими купюрами с тёплой краской.'
    },
    right: {
      label: 'Заморозить стройки в тылу',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 10, public: -6, tech: -6 } }
      ],
      outcomeTicker: 'Новые школы отложили «до подписания мира».'
    }
  },
  {
    id: 'card_war_peace_talks',
    kind: 'story',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['war', 'diplomacy', 'neighbors'],
    prompt:
      '«Посланник Степного Союза привёз черновик перемирия по линии воды. Фиксируем мир и открываем порты или давим до победы?»',
    weight: 26,
    oncePerRun: true,
    conditions: [{ type: 'flag', flag: 'AT_WAR', expected: true }],
    left: {
      label: 'Продолжить кампанию до конца',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -8, public: -6 } }
      ],
      outcomeTicker: 'Переговорщики улетели — артиллерия снова в эфире.'
    },
    right: {
      label: 'Подписать мирный договор',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: 10, security: -10 } },
        { type: 'setFlag', flag: 'AT_WAR', value: false },
        { type: 'removeModifier', modifierId: 'mod_martial_law' },
        { type: 'addModifier', modifierId: 'mod_peace_treaty', durationOverride: 8 },
        {
          type: 'newsTicker',
          headline: 'ПЕРЕМИРИЕ: Бои в Спорном Проливе остановлены!',
          tone: 'neutral'
        }
      ],
      outcomeTicker: 'Тишина над водой — рынок акций рванул вверх.'
    }
  },
  {
    id: 'card_war_climax_win',
    kind: 'story',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['war', 'military', 'diplomacy'],
    prompt:
      '«Победа! Флот контролирует весь Спорный Пролив, Султан-Порт готов подписать всё. Берём мирный триумф или фиксируем финал эпохи?»',
    weight: 50,
    oncePerRun: true,
    urgent: true,
    conditions: [
      { type: 'flag', flag: 'WAR_MOMENTUM', expected: 'win' },
      { type: 'flag', flag: 'AT_WAR', expected: true }
    ],
    left: {
      label: 'Мир с трофеями и правим дальше',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: 10, security: -8 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'WAR_TROPHY_CLAIMED', value: true },
        { type: 'setFlag', flag: 'AT_WAR', value: false },
        { type: 'removeModifier', modifierId: 'mod_martial_law' },
        { type: 'addModifier', modifierId: 'mod_peace_treaty', durationOverride: 10 }
      ],
      outcomeTicker: 'Салют отгремел, пролив наш — впереди новые вызовы!'
    },
    right: {
      label: 'Триумф! Вписать имя в историю',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'unlockMeta', kind: 'ending', id: 'war_victory' },
        { type: 'endRun', endingId: 'war_victory', isVictory: true }
      ],
      outcomeTicker: 'Победитель Спорного Пролива вошёл в учебники!'
    }
  },
  {
    id: 'card_war_climax_loss',
    kind: 'delayed_payoff',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['war', 'military'],
    prompt:
      '«Фронт выдохся, казна пустеет, а флот соседа уже у маяка. Подписываем горькую капитуляцию или держим оборону из последних сил?»',
    weight: 1,
    oncePerRun: true,
    urgent: true,
    conditions: [
      { type: 'flag', flag: 'WAR_MOMENTUM', expected: 'loss' },
      { type: 'flag', flag: 'AT_WAR', expected: true }
    ],
    left: {
      label: 'Подписать капитуляцию',
      tone: 'diplomatic',
      emotion: 'shock',
      effects: [
        { type: 'unlockMeta', kind: 'ending', id: 'war_defeat' },
        { type: 'endRun', endingId: 'war_defeat', isVictory: false }
      ],
      outcomeTicker: 'Кампания проиграна — перо дрогнуло над договором.'
    },
    right: {
      label: 'Экстренная мобилизация!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: -12, public: -10, security: 10 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Объявлена экстренная оборона: фронт держится из последних сил!', tone: 'alert' }
      ],
      outcomeTicker: 'Последний резерв брошен к проливу — тыл стонет, но держится.'
    }
  },

  // =========================================================================
  // 4. ВОЕНПРОМ, ОБОРОНА, РАЗВЕДКА И ТЫЛ (16 шт.)
  // =========================================================================
  {
    id: 'card_war_dome_shield',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['war', 'military', 'tech'],
    prompt:
      '«Предлагаю «Купол ПВО и дронов» на нейросети! Откалибрует перехват за секунду, но съест годовой бюджет парков и фонтанов.»',
    weight: 22,
    oncePerRun: true,
    left: {
      label: 'Латать старые зенитки',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 10, security: -10, tech: -6 } }],
      outcomeTicker: 'Старые радары ещё видят облака и иногда гусей.'
    },
    right: {
      label: 'Развернуть купол ПВО!',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 6, tech: 6, economy: -8, public: -4 } },
        { type: 'addModifier', modifierId: 'mod_drone_shield', durationOverride: 9 }
      ],
      outcomeTicker: 'Над столицей зажужжали перехватчики с ИИ-наведением.'
    }
  },
  {
    id: 'card_war_crowdfund_fpv',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['war', 'military', 'media'],
    prompt:
      '«Устроим народный стрим-сбор на FPV-дроны! За каждый миллион я крашу бороду в камуфляж, а главный донатер называет беспилотник.»',
    weight: 20,
    cooldownTurns: 8,
    left: {
      label: 'Запретить цирк на обороне',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 4, public: -6, economy: 4 } }],
      outcomeTicker: 'Михаил обиделся и собирает теперь на игровой ПК.'
    },
    right: {
      label: 'Запускай марафон донатов!',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, security: 4, economy: -6 } },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: 1 }
      ],
      outcomeTicker: 'За ночь собрали на сто дронов с именами вроде «Бульба-1»!'
    }
  },
  {
    id: 'card_war_ew_gps',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['war', 'military', 'tech'],
    prompt:
      '«Опять ваш РЭБ включили! Навигатор второй час показывает, что моё такси едет посреди Южного Пролива. Оставьте хотя бы курьеров!»',
    weight: 20,
    cooldownTurns: 7,
    left: {
      label: 'Безопасность важнее пиццы',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { security: 6, tech: -8, public: -4 } }],
      outcomeTicker: 'Служба доставки перешла на бумажные атласы 1998 года.'
    },
    right: {
      label: 'Включить режим «умных окон»',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 8, tech: 4, security: -10 } }],
      outcomeTicker: 'Навигаторы вернулись в центр — РЭБ работает только ночью.'
    }
  },
  {
    id: 'card_war_parade_camo',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch4_cold_divide'],
    tags: ['war', 'military', 'media'],
    prompt:
      '«Я задизайнил новый пиксельный камуфляж из синих квадратов для парада! В лесу не прячет, зато идеально под ленту соцсетей.»',
    weight: 18,
    cooldownTurns: 8,
    left: {
      label: 'Отменить парад ради экономии',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 10, security: -8, public: -4 } }],
      outcomeTicker: 'Бюджет сберёг асфальт, а дизайнеры ушли плакать в кофейню.'
    },
    right: {
      label: 'Красить танки в пиксели!',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -8, security: -4 } },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: 1 }
      ],
      outcomeTicker: 'Синий танк стал главным мемом сезона и украсил кружки!'
    }
  },
  {
    id: 'card_war_starlink_lease',
    kind: 'standard',
    characterId: 'char_marcus_x',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'military', 'tech'],
    prompt:
      '«Сдаю в аренду созвездие спутников разведки! Видно, у кого на границе подгорела картошка. Платите сразу за пять лет?»',
    weight: 18,
    cooldownTurns: 9,
    left: {
      label: 'Делать свои микроспутники',
      tone: 'tech',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { tech: 4, economy: 4, security: -8 } }],
      outcomeTicker: 'Отечественный спутник обещали вывести «после апгрейда».'
    },
    right: {
      label: 'Арендовать у Маркуса сейчас',
      tone: 'cynical',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { security: 6, economy: -6, tech: 4, public: -4 } }],
      outcomeTicker: 'Разведка получила снимки в HD раньше всех соседей.'
    }
  },
  {
    id: 'card_war_wei_shells',
    kind: 'standard',
    characterId: 'char_chairman_wei',
    chapterIds: ['ch2_tariffs', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'military', 'foreign'],
    prompt:
      '«У Восточного Техно-Дракона есть лишние контейнеры с микрочипами и «болванками». Отдадим по скидке — за лес и тихий порт.»',
    weight: 20,
    cooldownTurns: 8,
    left: {
      label: 'Беречь недра и суверенитет',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: -6, economy: 8, tech: -8 } },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: -1 }
      ],
      outcomeTicker: 'Председатель Вэй молча записал это в столетие планирования.'
    },
    right: {
      label: 'Подписать контракт на поставки',
      tone: 'cynical',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 6, tech: 4, economy: -6, public: -4 } },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ],
      outcomeTicker: 'Склады полны «гражданских» чипов и железных труб.'
    }
  },
  {
    id: 'card_war_pmc_revolt',
    kind: 'story',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['war', 'military', 'security'],
    prompt:
      '«Командир частной армии требует портфель замминистра и двойную плату — иначе его колонна «прогуляется» к кольцевой дороге.»',
    weight: 22,
    oncePerRun: true,
    left: {
      label: 'Разоружить и судить жёстко',
      tone: 'hawk',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { security: 8, economy: -6, public: -4 } }],
      outcomeTicker: 'Спецназ перекрыл мосты — мятеж погасили за ночь.'
    },
    right: {
      label: 'Купить лояльность и встроить',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: -8, security: 4, public: -6 } }],
      outcomeTicker: 'ЧВК получила новый герб, а командир — белую «Тойоту».'
    }
  },
  {
    id: 'card_war_reservists',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['war', 'military', 'public'],
    prompt:
      '«Резервисты пугаются бумажных повесток. Сделаем рассылку сборов прямо в мессенджере с весёлым стикером «Пора на воздух!»?»',
    weight: 18,
    cooldownTurns: 8,
    left: {
      label: 'По старинке — на добровольцах',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 8, economy: 4, security: -8 } }],
      outcomeTicker: 'Сборы прошли тихо, пришло вдвое меньше, зато без паники.'
    },
    right: {
      label: 'Слать пуш-уведомления всем!',
      tone: 'hawk',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { security: 6, public: -8, tech: -4 } }],
      outcomeTicker: 'Статус «прочитано» в чате теперь приравнен к подписи.'
    }
  },
  {
    id: 'card_war_navy_reform',
    kind: 'standard',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['war', 'military', 'tech'],
    prompt:
      '«Верфи спорят о флоте: один гигантский авианосец для гордости или сотня быстрых безэкипажных катеров-дронов?»',
    weight: 18,
    cooldownTurns: 9,
    left: {
      label: 'Строить флот катеров-дронов',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 6, security: 4, economy: -6, public: -4 } }],
      outcomeTicker: 'Адмиралы ворчат, зато катера реально ходят по морю.'
    },
    right: {
      label: 'Заложить авианосец-гигант',
      tone: 'hawk',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 6, security: 6, economy: -8, tech: -4 } }],
      outcomeTicker: 'Огромный корпус красиво дымит на всех открытках.'
    }
  },
  {
    id: 'card_war_field_med',
    kind: 'standard',
    characterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['war', 'military', 'public'],
    prompt:
      '«Поставщик предлагает «элитные пайки» с трюфельной пастой по тройной цене. Вместо этого госпиталь просит жгуты и аппараты УЗИ.»',
    weight: 18,
    cooldownTurns: 7,
    left: {
      label: 'Только медицина и нормальный суп',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 8, security: 4, economy: -6 } }],
      outcomeTicker: 'Врачи благодарят, а посредник отменил покупку яхты.'
    },
    right: {
      label: 'Одобрить «элитный» контракт',
      tone: 'cynical',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: 8, public: -8, security: -6 } }],
      outcomeTicker: 'Видео распаковки «трюфельной тушёнки» взорвало соцсети.'
    }
  },
  {
    id: 'card_war_veterans',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'public', 'economy'],
    prompt:
      '«Ребята возвращаются со службы — им нужны протезы, ипотека и работа, а не только грамота на сцене. Откроем фонд?»',
    weight: 18,
    cooldownTurns: 8,
    left: {
      label: 'Ограничиться льготой на проезд',
      tone: 'cynical',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: 10, public: -6, security: -6 } }],
      outcomeTicker: 'Обещания звучат красиво, но очереди в клиниках растут.'
    },
    right: {
      label: 'Запустить большой фонд помощи',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 10, security: 4, economy: -8 } }],
      outcomeTicker: 'Реабилитационные центры открылись в пяти регионах!'
    }
  },
  {
    id: 'card_war_bonds',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['ch2_tariffs', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'economy'],
    prompt:
      '«Дыра в оборонном бюджете! Выпускаем военные облигации: продаём добровольно под высокий процент или включаем в зарплату?»',
    weight: 18,
    cooldownTurns: 8,
    left: {
      label: 'Добровольные облигации в банках',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 10, public: -4, security: -4 } }],
      outcomeTicker: 'Эльвира надела брошку-щит — граждане купили первый выпуск.'
    },
    right: {
      label: 'Принудительная подписка в штатах',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: 10, public: -8, security: -4 } }],
      outcomeTicker: 'Денег в казне прибавилось, но шуток про СССР стало больше.'
    }
  },
  {
    id: 'card_war_hypersonic_bluff',
    kind: 'standard',
    characterId: 'char_ronald_gold',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'foreign', 'diplomacy'],
    prompt:
      '«Вы показываете мультики про гиперзвуковую ракету — впечатляет! У меня есть кнопка побольше. Померяемся бюджетами или сделку?»',
    weight: 18,
    cooldownTurns: 9,
    left: {
      label: 'Секретный блеф без пусков',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 4, security: 6, economy: -6, tech: -4 } }],
      outcomeTicker: 'СМИ Западного Блока спорят, реальный ли это рендер.'
    },
    right: {
      label: 'Предложить договор о потолке',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 10, public: 6, security: -10 } },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 }
      ],
      outcomeTicker: 'Обе стороны назвали соглашение «ЛУЧШЕЙ СДЕЛКОЙ ВЕКА».'
    }
  },
  {
    id: 'card_war_demobilization',
    kind: 'story',
    characterId: 'char_freya_nord',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'economy', 'diplomacy'],
    prompt:
      '«В небе тихо — пора переплавить лишнюю броню в трамваи и ветряки! Генералы боятся потерять цеха, но улицы требуют мира.»',
    weight: 22,
    oncePerRun: true,
    conditions: [{ type: 'not', condition: { type: 'flag', flag: 'AT_WAR', expected: true } }],
    left: {
      label: 'Держать заводы в тонусе',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 6, economy: -6, public: -4 } }],
      outcomeTicker: 'Казармы полные, бюджет снова режут ради ангаров.'
    },
    right: {
      label: 'Запустить конверсию в трамваи!',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: 10, security: -12 } },
        { type: 'addModifier', modifierId: 'mod_peace_treaty', durationOverride: 6 }
      ],
      outcomeTicker: 'Бывший танковый завод выпустил первый тихий трамвай!'
    }
  },
  {
    id: 'card_war_cyber_ops',
    kind: 'story',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'tech', 'security'],
    prompt:
      '«Кибервойска засекли взлом подстанций со стороны Султан-Порта! Тихо латаем дыры или накрываем их серверы ответным ударом?»',
    weight: 22,
    oncePerRun: true,
    left: {
      label: 'Тихо закрыть уязвимости',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { tech: 4, economy: 4, security: -6 } }],
      outcomeTicker: 'Сеть устояла, взломщиков оставили с пустыми логами.'
    },
    right: {
      label: 'Положить их энергосеть в ответ!',
      tone: 'hawk',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { tech: 4, security: 6, economy: -6, public: -4 } },
        { type: 'startCrisis', crisisId: 'crisis_drone_swarm' },
        {
          type: 'newsTicker',
          headline: 'ТРЕВОГА: В ответ на кибератаку к границе идёт рой дронов!',
          tone: 'alert'
        }
      ],
      outcomeTicker: 'Их сервера погасли — но радары поймали ответную волну!'
    }
  },
  {
    id: 'card_war_border_trigger',
    kind: 'story',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch4_cold_divide'],
    tags: ['war', 'military', 'neighbors'],
    prompt:
      '«Горная Республика стянула буровые и патрули к нашему ущелью! Приказать пограничникам не поддаваться или выдать жёсткий отпор?»',
    weight: 22,
    oncePerRun: true,
    left: {
      label: 'Отвести смену и звать послов',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 10, public: 4, security: -10 } }],
      outcomeTicker: 'Послы договорились о паузе — ущелье пока тихое.'
    },
    right: {
      label: 'Поднять заставу по тревоге!',
      tone: 'hawk',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 6, public: -4, economy: -6 } },
        { type: 'startCrisis', crisisId: 'crisis_border_clash' },
        {
          type: 'newsTicker',
          headline: 'МОЛНИЯ: Приграничный инцидент у ущелья перерастает в кризис!',
          tone: 'alert'
        }
      ],
      outcomeTicker: 'На заставе подняли флаг тревоги — конфликт разгорается!'
    }
  }
];
