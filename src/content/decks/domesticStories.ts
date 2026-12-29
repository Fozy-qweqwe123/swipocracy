import type { Card } from '../../engine/types';

/**
 * Внутренняя политика Республики Медиана:
 * 2 стартовые завязки, 4 мини-арки с отложенными последствиями (14 карт)
 * и 20 живых внутренних событий по главам I–V.
 * Итого: 36 уникальных карт (card_dom_*).
 */
export const DOMESTIC_STORY_CARDS: Card[] = [
  // === 1. СТАРТОВЫЕ ВНУТРЕННИЕ ЗАВЯЗКИ (2 КАРТЫ) ===
  {
    id: 'card_dom_open_gov_riot',
    kind: 'story',
    isOpening: true,
    oncePerRun: true,
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['economy', 'region', 'budget', 'intrigue'],
    prompt:
      '«С первым днём в кресле! Губернаторы устроили бунт у входа: требуют удвоить бюджеты регионов или грозят не включать батареи.»',
    weight: 55,
    left: {
      label: 'Урезать дотации до нуля',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 10, security: 4, public: -12 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_gov_budget_stance', value: 'hardline' },
        {
          type: 'newsTicker',
          headline: 'Центр заморозил дотации: губернаторы грозят топить дровами!',
          tone: 'alert'
        }
      ]
    },
    right: {
      label: 'Выдать аванс под расписку',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 9, economy: -12, security: 4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_gov_budget_stance', value: 'advance' },
        {
          type: 'newsTicker',
          headline: 'Губернаторы уехали с чемоданами денег и пообещали тёплый сезон.',
          tone: 'neutral'
        }
      ]
    }
  },
  {
    id: 'card_dom_open_move_ministries',
    kind: 'story',
    isOpening: true,
    oncePerRun: true,
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['region', 'politics', 'reform'],
    prompt:
      '«Чтобы разгрузить столицу, предлагают перенести половину министерств в регионы. Столичные чиновники в ужасе скупают чемоданы.»',
    weight: 55,
    left: {
      label: 'Оставить все ведомства дома',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 5, economy: 4, public: -10 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_ministries_location', value: 'capital' },
        {
          type: 'newsTicker',
          headline: 'Министерства остались в центре — пробки выдохнули с облегчением.',
          tone: 'neutral'
        }
      ]
    },
    right: {
      label: 'Расселить чиновников по стране',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, tech: 4, economy: -12 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_ministries_location', value: 'regions' },
        {
          type: 'newsTicker',
          headline: 'Минтранс переезжает в тайгу: «Зато сразу узнаем про дороги!»',
          tone: 'meme'
        }
      ]
    }
  },

  // === 2. МИНИ-АРКА 1: «ЗАГОВОР ГУБЕРНАТОРОВ И АВТОНОМИЯ СЕВЕРА» (4 КАРТЫ) ===
  {
    id: 'card_dom_north_ultimatum',
    kind: 'story',
    oncePerRun: true,
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['intrigue', 'region', 'economy'],
    prompt:
      '«Северные области шлют тайный ультиматум: отдай половину сырьевых налогов или они “случайно” потеряют связь с центром.»',
    weight: 58,
    left: {
      label: 'Направить аудит на Север',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      nextCardId: 'card_dom_north_audit',
      effects: [
        { type: 'meter', deltas: { security: 5, public: -6 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_north_path', value: 'audit' },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 1 }
      ],
      outcomeTicker: 'Инспекция вылетела на Север. Губернаторы резко полюбили печи.'
    },
    right: {
      label: 'Тихо подкупить элиты дотацией',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: -11, public: 5, security: -5 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_north_path', value: 'bribe' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_north_threat',
          delayTurns: 3,
          priority: 82,
          tags: ['intrigue', 'region'],
          tickerStages: [
            'Северные элиты довольны, но шепчутся о “своей республике”…',
            'СРОЧНО: главы северных областей собрали закрытый съезд!'
          ],
          payloadCardId: 'card_dom_north_threat'
        }
      ],
      outcomeTicker: 'Транш ушёл в туман. Аппетиты северян только выросли.'
    }
  },
  {
    id: 'card_dom_north_audit',
    kind: 'delayed_payoff',
    oncePerRun: true,
    consequenceOf: 'УЛЬТИМАТУМ СЕВЕРА',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['intrigue', 'economy', 'scandal'],
    prompt:
      '«Аудит вскрыл чёрную кассу Севера: яхты с подогревом, золотые лопаты и тендеры на чистку снега в июле. Кого трогаем?»',
    weight: 10,
    left: {
      label: 'Арестовать всю верхушку',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 10, security: 4, public: -11 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_north_audit_result', value: 'arrested' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_north_threat',
          delayTurns: 3,
          priority: 86,
          tags: ['intrigue', 'security'],
          tickerStages: [
            'Аресты на Севере: местные чиновники жгут папки во дворах.',
            'МЯТЕЖ: северные районы требуют отпустить “своих”!'
          ],
          payloadCardId: 'card_dom_north_threat'
        }
      ]
    },
    right: {
      label: 'Замять дело ради тишины',
      tone: 'diplomatic',
      emotion: 'neutral',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: -8, public: 5, security: -7 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_north_audit_result', value: 'hushed' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_north_threat',
          delayTurns: 4,
          priority: 80,
          tags: ['intrigue', 'region'],
          tickerStages: [
            'Дело о золотых лопатах тихо ушло в архив.',
            'На Севере решили, что центр испугался, и готовят ультиматум!'
          ],
          payloadCardId: 'card_dom_north_threat'
        }
      ]
    }
  },
  {
    id: 'card_dom_north_threat',
    kind: 'delayed_payoff',
    oncePerRun: true,
    consequenceOf: 'СЕВЕРНЫЙ ЗАГОВОР',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['intrigue', 'security', 'region'],
    prompt:
      '«Северный съезд объявил о планах автономии и печатает свои купюры с медведем! Медлить нельзя — как отвечаем на угрозу?»',
    weight: 10,
    left: {
      label: 'Начать торг о федерации',
      tone: 'diplomatic',
      emotion: 'neutral',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { public: 7, economy: -5, security: -5 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_north_response', value: 'talks' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_north_finale',
          delayTurns: 3,
          priority: 88,
          tags: ['intrigue', 'region'],
          tickerStages: [
            'В столице торгуются о полномочиях Северного округа.',
            'ФИНАЛ: на столе проект договора о судьбе Севера!'
          ],
          payloadCardId: 'card_dom_north_finale'
        }
      ]
    },
    right: {
      label: 'Перекрыть трассы и связь',
      tone: 'hawk',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 7, public: -9, tech: -5 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_north_response', value: 'blockade' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_north_finale',
          delayTurns: 3,
          priority: 90,
          tags: ['intrigue', 'security'],
          tickerStages: [
            'Трассы на Север закрыты — в городе кончились мандарины.',
            'РАЗВЯЗКА: северяне просят финальных условий из столицы!'
          ],
          payloadCardId: 'card_dom_north_finale'
        }
      ]
    }
  },
  {
    id: 'card_dom_north_finale',
    kind: 'delayed_payoff',
    oncePerRun: true,
    consequenceOf: 'АВТОНОМИЯ СЕВЕРА',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['intrigue', 'region', 'security'],
    prompt:
      '«Момент истины для Севера: подписываем широкую федерализацию с долей налогов или сажаем туда жёсткого наместника из центра?»',
    weight: 10,
    left: {
      label: 'Узаконить мягкую федерацию',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 9, economy: 7, security: -12 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_north_resolved', value: 'federalized' },
        { type: 'addWorldTag', tag: 'north_federation', label: 'СЕВЕРНАЯ ФЕДЕРАЦИЯ' },
        {
          type: 'newsTicker',
          headline: 'Северный договор подписан: автономия в обмен на мир и транзит!',
          tone: 'neutral'
        }
      ]
    },
    right: {
      label: 'Назначить жёсткого наместника',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 9, economy: 5, public: -13 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_north_resolved', value: 'governor_general' },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 },
        {
          type: 'newsTicker',
          headline: 'На Север едет наместник с бронепоездом и новой печатью.',
          tone: 'alert'
        }
      ]
    }
  },

  // === 3. МИНИ-АРКА 2: «ТАЙНА СЕКРЕТНОГО МЕТРО-2» (3 КАРТЫ) ===
  {
    id: 'card_dom_metro2_breach',
    kind: 'story',
    oncePerRun: true,
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['intrigue', 'security'],
    prompt:
      '«Рабочие пробили стену в метро и вышли в заброшенный бункер Метро-2! Внутри столы из шестидесятых и гудящая линия связи.»',
    weight: 50,
    left: {
      label: 'Засекретить и залить бетоном',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 6, tech: -6, economy: -5 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_metro2_fate', value: 'sealed' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_metro2_payoff',
          delayTurns: 4,
          priority: 76,
          tags: ['intrigue', 'security'],
          tickerStages: [
            'Проход в Метро-2 залит бетоном, но диггеры уже сняли ролик.',
            'УТЕЧКА: в сети появились чертежи секретной ветки!'
          ],
          payloadCardId: 'card_dom_metro2_payoff'
        }
      ]
    },
    right: {
      label: 'Решить, кому отдать объект',
      tone: 'diplomatic',
      emotion: 'neutral',
      showEchoHint: true,
      nextCardId: 'card_dom_metro2_use',
      effects: [
        { type: 'meter', deltas: { public: 5, security: -5 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_metro2_fate', value: 'evaluating' }
      ],
      outcomeTicker: 'Бункер оцепили, пока наверху спорят о его будущем.'
    }
  },
  {
    id: 'card_dom_metro2_use',
    kind: 'delayed_payoff',
    oncePerRun: true,
    consequenceOf: 'СЕКРЕТНЫЙ БУНКЕР',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['intrigue', 'security'],
    prompt:
      '«На Метро-2 два претендента: историки хотят музей с фонариками, а айтишники — прохладный подземный дата-центр для всей страны.»',
    weight: 10,
    left: {
      label: 'Открыть музей «Бункер-61»',
      tone: 'populist',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { public: 8, economy: 4, security: -10 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_metro2_fate', value: 'museum' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_metro2_payoff',
          delayTurns: 3,
          priority: 78,
          tags: ['intrigue', 'security'],
          tickerStages: [
            'Билеты в «Бункер-61» раскупили на три месяца вперёд.',
            'ЧП В МУЗЕЕ: туристы случайно открыли запертую дверь!'
          ],
          payloadCardId: 'card_dom_metro2_payoff'
        }
      ]
    },
    right: {
      label: 'Отдать айтишникам под серверы',
      tone: 'tech',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { tech: 7, economy: -6, security: -5 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_metro2_fate', value: 'datacenter' },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_metro2_payoff',
          delayTurns: 3,
          priority: 78,
          tags: ['intrigue', 'security'],
          tickerStages: [
            'В Метро-2 гудят тысячи серверов — пинг упал вдвое.',
            'НАХОДКА: инженеры нашли за фальшстеной тайный архив!'
          ],
          payloadCardId: 'card_dom_metro2_payoff'
        }
      ]
    }
  },
  {
    id: 'card_dom_metro2_payoff',
    kind: 'delayed_payoff',
    oncePerRun: true,
    consequenceOf: 'ТАЙНА МЕТРО-2',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['intrigue', 'security'],
    prompt:
      '«Тайна Метро-2 всё-таки всплыла! За гермодверью нашли старые папки с компроматом на прошлый кабинет и ключ от резервной сети.»',
    weight: 10,
    left: {
      label: 'Рассекретить папки для прессы',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 8, tech: 4, security: -12 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_metro2_secret', value: 'leaked' },
        {
          type: 'newsTicker',
          headline: 'Метро-2 оказалось хитом: Рунет разбирает старые доносы на мемы!',
          tone: 'meme'
        }
      ]
    },
    right: {
      label: 'Подключить резерв к спецсвязи',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 8, tech: 4, public: -11 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_sovereign_net' },
        { type: 'setFlag', flag: 'dom_metro2_secret', value: 'secured' },
        {
          type: 'newsTicker',
          headline: 'Секретный тоннель снова работает — теперь там суверенная связь.',
          tone: 'neutral'
        }
      ]
    }
  },

  // === 4. МИНИ-АРКА 3: «МЕГАСТРОЙКА: СКОРОСТНАЯ МАГИСТРАЛЬ ВОСТОК–ЗАПАД» (4 КАРТЫ) ===
  {
    id: 'card_dom_rail_overrun',
    kind: 'story',
    oncePerRun: true,
    characterId: 'char_chairman_wei',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['economy', 'megaproject', 'trade'],
    prompt:
      '«Смета вашей скоростной магистрали Восток–Запад выросла втрое! Мои инженеры достроят её дешевле, но на моих условиях.»',
    weight: 56,
    left: {
      label: 'Отдать подряд Вэю под ключ',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 6, tech: 4, security: -11 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 },
        { type: 'setFlag', flag: 'dom_rail_path', value: 'wei' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_rail_triumph',
          delayTurns: 4,
          priority: 82,
          tags: ['economy', 'megaproject'],
          tickerStages: [
            'Подрядчики Вэя кладут по 10 км рельсов в сутки!',
            'СДАЧА: первый экспресс Восток–Запад готов к пуску!'
          ],
          payloadCardId: 'card_dom_rail_triumph'
        }
      ]
    },
    right: {
      label: 'Посовещаться с нашей казной',
      tone: 'diplomatic',
      emotion: 'neutral',
      showEchoHint: true,
      nextCardId: 'card_dom_rail_choice',
      effects: [
        { type: 'meter', deltas: { security: 4, economy: -5 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Сделку с Востоком отложили — Минфин считает шпалы вручную.'
    }
  },
  {
    id: 'card_dom_rail_choice',
    kind: 'delayed_payoff',
    oncePerRun: true,
    consequenceOf: 'МЕГАСТРОЙКА ВОСТОК–ЗАПАД',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['economy', 'megaproject', 'budget'],
    prompt:
      '«Считаем честно: строить магистраль своими силами — больно для бюджета. Альтернатива — заморозить стройку и терпеть скандал.»',
    weight: 10,
    left: {
      label: 'Строить самим за счёт резерва',
      tone: 'tech',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: -11, public: 7, tech: 4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_rail_path', value: 'domestic' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_rail_triumph',
          delayTurns: 4,
          priority: 82,
          tags: ['economy', 'megaproject'],
          tickerStages: [
            'Отечественные бригады работают в три смены на трассе!',
            'ФИНИШ: скоростная магистраль выходит на тестовый рейс!'
          ],
          payloadCardId: 'card_dom_rail_triumph'
        }
      ]
    },
    right: {
      label: 'Заморозить до лучших времён',
      tone: 'cynical',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 6, public: -7, tech: -6 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_rail_path', value: 'frozen' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_rail_scandal',
          delayTurns: 3,
          priority: 82,
          tags: ['scandal', 'megaproject'],
          tickerStages: [
            'На брошенной трассе ржавеют опоры и исчезает щебень.',
            'СКАНДАЛ: блогеры сняли ролик про “дорогу в никуда”!'
          ],
          payloadCardId: 'card_dom_rail_scandal'
        }
      ]
    }
  },
  {
    id: 'card_dom_rail_triumph',
    kind: 'delayed_payoff',
    oncePerRun: true,
    consequenceOf: 'СКОРОСТНАЯ МАГИСТРАЛЬ',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['economy', 'megaproject', 'trade'],
    prompt:
      '«Магистраль открылась! Поезда летят триста в час, бизнес аплодирует, но таксисты просят субсидии, а таможня — новых сборов.»',
    weight: 10,
    left: {
      label: 'Открыть беспошлинный транзит',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 9, public: 7, security: -10 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_trade_corridor' },
        {
          type: 'newsTicker',
          headline: 'Рекордный транзит! Магистраль Восток–Запад окупается в два раза быстрее.',
          tone: 'neutral'
        }
      ]
    },
    right: {
      label: 'Ввести высокий сбор за проезд',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 9, security: 4, public: -12 }, ignoreScaling: true },
        {
          type: 'newsTicker',
          headline: 'Билет на экспресс стоит как крыло самолёта, зато казна довольна.',
          tone: 'meme'
        }
      ]
    }
  },
  {
    id: 'card_dom_rail_scandal',
    kind: 'delayed_payoff',
    oncePerRun: true,
    consequenceOf: 'ЗАМОРОЗКА МАГИСТРАЛИ',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['scandal', 'megaproject', 'economy'],
    prompt:
      '«Расследование по замороженной магистрали взорвало эфир: половина сметы ушла в щебень, которого не было. Как гасим скандал?»',
    weight: 10,
    left: {
      label: 'Показательно наказать подряд',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 7, security: 4, economy: -10 }, ignoreScaling: true },
        {
          type: 'newsTicker',
          headline: 'Бывших подрядчиков трассы отправили чинить её лопатами.',
          tone: 'meme'
        }
      ]
    },
    right: {
      label: 'Превратить насыпь в велодорогу',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 6, economy: -5, tech: -5 }, ignoreScaling: true },
        {
          type: 'newsTicker',
          headline: 'Самая дорогая велодорожка планеты попала в книгу рекордов!',
          tone: 'meme'
        }
      ]
    }
  },

  // === 5. МИНИ-АРКА 4: «ТЕРМОЯДЕРНЫЙ РЕАКТОР И ОХОТА ЗА УМАМИ» (3 КАРТЫ) ===
  {
    id: 'card_dom_fusion_pitch',
    kind: 'story',
    oncePerRun: true,
    characterId: 'char_sammy_oracle',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['tech', 'energy', 'megaproject'],
    prompt:
      '«Наши физики почти укротили термояд! Нужны миллиарды на запуск реактора — иначе команду перекупят конкуренты до конца года.»',
    weight: 54,
    left: {
      label: 'Финансировать запуск сейчас',
      tone: 'tech',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: -13, tech: 7, public: 5 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_fusion_path', value: 'launch' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_fusion_payoff',
          delayTurns: 4,
          priority: 85,
          tags: ['tech', 'energy'],
          tickerStages: [
            'Магниты реактора вышли на проектную мощность!',
            'СЕГОДНЯ: первый пуск термоядерного солнца в Медиане!'
          ],
          payloadCardId: 'card_dom_fusion_payoff'
        }
      ]
    },
    right: {
      label: 'Обсудить патент или эвакуацию',
      tone: 'diplomatic',
      emotion: 'neutral',
      showEchoHint: true,
      nextCardId: 'card_dom_fusion_deal',
      effects: [
        { type: 'meter', deltas: { economy: 4, tech: -6 }, ignoreScaling: true }
      ],
      outcomeTicker: 'В институте застыли в ожидании: продадут ли их разработки.'
    }
  },
  {
    id: 'card_dom_fusion_deal',
    kind: 'delayed_payoff',
    oncePerRun: true,
    consequenceOf: 'ТЕРМОЯДЕРНЫЙ ПРОЕКТ',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['tech', 'security', 'intrigue'],
    prompt:
      '«На учёных охотятся сразу три разведки. Либо выгодно продаём патент сейчас, либо эвакуируем лабораторию в закрытый город.»',
    weight: 10,
    left: {
      label: 'Продать патент на аукционе',
      tone: 'cynical',
      emotion: 'neutral',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 10, tech: -9, public: -5 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_fusion_path', value: 'sold' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_fusion_payoff',
          delayTurns: 3,
          priority: 80,
          tags: ['tech', 'energy'],
          tickerStages: [
            'Зарубежные корпорации делят купленный у нас патент.',
            'ОТГОЛОСОК: старая команда оставила нам “чертежи-дублёры”!'
          ],
          payloadCardId: 'card_dom_fusion_payoff'
        }
      ]
    },
    right: {
      label: 'Эвакуировать команду в бункер',
      tone: 'hawk',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 6, tech: 4, economy: -9 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dom_fusion_path', value: 'evacuated' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dom_fusion_payoff',
          delayTurns: 3,
          priority: 84,
          tags: ['tech', 'energy'],
          tickerStages: [
            'Физиков вывезли под охраной в таёжный технополис.',
            'ПУСК: закрытый реактор готов дать первый мегаватт!'
          ],
          payloadCardId: 'card_dom_fusion_payoff'
        }
      ]
    }
  },
  {
    id: 'card_dom_fusion_payoff',
    kind: 'delayed_payoff',
    oncePerRun: true,
    consequenceOf: 'ТЕРМОЯДЕРНЫЙ РЕАКТОР',
    characterId: 'char_marcus_x',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'energy', 'economy'],
    prompt:
      '«Момент истины для термояда! Реактор дал вспышку, но сеть трещит от перегрузки. Даём дешёвый свет народу или питаем ИИ-кластеры?»',
    weight: 10,
    left: {
      label: 'Снизить тарифы для граждан',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 9, economy: 5, tech: -7 }, ignoreScaling: true },
        { type: 'addWorldTag', tag: 'fusion_power', label: 'ЭРА ТЕРМОЯДА' },
        {
          type: 'newsTicker',
          headline: 'Счета за свет упали вдвое: страна празднует термоядерный прорыв!',
          tone: 'neutral'
        }
      ]
    },
    right: {
      label: 'Отдать мощность на ИИ и заводы',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 8, economy: 7, public: -11 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 },
        {
          type: 'newsTicker',
          headline: 'Триумф физики: суперкластеры гудят, но в кварталах мигает свет.',
          tone: 'alert'
        }
      ]
    }
  },

  // === 6. 20 ЖИВЫХ ВНУТРЕННИХ СОБЫТИЙ ПО ГЛАВАМ I–V ===
  {
    id: 'card_dom_truckers_strike',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs'],
    tags: ['street', 'economy', 'protest'],
    prompt:
      '«Дальнобойщики встали колонной на кольцевой из-за нового сбора за тонну. В магазинах уже исчезают гречка и энергетики!»',
    weight: 48,
    left: {
      label: 'Отменить дорожный сбор сразу',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 9, economy: -10, security: -4 } }]
    },
    right: {
      label: 'Ввести штраф за простой фур',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: 6, security: 5, public: -12 } }]
    }
  },
  {
    id: 'card_dom_record_harvest',
    kind: 'standard',
    characterId: 'char_ronald_gold',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs'],
    tags: ['economy', 'trade', 'agriculture'],
    prompt:
      '«У вас рекордный урожай зерна! Продайте мне весь излишек за доллары — иначе цена хлеба дома всё равно подскочит.»',
    weight: 46,
    left: {
      label: 'Продать излишки за границу',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 9, public: -8 } }]
    },
    right: {
      label: 'Оставить зерно внутри страны',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 9, security: 4, economy: -10 } }]
    }
  },
  {
    id: 'card_dom_defense_audit',
    kind: 'standard',
    characterId: 'char_general_gromov',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['military', 'intrigue', 'scandal'],
    prompt:
      '«Проверка в оборонке нашла склад с картонными шлемами по цене титана. Выносим сор из избы или тихо меняем генерала?»',
    weight: 50,
    left: {
      label: 'Открытый суд и посадки',
      tone: 'populist',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: 5, security: -11 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -1 }
      ]
    },
    right: {
      label: 'Заменить подрядчика без шума',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { security: 6, economy: -6, public: -6 } }]
    }
  },
  {
    id: 'card_dom_summer_wildfires',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms'],
    tags: ['eco', 'disaster', 'region'],
    prompt:
      '«Аномальная жара подожгла тайгу в четырёх областях! Дым дошёл до столицы, а волонтёры просят авиацию вместо обещаний.»',
    weight: 48,
    left: {
      label: 'Срочно поднять весь резерв МЧС',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 10, economy: -11, security: 4 } }]
    },
    right: {
      label: 'Не тушить — дорого для казны',
      tone: 'cynical',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { economy: 6, public: -12, tech: -5 } }]
    }
  },
  {
    id: 'card_dom_regional_olympics',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs'],
    tags: ['culture', 'budget', 'megaproject'],
    prompt:
      '«Регион выиграл право на Олимпиаду! Смета стадионов уже как годовой бюджет, но я нарисовал талисман — синий енот.»',
    weight: 45,
    left: {
      label: 'Урезать шоу и смету вдвое',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 7, public: -6 } }]
    },
    right: {
      label: 'Строить с размахом и фейерверками',
      tone: 'populist',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 9, tech: 4, economy: -12 } }]
    }
  },
  {
    id: 'card_dom_robot_ambulance',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide'],
    tags: ['ai', 'health', 'tech'],
    prompt:
      '«Внедрим роботов-диагностов в скорую помощь! Ставят диагноз за две секунды, но иногда советуют перезагрузиться.»',
    weight: 46,
    left: {
      label: 'Пусть ездят только врачи',
      tone: 'populist',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 7, economy: -6, tech: -8 } }]
    },
    right: {
      label: 'Запустить робо-бригады в серию',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 7, economy: 5, public: -9 } }]
    }
  },
  {
    id: 'card_dom_taiga_gold_rush',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms'],
    tags: ['economy', 'region', 'eco'],
    prompt:
      '«В тайге нашли крупную жилу золота! Старатели рванули туда с лопатами, а экологи требуют объявить участок заповедником.»',
    weight: 45,
    left: {
      label: 'Отдать жилу в разработку',
      tone: 'cynical',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { economy: 9, security: 4, public: -9 } }]
    },
    right: {
      label: 'Закрыть тайгу под заповедник',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 8, economy: -7 } }]
    }
  },
  {
    id: 'card_dom_oligarch_club',
    kind: 'standard',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['intrigue', 'economy', 'elite'],
    prompt:
      '«Тайный клуб олигархов собрался в бане и ждёт сигнала: скинуться на “добровольный взнос” или готовиться к вывозу капитала?»',
    weight: 48,
    left: {
      label: 'Ввести разовый сбор с богатых',
      tone: 'hawk',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 8, public: 5, tech: -8 } }]
    },
    right: {
      label: 'Обещать неприкосновенность',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 5, tech: 4, public: -9 } }]
    }
  },
  {
    id: 'card_dom_monument_war',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs'],
    tags: ['culture', 'media', 'street'],
    prompt:
      '«На главной площади перессорились из-за памятника: молодёжь требует кота из мема, а ветераны — сурового фельдмаршала.»',
    weight: 44,
    left: {
      label: 'Поставить бронзового маршала',
      tone: 'hawk',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { security: 6, public: -7 } }]
    },
    right: {
      label: 'Утвердить памятник мем-коту',
      tone: 'populist',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 9, security: -8, economy: 4 } }]
    }
  },
  {
    id: 'card_dom_secret_auction',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['intrigue', 'economy', 'scandal'],
    prompt:
      '«В подвале Минфина идёт закрытый аукцион госзаводов “для своих”. Остановим продажу или поднимем стартовую цену вдвое?»',
    weight: 47,
    left: {
      label: 'Отменить торги и всё вернуть',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { public: 8, security: 4, economy: -11 } }]
    },
    right: {
      label: 'Продать с двойной наценкой',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 9, public: -8, security: -6 } }]
    }
  },
  {
    id: 'card_dom_subscription_tax',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs'],
    tags: ['economy', 'media', 'tax'],
    prompt:
      '«Депутаты придумали гениальный налог — на безделье и платные подписки! Зрители в чате уже готовят факелы и дизлайки.»',
    weight: 45,
    left: {
      label: 'Зарезать закон до чтения',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 9, economy: -7 } }]
    },
    right: {
      label: 'Обложить стриминги налогом',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 8, public: -8, tech: -5 } }]
    }
  },
  {
    id: 'card_dom_procurement_leak',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide'],
    tags: ['intrigue', 'media', 'scandal'],
    prompt:
      '«В сеть слили базу госзакупок: там шредеры по цене лимузина и чайники с позолотой. Блокировать зеркала или наказать воров?»',
    weight: 48,
    left: {
      label: 'Заблокировать сайт расследований',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 6, tech: -9, public: -8 } }]
    },
    right: {
      label: 'Открыть данные и устроить чистку',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 9, tech: 4, security: -9 } }]
    }
  },
  {
    id: 'card_dom_courier_riot',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['street', 'economy', 'tech'],
    prompt:
      '«Курьеры с жёлтыми рюкзаками окружили парламент! Агрегаторы урезали им тариф, а город без доставки впал в истерику.»',
    weight: 46,
    left: {
      label: 'Обязать сервисы доплатить людям',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 9, economy: -6, tech: -7 } }]
    },
    right: {
      label: 'Ставка на дроны-доставщики',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 6, economy: 4, public: -9 } }]
    }
  },
  {
    id: 'card_dom_people_lottery',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['economy', 'media', 'budget'],
    prompt:
      '«В бюджете дыра! Запустим народную лотерею с главным призом “день в кресле президента”? Билеты разметут за вечер!»',
    weight: 44,
    left: {
      label: 'Нельзя торговать креслом',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 5, economy: -6 } }]
    },
    right: {
      label: 'Крутим барабан в прямом эфире!',
      tone: 'populist',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 8, public: 6, security: -12 } }]
    }
  },
  {
    id: 'card_dom_science_city',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['tech', 'security', 'region'],
    prompt:
      '«Учёные из закрытого города науки просят снять шлагбаум и впустить инвесторов. Без денег они варят кофе в реакторах.»',
    weight: 46,
    left: {
      label: 'Сохранить режим секретности',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 7, economy: -6, tech: -8 } }]
    },
    right: {
      label: 'Открыть город для венчура',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 7, economy: 6, security: -10 } }]
    }
  },
  {
    id: 'card_dom_ai_school_reform',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide'],
    tags: ['ai', 'education', 'tech'],
    prompt:
      '«Предлагаем заменить школьные учебники личным ИИ-репетитором! Правда, половина учеников сразу просит его писать за них.»',
    weight: 46,
    left: {
      label: 'Оставить бумажные учебники',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 6, security: 4, tech: -10 } }]
    },
    right: {
      label: 'Внедрить ИИ в каждый класс',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 7, economy: 4, public: -9 } },
        { type: 'addModifier', modifierId: 'mod_ai_ministries' }
      ]
    }
  },
  {
    id: 'card_dom_tower_relocation',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['region', 'street', 'budget'],
    prompt:
      '«Старые башни трещат, жильцы требуют срочного переселения. Перевезти их в стильные модули на окраине или ремонтировать центр?»',
    weight: 45,
    left: {
      label: 'Ремонтировать старые кварталы',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 8, economy: -8 } }]
    },
    right: {
      label: 'Расселить в модули за городом',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 7, tech: 4, public: -9 } }]
    }
  },
  {
    id: 'card_dom_rare_meds_shortage',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['health', 'trade', 'street'],
    prompt:
      '«В аптеках пропали редкие лекарства из-за срыва импорта! Экстренно закупаем втридорога или запускаем своё производство?»',
    weight: 48,
    left: {
      label: 'Экстренный импорт любой ценой',
      tone: 'populist',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { public: 10, economy: -11 } }]
    },
    right: {
      label: 'Свои заводы — но через квартал',
      tone: 'tech',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { tech: 6, economy: 5, public: -11 } }]
    }
  },
  {
    id: 'card_dom_streamer_tax_raid',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['media', 'economy', 'security'],
    prompt:
      '«Налоговая просит добро на ночной рейд по топ-стримерам: в эфирах крутятся миллиарды, а в декларациях — три доната.»',
    weight: 45,
    left: {
      label: 'Устроить показательный рейд',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: 8, security: 4, public: -10 } }]
    },
    right: {
      label: 'Амнистия за честную ставку 5%',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 6, economy: 5, security: -8 } }]
    }
  },
  {
    id: 'card_dom_traffic_free_fest',
    kind: 'standard',
    characterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon', 'ch5_summit_2035'],
    tags: ['culture', 'street', 'eco'],
    prompt:
      '«Мэрия затеяла фестиваль “Столица без пробок” — перекроют весь центр ради самокатов. Водители уже пишут петицию.»',
    weight: 44,
    left: {
      label: 'Отменить и вернуть полосы авто',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 5, security: 4, public: -6 } }]
    },
    right: {
      label: 'Закрыть центр на три дня!',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, tech: 4, economy: -9 } },
        { type: 'addModifier', modifierId: 'mod_green_tax' }
      ]
    }
  }
];
