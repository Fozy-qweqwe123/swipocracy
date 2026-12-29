import type { Card } from '../../engine/types';

/**
 * Колода «Соседи и дипломатия» (38 карт):
 * - 3 кризисные карты морской и торговой блокады (card_crisis_blockade_1..3)
 * - 4 стартовые дипломатические завязки (isOpening: true)
 * - 11 карт главной ветвящейся арки «Большой Союз Соседей» (финал: union_federation)
 * - 20 карт геополитики, ленд-лиза, сотрудничества и приграничных трений (Главы I–V)
 */
export const NEIGHBORS_CARDS: Card[] = [
  // === КРИЗИС: МОРСКАЯ И ТОРГОВАЯ БЛОКАДА (3 карты) ===
  {
    id: 'card_crisis_blockade_1',
    kind: 'crisis',
    crisisId: 'crisis_trade_blockade',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['neighbors', 'diplomacy', 'trade', 'foreign'],
    prompt:
      '«Южный Пролив перекрыт баржами Султан-Порта! На рейде встали 80 танкеров, а цены на топливо уже ползут вверх!»',
    weight: 10,
    left: {
      label: 'Отправить корвет на таран',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: 'Корветы вышли к Южному Проливу — страховка грузов утроилась.'
    },
    right: {
      label: 'Вести грузы в Порто-Норд',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: -4, public: 6, security: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ],
      outcomeTicker: 'Фуры и танкеры срочно разворачивают на северный порт.'
    }
  },
  {
    id: 'card_crisis_blockade_2',
    kind: 'crisis',
    crisisId: 'crisis_trade_blockade',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['neighbors', 'economy', 'trade', 'foreign'],
    prompt:
      '«Порто-Норд открыл причалы, но таможня требует двойной залог за ледоколы. Импортёры кричат о пустых полках!»',
    weight: 10,
    left: {
      label: 'Оплатить залог из резерва',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: -4, public: 6, security: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ],
      outcomeTicker: 'ЦБ оплатил стоянку в Порто-Норде — первые контейнеры в пути.'
    },
    right: {
      label: 'Заморозить встречные грузы',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: 'Таможенная дуэль: на складах застряли кофе и чипы.'
    }
  },
  {
    id: 'card_crisis_blockade_3',
    kind: 'crisis',
    crisisId: 'crisis_trade_blockade',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['neighbors', 'diplomacy', 'trade', 'foreign'],
    prompt:
      '«Султан-Порт готов убрать баржи с фарватера, если подпишем единый тариф и снимем катера с внешнего рейда»',
    weight: 10,
    left: {
      label: 'Не уступим ни цента!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ],
      outcomeTicker: 'Переговоры в Южном Проливе затянулись до рассвета.'
    },
    right: {
      label: 'Подписать тарифный коридор',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 10, public: 6, security: -8 }, ignoreScaling: true },
        { type: 'resolveCrisis', outcome: 'success' }
      ],
      outcomeTicker: 'Шлагбаум на Южном Проливе поднят — танкеры идут под фанфары!'
    }
  },

  // === СТАРТОВЫЕ ДИПЛОМАТИЧЕСКИЕ ЗАВЯЗКИ (4 карты) ===
  {
    id: 'card_nbr_open_steppe',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_vladimir_derzhavin', 'char_chairman_wei'],
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    oncePerRun: true,
    tags: ['neighbors', 'diplomacy', 'trade', 'foreign'],
    prompt:
      '«Посол Степного Союза привёз чай, карту газопроводов и скромный вопрос: делим реку пополам или платим за трубу?»',
    weight: 50,
    left: {
      label: 'Зажать воду и тарифы',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -4, public: -4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'STEPPE_RIVALRY', value: true }
      ],
      outcomeTicker: 'Посол Алатау улетел без десерта, пообещав пересмотреть транзит.'
    },
    right: {
      label: 'Бартер: вода за дешёвый газ',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: 4, security: -8 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'STEPPE_ALLY', value: true },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: 1 }
      ],
      outcomeTicker: 'Степной Союз подписал «водно-газовый пакт» под звуки домбры!'
    }
  },
  {
    id: 'card_nbr_open_portonord',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_mikhail_lyam', 'char_ronald_gold'],
    characterId: 'char_mikhail_lyam',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    oncePerRun: true,
    tags: ['neighbors', 'diplomacy', 'media', 'trade'],
    prompt:
      '«Боссы таможни Порто-Норда зовут на закрытый ужин с крабами. Обещают зелёный коридор, но просят „подарок“ порту»',
    weight: 45,
    left: {
      label: 'Только по белому протоколу',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 6, security: 4, economy: -4, tech: -4 }, ignoreScaling: true }
      ],
      outcomeTicker: 'В Порто-Норде оценили честность и… слегка замедлили досмотр.'
    },
    right: {
      label: 'Оплатить банкет из фонда',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, tech: 4, public: -6, security: -4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'PORT_CORRIDOR', value: true },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: 1 }
      ],
      outcomeTicker: 'Северный порт дал приоритет грузам Республики Медиана!'
    }
  },
  {
    id: 'card_nbr_open_mountain',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_general_gromov', 'char_ekaterina_censor'],
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    oncePerRun: true,
    tags: ['neighbors', 'diplomacy', 'security', 'foreign'],
    prompt:
      '«На старом мосту в Горной Республике краской перенесли линию границы на три метра. Пастухи уже снимают всё на видео»',
    weight: 48,
    left: {
      label: 'Отправить роту на проверку',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -4, economy: -4 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Пограничники закрасили линию обратно — в сети 10 млн просмотров.'
    },
    right: {
      label: 'Объявить мост «зоной дружбы»',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 6, economy: 6, security: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -1 }
      ],
      outcomeTicker: 'Республика и Кавказия вместе открыли чебуречную прямо на границе.'
    }
  },
  {
    id: 'card_nbr_open_strait',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_elvira_key', 'char_artem_siniy'],
    characterId: 'char_ronald_gold',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    oncePerRun: true,
    tags: ['neighbors', 'diplomacy', 'trade', 'foreign'],
    prompt:
      '«Южный Пролив шлёт ультиматум: либо удваиваем пошлину за проход, либо наши баржи встают на долгий „техосмотр“»',
    weight: 46,
    left: {
      label: 'Пригрозить ответным эмбарго',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -4, economy: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: -1 }
      ],
      outcomeTicker: 'Султан-Порт назвал ответ «горячим», но очереди на рейде растут.'
    },
    right: {
      label: 'Выторговать скидку за опт',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 8, security: -6, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 }
      ],
      outcomeTicker: 'Торговый ультиматум превратился в сезонную распродажу транзита!'
    }
  },

  // === ГЛАВНАЯ ВЕТВЯЩАЯСЯ АРКА: «БОЛЬШОЙ СОЮЗ СОСЕДЕЙ» (11 карт) ===
  {
    id: 'card_nbr_arc_corridor',
    kind: 'story',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs'],
    tags: ['neighbors', 'diplomacy', 'trade', 'foreign'],
    prompt:
      '«Степной Союз предлагает единый транзитный коридор от Алатау до Порто-Норда. Денег рекой, но фуры пойдут без досмотра»',
    weight: 18,
    oncePerRun: true,
    left: {
      label: 'Сохранить жёсткий контроль',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -4, public: -4 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Дальнобойщики Степи шлют мемы о наших пломбах.', tone: 'meme' }
      ]
    },
    right: {
      label: 'Открыть транзитный коридор!',
      tone: 'diplomatic',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 8, public: 4, security: -8 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_trade_corridor' },
        { type: 'setFlag', flag: 'PORT_CORRIDOR', value: true },
        { type: 'setFlag', flag: 'STEPPE_ALLY', value: true },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: 1 },
        {
          type: 'newsTicker',
          headline: 'Степной Союз и Порто-Норд открыли «Шёлковый автобан» через Медиану!',
          tone: 'neutral'
        }
      ]
    }
  },
  {
    id: 'card_nbr_arc_customs',
    kind: 'story',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms'],
    tags: ['neighbors', 'diplomacy', 'economy', 'trade'],
    prompt:
      '«Порто-Норд зовёт в общий таможенный союз: ноль пошлин на кофе, сталь и серверы, но наши заводы взвоют от конкуренции»',
    weight: 18,
    oncePerRun: true,
    left: {
      label: 'Защитить своих пошлинами',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 6, security: 4, public: -6, tech: -4 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Цены на импортные гаджеты снова бьют рекорды.', tone: 'neutral' }
      ]
    },
    right: {
      label: 'Подписать таможенный союз',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: 4, security: -8 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'CUSTOMS_UNION', value: true },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 1 },
        { type: 'newsTicker', headline: 'На границе с Порто-Нордом убрали шлагбаумы — фуры сигналят!', tone: 'neutral' }
      ]
    }
  },
  {
    id: 'card_nbr_arc_pact',
    kind: 'story',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms'],
    tags: ['neighbors', 'diplomacy', 'security', 'foreign'],
    prompt:
      '«Порто-Норд и Горная Республика предлагают оборонный пакт: общий радар и клятва „один за всех“. Подпись изменит расклад!»',
    weight: 20,
    oncePerRun: true,
    left: {
      label: 'Оставаться нейтральным',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 6, security: -8, public: -4 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Соседи обсуждают оборонный зонтик без Медианы.', tone: 'alert' }
      ]
    },
    right: {
      label: 'Заключить оборонный пакт!',
      tone: 'diplomatic',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 10, economy: -4, public: 4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_defense_pact' },
        { type: 'setFlag', flag: 'NEIGHBOR_PACT', value: true },
        { type: 'addWorldTag', tag: 'union', label: 'ПАКТ СОСЕДЕЙ' },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 },
        { type: 'newsTicker', headline: 'ИСТОРИЧЕСКОЕ: создан «Пакт Соседей» — общий щит региона!', tone: 'alert' }
      ]
    }
  },
  {
    id: 'card_nbr_arc_unrest',
    kind: 'story',
    characterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'security', 'foreign'],
    prompt:
      '«СРОЧНО! В Горной Республике бунт и попытка переворота у перевалов. Введём миротворцев или закроем границу на замок?»',
    weight: 19,
    oncePerRun: true,
    left: {
      label: 'Отгородиться границей',
      tone: 'cynical',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 6, public: -6, economy: -4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'MOUNTAIN_RESPONSE', value: 'wall' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mountain_wall',
          delayTurns: 3,
          priority: 80,
          tags: ['neighbors', 'foreign'],
          tickerStages: [
            'На перевале Кавказии копится очередь беженцев…',
            'У закрытого КПП зажглись костры: соседи ждут ответа!'
          ],
          payloadCardId: 'card_nbr_arc_unrest_wall'
        }
      ]
    },
    right: {
      label: 'Ввести наших миротворцев',
      tone: 'hawk',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: -6, economy: -4, public: 6 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'MOUNTAIN_RESPONSE', value: 'peacekeepers' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mountain_peace',
          delayTurns: 3,
          priority: 80,
          tags: ['neighbors', 'foreign'],
          tickerStages: [
            'Наши миротворцы заняли перевалы Горной Республики…',
            'Из Кавказии идут новости об итогах миссии!'
          ],
          payloadCardId: 'card_nbr_arc_unrest_peace'
        }
      ]
    }
  },
  {
    id: 'card_nbr_arc_unrest_peace',
    kind: 'delayed_payoff',
    consequenceOf: 'КРИЗИС В КАВКАЗИИ',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['neighbors', 'diplomacy', 'security', 'foreign'],
    prompt:
      '«Эхо миссии: наши миротворцы удержали перевалы Кавказии без крови! Местные дарят сыр, а новое правительство просит договор»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Оставить гарнизон на год',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -4, public: -4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'MOUNTAIN_STABLE', value: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      outcomeTicker: 'Горные перевалы под надёжной охраной Республики.'
    },
    right: {
      label: 'Передать власть и вернуться',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 6, economy: 6, security: -8 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'MOUNTAIN_STABLE', value: true },
        { type: 'newsTicker', headline: 'Миротворцев встречают дома с флагами — союз спасён!', tone: 'neutral' }
      ]
    }
  },
  {
    id: 'card_nbr_arc_unrest_wall',
    kind: 'delayed_payoff',
    consequenceOf: 'КРИЗИС В КАВКАЗИИ',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['neighbors', 'diplomacy', 'security', 'foreign'],
    prompt:
      '«Эхо закрытой границы: в горах сменился режим, контрабанда прёт по тропам, а транзитный свет моргает каждые сутки»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Тянуть бетонный забор дальше',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -8, public: -4 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Народ шутит: стена защищает нас от горного сыра.', tone: 'meme' }
      ]
    },
    right: {
      label: 'Срочно мириться и открыть КПП',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: 6, security: -8 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'MOUNTAIN_STABLE', value: true },
        { type: 'newsTicker', headline: 'КПП у Кавказии открыт — стороны договорились о новом мире.', tone: 'neutral' }
      ]
    }
  },
  {
    id: 'card_nbr_arc_energy',
    kind: 'story',
    characterId: 'char_chairman_wei',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'economy', 'tech'],
    conditions: [
      {
        type: 'or',
        conditions: [
          { type: 'flag', flag: 'STEPPE_ALLY', expected: true },
          { type: 'flag', flag: 'PORT_CORRIDOR', expected: true }
        ]
      }
    ],
    prompt:
      '«Ветряки Порто-Норда, газ Степного Союза и ЛЭП Горной Республики можно сшить в единый энергомост. Блэкаут станет мифом!»',
    weight: 17,
    oncePerRun: true,
    left: {
      label: 'Копать автономные резервы',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 6, tech: 4, economy: -6 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Ставка на свои подстанции: дороже, зато без чужих рубильников.'
    },
    right: {
      label: 'Врубить общий энергомост!',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 6, security: -8 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'ENERGY_BRIDGE', value: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 },
        { type: 'newsTicker', headline: 'Единое энергокольцо соседей запустилось с рекордом мощности!', tone: 'neutral' }
      ]
    }
  },
  {
    id: 'card_nbr_arc_currency',
    kind: 'story',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'economy', 'trade'],
    conditions: [
      {
        type: 'or',
        conditions: [
          { type: 'flag', flag: 'CUSTOMS_UNION', expected: true },
          { type: 'flag', flag: 'NEIGHBOR_PACT', expected: true }
        ]
      }
    ],
    prompt:
      '«Четыре страны готовы ввести единую валюту — „союзный талер“. Комиссии исчезнут, но курс придётся делить с соседями»',
    weight: 18,
    oncePerRun: true,
    left: {
      label: 'Своя валюта надёжнее',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -4, tech: -4 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Эльвира надела брошь в виде сейфа: «Свой станок ближе к телу».'
    },
    right: {
      label: 'Печатать общий талер!',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 4, security: -8 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'UNION_CURRENCY', value: true },
        { type: 'newsTicker', headline: 'На купюре нового талера изобразили мост, танкер и гору!', tone: 'meme' }
      ],
      nextCardId: 'card_nbr_arc_parliament'
    }
  },
  {
    id: 'card_nbr_arc_parliament',
    kind: 'story',
    characterId: 'char_artem_siniy',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['neighbors', 'diplomacy', 'media', 'foreign'],
    conditions: [
      {
        type: 'or',
        conditions: [
          { type: 'flag', flag: 'NEIGHBOR_PACT', expected: true },
          { type: 'flag', flag: 'UNION_CURRENCY', expected: true }
        ]
      }
    ],
    prompt:
      '«Парламент соседей требует логотип и правила: дать каждой стране право вето или голосовать по числу жителей?»',
    weight: 19,
    oncePerRun: true,
    left: {
      label: 'Каждой стране — вето',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 6, economy: -4, security: -4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'UNION_PARLIAMENT', value: true }
      ],
      outcomeTicker: 'Зал Парламента соседей пообещал спорить культурно и без драки.'
    },
    right: {
      label: 'Голоса по размеру экономики',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 8, security: 4, public: -6 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'UNION_PARLIAMENT', value: true },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: 1 }
      ],
      outcomeTicker: 'Артём нарисовал герб Союза за 900 млн — синий круг с тремя точками.'
    }
  },
  {
    id: 'card_nbr_arc_charter_prep',
    kind: 'story',
    characterId: 'char_alisa',
    chapterIds: ['ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['neighbors', 'diplomacy', 'foreign'],
    conditions: [{ type: 'flag', flag: 'NEIGHBOR_PACT', expected: true }],
    prompt:
      '«Черновик Большого Союза готов! Послы спорят лишь об одном: перенести общую столицу в Порто-Норд или оставить у нас?»',
    weight: 22,
    oncePerRun: true,
    left: {
      label: 'Столица будет только у нас',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 4, security: 6, economy: -4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'UNION_CAPITAL_HOME', value: true }
      ],
      outcomeTicker: 'Делегации согласились приехать на финальное подписание к нам.'
    },
    right: {
      label: 'Устроить ротацию столиц',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 6, public: 4, security: -6 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'UNION_CAPITAL_ROTATE', value: true }
      ],
      nextCardId: 'card_nbr_arc_charter',
      outcomeTicker: 'Главы государств вылетели подписывать финальный Устав Союза!'
    }
  },
  {
    id: 'card_nbr_arc_charter',
    kind: 'story',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch4_cold_divide', 'ch5_summit_2035'],
    minTurn: 28,
    urgent: true,
    oncePerRun: true,
    tags: ['neighbors', 'diplomacy', 'foreign'],
    conditions: [{ type: 'flag', flag: 'NEIGHBOR_PACT', expected: true }],
    prompt:
      '«На столе Устав Большого Союза: Алатау, Порто-Норд и Кавказия ждут подписи. Создаём единую федерацию или храним суверенитет?»',
    weight: 30,
    left: {
      label: 'Сохранить независимость',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -4, public: 6, tech: -6 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_peace_treaty' },
        {
          type: 'newsTicker',
          headline: 'Республика осталась независимым центром силы в дружеском кольце!',
          tone: 'neutral'
        }
      ]
    },
    right: {
      label: 'Подписать федерацию Союза!',
      tone: 'diplomatic',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'UNION_FEDERATION_SIGNED', value: true },
        { type: 'addWorldTag', tag: 'federation', label: 'БОЛЬШОЙ СОЮЗ' },
        {
          type: 'newsTicker',
          headline: 'НОВАЯ ЭПОХА: подписан Устав Большого Союза четырёх республик!',
          tone: 'alert'
        },
        { type: 'endRun', endingId: 'union_federation', isVictory: true }
      ]
    }
  },

  // === ГЕОПОЛИТИКА, ЛЕНД-ЛИЗ, СОТРУДНИЧЕСТВО И ТРЕНИЯ (20 карт) ===
  {
    id: 'card_nbr_war_steppe_lendlease',
    kind: 'standard',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['neighbors', 'diplomacy', 'war', 'security'],
    conditions: [{ type: 'flag', flag: 'AT_WAR', expected: true }],
    oncePerRun: true,
    prompt:
      '«Степной Союз готов гнать топливо и бронемашины по ленд-лизу, но просит скидку на наш экспорт угля на десять лет»',
    weight: 22,
    left: {
      label: 'Откажем — вытянем сами',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 6, security: -8 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Генерал вздохнул: резервов солярки впритык.'
    },
    right: {
      label: 'Принять эшелоны ленд-лиза',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 },
        { type: 'newsTicker', headline: 'Из Алатау прибыли составы с топливом и бронетехникой!', tone: 'alert' }
      ]
    }
  },
  {
    id: 'card_nbr_war_port_grey',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['neighbors', 'diplomacy', 'war', 'trade', 'tech'],
    conditions: [{ type: 'flag', flag: 'AT_WAR', expected: true }],
    oncePerRun: true,
    prompt:
      '«Контрабандисты Порто-Норда предлагают серый импорт микросхем в ящиках с сельдью. Дорого, но дроны сразу полетят»',
    weight: 20,
    left: {
      label: 'Не связываться с серыми',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 4, economy: 6, tech: -10 }, ignoreScaling: true }
      ],
      outcomeTicker: 'В цехах собирают платы из старых стиральных машин.'
    },
    right: {
      label: 'Берём «рыбные» контейнеры',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 6, security: 6, economy: -8, public: -4 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'На таможне Порто-Норда рекордный спрос на мороженую сельдь.', tone: 'meme' }
      ]
    }
  },
  {
    id: 'card_nbr_war_strait_mediator',
    kind: 'standard',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['neighbors', 'diplomacy', 'war', 'foreign'],
    conditions: [{ type: 'flag', flag: 'AT_WAR', expected: true }],
    oncePerRun: true,
    prompt:
      '«Южный Пролив предлагает стать площадкой для тихих переговоров о перемирии. Оба штаба уже устали от ночных сводок»',
    weight: 22,
    left: {
      label: 'Перемирие подождёт',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -8, economy: -6 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Султан-Порт убрал стулья из зала переговоров.'
    },
    right: {
      label: 'Согласиться на посредничество',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: 6, security: -8 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_peace_treaty' },
        { type: 'newsTicker', headline: 'В Султан-Порте стартовали переговоры о прекращении огня!', tone: 'alert' }
      ]
    }
  },
  {
    id: 'card_nbr_blockade_trigger',
    kind: 'story',
    characterId: 'char_ronald_gold',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['neighbors', 'diplomacy', 'trade', 'foreign'],
    oncePerRun: true,
    prompt:
      '«В Султан-Порте буйная смена власти: новые власти требуют дань за каждый сухогруз, иначе перекроют Южный Пролив!»',
    weight: 16,
    left: {
      label: 'Откупиться ради тишины',
      tone: 'cynical',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: -10, public: 4, security: -6 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Казна заплатила отступные — танкеры пока проходят.', tone: 'alert' }
      ]
    },
    right: {
      label: 'Отказать шантажистам!',
      tone: 'hawk',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'startCrisis', crisisId: 'crisis_trade_blockade' },
        { type: 'newsTicker', headline: 'ТРЕВОГА: Султан-Порт начал морскую блокаду пролива!', tone: 'alert' }
      ]
    }
  },
  {
    id: 'card_nbr_joint_drills',
    kind: 'standard',
    characterId: 'char_general_gromov',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['neighbors', 'diplomacy', 'security'],
    prompt:
      '«Соседи зовут на учения „Степной щит“. Генералы хотят показать ракеты, а фермеры уже ворчат из-за перерытой травы»',
    weight: 13,
    left: {
      label: 'Уменьшить масштаб до штабов',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 6, public: 4, security: -6 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Показать всю мощь в степи!',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ]
    }
  },
  {
    id: 'card_nbr_naval_base',
    kind: 'standard',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'security', 'foreign'],
    prompt:
      '«Порто-Норд сдаёт в аренду причал для нашей военно-морской базы. Сделка на 25 лет, но Западный Блок грозит нотой»',
    weight: 14,
    left: {
      label: 'Хватит и гражданского порта',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 6, public: 4, security: -8 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Поднять наш флаг на пирсе',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -6, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: -1 }
      ]
    }
  },
  {
    id: 'card_nbr_mountain_bridge',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['neighbors', 'diplomacy', 'economy'],
    prompt:
      '«Опора ЛЭП на перевале Горной Республики треснула от лавины. Соседи просят разделить счёт за ремонт 50 на 50»',
    weight: 13,
    left: {
      label: 'Пусть чинят сами',
      tone: 'cynical',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: -6, tech: -6 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Скинуться на общий ремонт',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: -4, public: 4, tech: 4, security: -4 }, ignoreScaling: true }
      ]
    }
  },
  {
    id: 'card_nbr_spy_swap',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'security', 'scandal'],
    prompt:
      '«На туманном мосту меняем трёх чужих шпионов на нашего хакера, который случайно угнал расписание соседнего метро»',
    weight: 13,
    left: {
      label: 'Оставить всех под замком',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, tech: -8, public: -6 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Провести тихий обмен',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 6, public: 4, security: -8 }, ignoreScaling: true }
      ]
    }
  },
  {
    id: 'card_nbr_visa_riot',
    kind: 'standard',
    characterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['neighbors', 'diplomacy', 'media'],
    prompt:
      '«На КПП со Степным Союзом пробка на 40 км: водители устроили шашлычный лагерь и требуют отменить визовые штампы!»',
    weight: 14,
    left: {
      label: 'Усилить пост и разогнать',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -8, economy: -4 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Ввести быстрый электронный QR',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 4, public: 6, economy: 6, security: -10 }, ignoreScaling: true }
      ]
    }
  },
  {
    id: 'card_nbr_water_dispute',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'eco'],
    prompt:
      '«В Степном Союзе перед посевной прикрыли шлюзы общей реки! Наши поля сохнут, а эко-блогеры требуют санкций за воду»',
    weight: 14,
    left: {
      label: 'Перекрыть им транзит зерна',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -4, economy: -6 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Собрать научную эко-комиссию',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 4, economy: -6, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 1 }
      ]
    }
  },
  {
    id: 'card_nbr_arctic_convoy',
    kind: 'standard',
    characterId: 'char_chairman_wei',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'trade', 'foreign'],
    prompt:
      '«Председатель Вэй зовёт в арктический конвой мимо Порто-Норда: на неделю быстрее Южного Пролива, но лёд не любит спешки»',
    weight: 13,
    left: {
      label: 'Идти проверенным югом',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -4, tech: -4 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Вести караван сквозь льды!',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 4, security: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ]
    }
  },
  {
    id: 'card_nbr_gold_vs_wei',
    kind: 'story',
    characterId: 'char_ronald_gold',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'foreign', 'trade'],
    oncePerRun: true,
    prompt:
      '«Двойной шах: Голд зовёт саммит в Порто-Норд, а Вэй — в Алатау. Приедешь к одному — второй накроет тарифами!»',
    weight: 16,
    left: {
      label: 'Полететь к Вэю в Алатау',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 4, public: -6, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: -1 }
      ],
      outcomeTicker: 'Вэй рукоплещет; Голд пообещал «лучшие пошлины всех времён».'
    },
    right: {
      label: 'Выбрать Голда и Порто-Норд',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, security: 6, tech: -8, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: -1 }
      ],
      outcomeTicker: 'Голд подарил золотой галстук; Вэй вежливо взял паузу в кредитах.'
    }
  },
  {
    id: 'card_nbr_neutrals_summit',
    kind: 'standard',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['neighbors', 'diplomacy', 'foreign'],
    prompt:
      '«Клуб нейтральных стран торгуется за кресло в мировой комиссии. Обещай дешёвый транзит — и они проголосуют за нас»',
    weight: 13,
    left: {
      label: 'Не покупать голоса скидками',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 6, public: -6, security: -4 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Выбить кресло через скидки',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 6, security: 6, economy: -8 }, ignoreScaling: true }
      ]
    }
  },
  {
    id: 'card_nbr_refugees',
    kind: 'standard',
    characterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'foreign'],
    prompt:
      '«Из-за засухи и стычек за перевалом тысячи семей просят временный коридор. Гуманитарные фонды ждут решения к вечеру»',
    weight: 14,
    left: {
      label: 'Пускать только по квотам',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: 4, public: -8 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Открыть временный коридор',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -6, security: -6 }, ignoreScaling: true }
      ]
    }
  },
  {
    id: 'card_nbr_spaceport',
    kind: 'standard',
    characterId: 'char_marcus_x',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['neighbors', 'diplomacy', 'tech', 'bigtech'],
    prompt:
      '«Степной Союз сдаёт старую стартовую площадку. Давайте вместе с Маркусом Иксом запускать спутники и мемы на орбиту!»',
    weight: 14,
    left: {
      label: 'Земных проблем пока хватает',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 6, public: -4, tech: -10 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Строить общий космодром!',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 8, public: 4, economy: -10, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 }
      ]
    }
  },
  {
    id: 'card_nbr_freya_green_pact',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'eco', 'foreign'],
    oncePerRun: true,
    prompt:
      '«Фрейя Норд привезла зелёный пакт для всего пролива: ветряки на скалах, чистый флот и квоты на дым из заводских труб»',
    weight: 14,
    left: {
      label: 'Заводы важнее облаков',
      tone: 'cynical',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: -8, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: -1 }
      ]
    },
    right: {
      label: 'Подписать зелёный пакт!',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 4, economy: -6, security: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_green_tax' },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 1 }
      ]
    }
  },
  {
    id: 'card_nbr_song_contest',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms', 'ch5_summit_2035'],
    tags: ['neighbors', 'diplomacy', 'media'],
    prompt:
      '«На конкурсе песни соседей наше жюри отдало 12 баллов Горной Республике вместо Степного Союза. Посол уже пишет ноту протеста»',
    weight: 12,
    left: {
      label: 'Жюри не подсудно — пусть споют',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 6, security: -6, economy: -4 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Срочно учредить гран-при Степи',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: -4, public: -4, security: 6 }, ignoreScaling: true }
      ]
    }
  },
  {
    id: 'card_nbr_ai_customs',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['neighbors', 'diplomacy', 'ai', 'tech'],
    prompt:
      '«Новая ИИ-таможня на всех границах идеально ловит контрабанду, но сегодня задержала свадебный кортеж мэра Порто-Норда»',
    weight: 13,
    left: {
      label: 'Вернуть живых инспекторов',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: -8, economy: -4 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Обновить модель и извиниться',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 6, economy: 6, public: -8, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: 1 }
      ]
    }
  },
  {
    id: 'card_nbr_cable_sabotage',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['neighbors', 'diplomacy', 'tech', 'security'],
    prompt:
      '«У Южного Пролива порван подводный оптокабель. Султан-Порт кивает на „неуклюжий якорь“, но трафик уже упал на треть!»',
    weight: 14,
    left: {
      label: 'Обвинить соседей в диверсии',
      tone: 'hawk',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -4, economy: -6, tech: -8 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Тихо проложить спутниковый мост',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 6, economy: -6, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 }
      ]
    }
  },
  {
    id: 'card_nbr_passport_meme',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['neighbors', 'diplomacy', 'media'],
    prompt:
      '«Порто-Норд ввёл сканер биометрии с обязательной улыбкой на КПП. Угрюмые дальнобойщики требуют зеркальный ответ!»',
    weight: 12,
    left: {
      label: 'Ответить суровым лицом в анкете',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -4, economy: -4 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Раздать смайл-значки всем фурам',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 6, economy: 4, security: -8 }, ignoreScaling: true }
      ]
    }
  }
];
