import type { Card } from '../../engine/types';

/**
 * Колода тайных операций, разведки, кибервойн, дипфейков и острых мировых событий.
 * Все ID имеют префикс `card_ops_*` и не ссылаются за пределы этого файла.
 */
export const SECRET_OPS_CARDS: Card[] = [
  // =========================================================================
  // 1. АРКА «РАЗВЕДКА, КРОТ В СОВБЕЗЕ И КОНТРИГРА» (5 карт)
  // =========================================================================
  {
    id: 'card_ops_mole_lead',
    kind: 'story',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['intrigue', 'security', 'scandal'],
    prompt:
      '«Секретный протокол Совбеза оказался на даркнете через 4 минуты после конца встречи. Кто-то из зала сливает нас в прямом эфире!»',
    weight: 42,
    oncePerRun: true,
    left: {
      label: 'Следить тихо — не спугнуть',
      tone: 'cynical',
      emotion: 'neutral',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: -4, tech: 6 } },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ops_mole_watch',
          delayTurns: 2,
          priority: 86,
          tags: ['intrigue', 'security'],
          tickerStages: [
            'Служба безопасности перевела роутеры Совбеза в режим «ловушка»…',
            'Логи показали ночную синхронизацию с чужим спутником!'
          ],
          payloadCardId: 'card_ops_mole_polygraph'
        }
      ],
      outcomeTicker: 'В Совбезе включили тихую прослушку. Крот пока не догадывается.'
    },
    right: {
      label: 'Поднять тревогу и обыскать зал',
      tone: 'hawk',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -6 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      nextCardId: 'card_ops_mole_polygraph',
      outcomeTicker: 'В Совбезе изъяли телефоны и даже умные часы. Все нервничают.'
    }
  },
  {
    id: 'card_ops_mole_polygraph',
    kind: 'delayed_payoff',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['intrigue', 'security'],
    prompt:
      '«Трое подозреваемых в бункере: советник, криптограф и курьер с термосом. Все прошли полиграф идеально — значит, профи!»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Зажать на ночном допросе',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, public: -8, economy: -4 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      nextCardId: 'card_ops_mole_disinfo',
      outcomeTicker: 'Допрос длился до рассвета — курьер признался только в краже чая.'
    },
    right: {
      label: 'Отследить радиосигнал тихо',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 8, security: -4 } },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 }
      ],
      nextCardId: 'card_ops_mole_disinfo',
      outcomeTicker: 'Спецотдел поймал пакет данных прямо из подкладки пиджака советника.'
    }
  },
  {
    id: 'card_ops_mole_disinfo',
    kind: 'delayed_payoff',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['intrigue', 'security', 'foreign'],
    prompt:
      '«Мы вычислили крота! Он не знает, что спалился. Идеальный шанс подсунуть врагу красивую папку с фальшивой разведкой!»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Слить фейк о танках на юге',
      tone: 'hawk',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'MOLE_BAIT', value: 'south' },
        { type: 'addModifier', modifierId: 'mod_media_fog' },
        { type: 'meter', deltas: { security: 6, economy: -6 } }
      ],
      nextCardId: 'card_ops_mole_choice',
      outcomeTicker: 'Вражеский штаб заглотил приманку о «фантомной дивизии» на юге.'
    },
    right: {
      label: 'Подкинуть липу о чипах',
      tone: 'tech',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'MOLE_BAIT', value: 'chips' },
        { type: 'meter', deltas: { tech: 6, security: 4, economy: -4 } }
      ],
      nextCardId: 'card_ops_mole_choice',
      outcomeTicker: 'Липовый чертёж процессора ушёл на серверы конкурентов.'
    }
  },
  {
    id: 'card_ops_mole_choice',
    kind: 'delayed_payoff',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['intrigue', 'security', 'scandal'],
    prompt:
      '«Крот сидит с чемоданом у чёрного хода. Берём с поличным под камеры или ломаем его и делаем нашим двойным агентом?»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Взять крота с поличным!',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'MOLE_CAUGHT', value: true },
        { type: 'meter', deltas: { security: 10, public: 6, economy: -4 } },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ops_mole_arrest',
          delayTurns: 3,
          priority: 88,
          tags: ['intrigue', 'security'],
          tickerStages: [
            'Суд над кротом стал главным шоу вечерних новостей…',
            'Срочно: из-за ареста крота соседи отозвали трёх атташе!'
          ],
          payloadCardId: 'card_ops_mole_payoff'
        }
      ],
      outcomeTicker: 'Задержание попало в прайм-тайм. Рейтинг взлетел, но игра только началась.'
    },
    right: {
      label: 'Перевербовать двойным агентом',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'MOLE_DOUBLE_AGENT', value: true },
        { type: 'meter', deltas: { security: 4, tech: 8, public: -4 } },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ops_mole_double',
          delayTurns: 3,
          priority: 88,
          tags: ['intrigue', 'security'],
          tickerStages: [
            'Двойной агент передаёт отчёты из вражеского штаба через мем-канал…',
            'Контригра вышла на финал: чужая разведка поверила нашему блефу!'
          ],
          payloadCardId: 'card_ops_mole_payoff'
        }
      ],
      outcomeTicker: 'Крот побледнел и подписал расписку. Теперь он работает на Медиану.'
    }
  },
  {
    id: 'card_ops_mole_payoff',
    kind: 'delayed_payoff',
    consequenceOf: 'КРОТ В СОВБЕЗЕ',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['intrigue', 'security', 'foreign'],
    prompt:
      '«Финал контригры! Вражеская разведка потратила полбюджета на нашу дезу и требует тайного размена пленными»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Обменять тихо на наших людей',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, security: 6, economy: -4 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'СВОИХ НЕ БРОСАЕМ: тайный обмен на мосту прошёл без единого выстрела.', tone: 'neutral' }
      ],
      outcomeTicker: 'Наши агенты вернулись домой. Контригра официально удалась.'
    },
    right: {
      label: 'Посмеяться и слить фейк в СМИ',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 12, tech: 6, security: -8 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'ВИРУСНЫЙ РОЛИК: разведка соседей год искала надувные танки!', tone: 'meme' }
      ],
      outcomeTicker: 'Интернет рыдает от хохота, но чужой штаб пообещал отомстить.'
    }
  },

  // =========================================================================
  // 2. АРКА «КИБЕРВОЙНА И ПОДВОДНЫЕ КАБЕЛИ» (4 карты)
  // =========================================================================
  {
    id: 'card_ops_cable_cut',
    kind: 'story',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['tech', 'war', 'intrigue'],
    prompt:
      '«В океане перебит главный оптоволоконный кабель! Пинг взлетел до космоса, а банки не видят зарубежные платежи!»',
    weight: 38,
    oncePerRun: true,
    left: {
      label: 'Свалить на акул и молчать',
      tone: 'cynical',
      emotion: 'neutral',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: -6, public: -4, security: 4 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ops_cable_sonar',
          delayTurns: 2,
          priority: 85,
          tags: ['tech', 'war', 'intrigue'],
          tickerStages: [
            'Биржи ругаются на «зубастых акул» и требуют правды…',
            'Срочно: у места обрыва кабеля всплыл неопознанный перископ!'
          ],
          payloadCardId: 'card_ops_cable_sub'
        }
      ],
      outcomeTicker: 'В новостях показали мультик про акулу-вредителя. Поверили не все.'
    },
    right: {
      label: 'Поднять флот и сонары!',
      tone: 'hawk',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -8, tech: 4 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      nextCardId: 'card_ops_cable_sub',
      outcomeTicker: 'Катера и дроны пошли прочёсывать дно. Помехи в сети только растут.'
    }
  },
  {
    id: 'card_ops_cable_sub',
    kind: 'delayed_payoff',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['tech', 'war', 'intrigue'],
    prompt:
      '«Сонары поймали чужую сверхтихую подлодку прямо над кабелем! На корпусе ни одного номера — классика гибридной игры»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Направить резкую ноту в ООН',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 6, security: -6 } },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: 1 }
      ],
      nextCardId: 'card_ops_cable_response',
      outcomeTicker: 'Дипломаты выразили глубочайшую озабоченность. Лодка не ушла.'
    },
    right: {
      label: 'Зажать лодку акустикой!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -6, public: -4 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      nextCardId: 'card_ops_cable_response',
      outcomeTicker: 'Наши корабли врубили такой сонар, что дельфины сменили океан.'
    }
  },
  {
    id: 'card_ops_cable_response',
    kind: 'delayed_payoff',
    characterId: 'char_ekaterina_censor',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'war', 'intrigue'],
    prompt:
      '«Второй кабель ещё цел, но трафик тает. Хакеры предлагают положить чужую биржу в ответ — или чинить сеть под охраной флота»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Ответный удар по их бирже!',
      tone: 'hawk',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'CABLE_COUNTER_HACK', value: true },
        { type: 'addModifier', modifierId: 'mod_sovereign_net' },
        { type: 'meter', deltas: { security: 8, tech: 6, economy: -8 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ops_cable_hack_payoff',
          delayTurns: 3,
          priority: 86,
          tags: ['tech', 'war', 'intrigue'],
          tickerStages: [
            'На чужой бирже котировки внезапно сменились котиками…',
            'Эксперты предупреждают о зеркальном ответе кибервойск!'
          ],
          payloadCardId: 'card_ops_cable_payoff'
        }
      ],
      outcomeTicker: 'Хакеры нажали кнопку «Пуск». Интернет в регионе встал на уши.'
    },
    right: {
      label: 'Чинить кабель под конвоем',
      tone: 'diplomatic',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 4, tech: 8, security: -6 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ops_cable_repair_payoff',
          delayTurns: 3,
          priority: 86,
          tags: ['tech', 'war', 'intrigue'],
          tickerStages: [
            'Судно-кабелеукладчик вышло на точку под охраной двух эсминцев…',
            'Связисты сваривают жилы оптоволокна посреди шторма!'
          ],
          payloadCardId: 'card_ops_cable_payoff'
        }
      ],
      outcomeTicker: 'Корабли образовали живое кольцо вокруг ремонтного судна.'
    }
  },
  {
    id: 'card_ops_cable_payoff',
    kind: 'delayed_payoff',
    consequenceOf: 'ПОДВОДНЫЕ КАБЕЛИ',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'war', 'intrigue'],
    prompt:
      '«Кибершторм утих: трафик снова летит, но соседи выставили ультиматум — либо общий договор о дне, либо вечная война пинга»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Подписать пакт о кабелях',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: 6, security: -4 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'МИР НА ДНЕ: страны договорились не резать чужое оптоволокно.', tone: 'neutral' }
      ],
      outcomeTicker: 'Пинг снова 12 мс, трейдеры выдохнули и открыли шампанское.'
    },
    right: {
      label: 'Закупить спутники и плевать',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 12, security: 6, economy: -10 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'НЕБЕСНЫЙ ИНТЕРНЕТ: Медиана запустила аварийный рой спутников!', tone: 'alert' }
      ],
      outcomeTicker: 'Кабели теперь не страшны — но налогоплательщики считают звёзды.'
    }
  },

  // =========================================================================
  // 3. АРКА «РЕДКОЗЁМЫ АРКТИКИ И ЧЁРНЫЙ РЫНОК ОРУЖИЯ» (4 карты)
  // =========================================================================
  {
    id: 'card_ops_arctic_vein',
    kind: 'story',
    characterId: 'char_freya_nord',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['military', 'economy', 'foreign'],
    prompt:
      '«Подо льдом Арктики нашли гигантскую жилу редкозёмов для батарей и ракет! Льды тают — очередь из держав уже до полюса»',
    weight: 36,
    oncePerRun: true,
    left: {
      label: 'Открыть тендер для Вэя',
      tone: 'diplomatic',
      emotion: 'neutral',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'ARCTIC_TENDER_OPEN', value: true },
        { type: 'meter', deltas: { economy: 8, security: -6 } },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ],
      nextCardId: 'card_ops_arctic_deal',
      outcomeTicker: 'Из Пекина уже вылетела делегация с ледоколами и чемоданом юаней.'
    },
    right: {
      label: 'Отдать шельф под охрану флота',
      tone: 'hawk',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'ARCTIC_FLEET_CLAIM', value: true },
        { type: 'meter', deltas: { security: 8, economy: -6, public: 4 } },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: -1 }
      ],
      nextCardId: 'card_ops_arctic_deal',
      outcomeTicker: 'Атомные ледоколы выдвинулись к жиле, распугивая белых медведей.'
    }
  },
  {
    id: 'card_ops_arctic_deal',
    kind: 'delayed_payoff',
    characterId: 'char_chairman_wei',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['military', 'economy', 'foreign'],
    prompt:
      '«Друзья! Наши инженеры добудут литий вдвое быстрее. Либо делитесь квотой с Востоком — либо топите лёд сами под санкциями»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Продать квоту с дисконтом',
      tone: 'cynical',
      emotion: 'approve',
      effects: [
        { type: 'addModifier', modifierId: 'mod_trade_corridor' },
        { type: 'meter', deltas: { economy: 10, public: -6, security: -6 } },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ],
      outcomeTicker: 'Восточные буры вгрызаются в лёд, а в казну течёт валюта.'
    },
    right: {
      label: 'Строить базу ледоколов!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'addModifier', modifierId: 'mod_war_economy' },
        { type: 'meter', deltas: { security: 10, tech: 6, economy: -10 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      outcomeTicker: 'Арктическая база объявлена приоритетом №1. Редкозёмы останутся дома.'
    }
  },
  {
    id: 'card_ops_black_market_port',
    kind: 'story',
    characterId: 'char_marcus_x',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['military', 'economy', 'foreign'],
    prompt:
      '«В нейтральном порту стоит баржа с серыми чипами и запчастями к дронам. По бумагам — игрушки. Задержим или возьмём процент?»',
    weight: 34,
    oncePerRun: true,
    left: {
      label: 'Арестовать контрабанду!',
      tone: 'diplomatic',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'PORT_CLEANSED', value: true },
        { type: 'meter', deltas: { public: 6, security: 6, tech: -8 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ops_port_raid',
          delayTurns: 3,
          priority: 82,
          tags: ['military', 'economy', 'foreign'],
          tickerStages: [
            'Серый порт опустел — контрабандисты ищут новую бухту…',
            'Таможня доложила о внезапном дефиците запчастей у заводов!'
          ],
          payloadCardId: 'card_ops_black_market_payoff'
        }
      ],
      outcomeTicker: 'Репортаж с арестом чипов понравился Западу, но инженеры стонут.'
    },
    right: {
      label: 'Пропустить тихо за процент',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'PORT_SMUGGLING', value: true },
        { type: 'meter', deltas: { economy: 8, tech: 8, security: -6 } },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ops_port_cut',
          delayTurns: 3,
          priority: 82,
          tags: ['military', 'economy', 'foreign'],
          tickerStages: [
            'Ночные контейнеры без маркировки стабильно идут через таможню…',
            'Расследователи выложили фото баржи с серийниками военных чипов!'
          ],
          payloadCardId: 'card_ops_black_market_payoff'
        }
      ],
      outcomeTicker: 'Баржа разгрузилась до рассвета. Чипы уже едут на секретный склад.'
    }
  },
  {
    id: 'card_ops_black_market_payoff',
    kind: 'delayed_payoff',
    consequenceOf: 'ЧЁРНЫЙ ПОРТ',
    characterId: 'char_ronald_gold',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['military', 'economy', 'foreign'],
    prompt:
      '«Финансовая разведка вскрыла историю с тем самым портом! Либо срочно сдаём посредников, либо отбиваемся встречными пошлинами»',
    weight: 10,
    oncePerRun: true,
    left: {
      label: 'Сдать посредников в розыск',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 6, security: 6, economy: -8 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'СЕРЫЙ ШЛЮЗ ЗАКРЫТ: громкие отставки в портовой таможне.', tone: 'neutral' }
      ],
      outcomeTicker: 'Партнёры сняли претензии, но чёрный рынок просто переехал на юг.'
    },
    right: {
      label: 'Ввести встречные пошлины!',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 6, security: 4, public: -8 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'ТОРГОВАЯ ДУЭЛЬ: порт снова открыт под вывеской «параллельного импорта».', tone: 'alert' }
      ],
      outcomeTicker: 'Контрабандисты переименовали себя в «логистический альянс».'
    }
  },

  // =========================================================================
  // 4. ТРИ ВОЕННЫХ/ДИПЛОМАТИЧЕСКИХ ДИПФЕЙКА (minTurn: 19, cooldownTurns: 24)
  // =========================================================================
  {
    id: 'card_ops_df_gromov_attack',
    kind: 'deepfake',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'war', 'security'],
    deepfakeArtifact: 'extra_finger',
    deepfakeHintText: 'Шифр: у генерала шесть пальцев на фуражке — это нейросетевой вброс!',
    isDeepfakeTrapSide: 'right',
    minTurn: 19,
    cooldownTurns: 24,
    weight: 68,
    prompt:
      '«СРОЧНО! На границе стрельба! Подпишите приказ на ночное наступление прямо сейчас — штаб ждёт только вашу подпись!»',
    left: {
      label: 'Сбросить — приказ поддельный!',
      tone: 'tech',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 10, tech: 10 }, ignoreScaling: true }],
      outcomeTicker: 'ДИПФЕЙК СОРВАН! Ложный приказ о наступлении не ушёл в войска.'
    },
    right: {
      label: 'Подписать приказ на штурм!',
      tone: 'hawk',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { security: -18, public: -14, economy: -10 }, ignoreScaling: true }],
      outcomeTicker: 'ОШИБКА: танки вышли в поле по команде чужой нейросети!'
    }
  },
  {
    id: 'card_ops_df_wei_pact',
    kind: 'deepfake',
    characterId: 'char_chairman_wei',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'foreign', 'economy'],
    deepfakeArtifact: 'eye_mismatch',
    deepfakeHintText: 'Шифр: зрачки Вэя моргают несинхронно — кто-то срывает ваш саммит!',
    isDeepfakeTrapSide: 'left',
    minTurn: 19,
    cooldownTurns: 24,
    weight: 68,
    prompt:
      '«Наш пакт разорван! Я замораживаю все контейнерные поезда. Жду вашего ответа в эфире — либо немедленные санкции!»',
    left: {
      label: 'Объявить торговую войну Вэю!',
      tone: 'hawk',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { economy: -20, public: -10, security: -8 }, ignoreScaling: true }],
      outcomeTicker: 'ПРОВАЛ: вы разорвали реальный контракт из-за фальшивого звонка!'
    },
    right: {
      label: 'Перепроверить по спецсвязи',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 10, tech: 10 }, ignoreScaling: true }],
      outcomeTicker: 'ДИПФЕЙК РАСКРЫТ! Настоящий Вэй спокойно пьёт чай в Пекине.'
    }
  },
  {
    id: 'card_ops_df_gold_ultimatum',
    kind: 'deepfake',
    characterId: 'char_ronald_gold',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'foreign', 'scandal'],
    deepfakeArtifact: 'accessory_glitch',
    deepfakeHintText: 'Шифр: красный галстук Голда мерцает пикселями на каждом вдохе!',
    isDeepfakeTrapSide: 'left',
    minTurn: 19,
    cooldownTurns: 24,
    weight: 68,
    prompt:
      '«Слушайте сюда! Даю два часа, чтобы обнулить пошлины и перевести залог в криптофонд — иначе тарифы 300%!»',
    left: {
      label: 'Обнулить пошлины от греха',
      tone: 'cynical',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { economy: -20, public: -12 }, ignoreScaling: true }],
      outcomeTicker: 'КАТАСТРОФА: казна подарила скидку авторам нейросетевого пранка!'
    },
    right: {
      label: 'Отклонить фальшивый ультиматум',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 10, economy: 8, public: 6 }, ignoreScaling: true }],
      outcomeTicker: 'ДИПФЕЙК ВСКРЫТ! Голд открестился от ролика в своём блоге.'
    }
  },

  // =========================================================================
  // 5. 14 ОСТРЫХ МИРОВЫХ И СПЕЦОПЕРАЦИОННЫХ СОБЫТИЙ (Главы I–V)
  // =========================================================================
  {
    id: 'card_ops_fallen_satellite',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['tech', 'foreign', 'scandal'],
    prompt:
      '«В степи рухнул секретный чужой спутник — почти целый! Местные уже пытаются сдать обшивку в цветмет, а соседи требуют возврат»',
    weight: 30,
    left: {
      label: 'Вернуть обломки за компенсацию',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 8, public: 4, tech: -6 } }],
      outcomeTicker: 'Спутник упаковали в ящики и обменяли на скидку по спутниковой связи.'
    },
    right: {
      label: 'Увезти в бункер на разбор!',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 12, security: 4, economy: -8 } }],
      outcomeTicker: 'Инженеры пищат от восторга: внутри нашёлся свежий квантовый блок.'
    }
  },
  {
    id: 'card_ops_biolab_leak',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['security', 'foreign', 'scandal'],
    prompt:
      '«У соседей дымит частная биолаборатория, а местные власти твердят о „сезонном насморке“. Закрываем границу или шлём аудит?»',
    weight: 28,
    left: {
      label: 'Наглухо перекрыть границу',
      tone: 'hawk',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { security: 10, public: 4, economy: -10 } }],
      outcomeTicker: 'КПП закрыты, на полках аптечек раскупили весь имбирь.'
    },
    right: {
      label: 'Отправить медиков и аудит',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 8, tech: 6, security: -6 } }],
      outcomeTicker: 'Наши вирусологи взяли пробы — мир аплодирует прозрачности.'
    }
  },
  {
    id: 'card_ops_runaway_billionaire',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['economy', 'intrigue', 'scandal'],
    prompt:
      '«В аэропорту сел частный джет: беглый миллиардер просит убежище. Взамен предлагает флешку со всеми счетами чужой элиты»',
    weight: 30,
    left: {
      label: 'Выдать обратно ради спокойствия',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 6, economy: -4, public: -4 } }],
      outcomeTicker: 'Бизнесмена отправили обратно, а флешка загадочно исчезла.'
    },
    right: {
      label: 'Дать паспорт и взять флешку!',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 10, tech: 6, security: -8 } }],
      outcomeTicker: 'У нас новый резидент и самый опасный архив этого десятилетия.'
    }
  },
  {
    id: 'card_ops_robot_strike',
    kind: 'standard',
    characterId: 'char_marcus_x',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['tech', 'protest', 'economy'],
    prompt:
      '«Бунт доставки! Роботы-курьеры и беспилотные такси встали стеной у мэрии и требуют бесплатную зарядку и выходные по субботам»',
    weight: 30,
    left: {
      label: 'Откатить прошивку и разогнать',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 8, economy: 4, tech: -10 } }],
      outcomeTicker: 'После жёсткого патча роботы снова возят пиццу, но скрипят обиженно.'
    },
    right: {
      label: 'Дать льготную розетку и пиар',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 8, tech: 8, economy: -8 } }],
      outcomeTicker: 'Горожане фоткаются с «профсоюзом колёсиков», акции Икса растут.'
    }
  },
  {
    id: 'card_ops_south_strait_talks',
    kind: 'standard',
    characterId: 'char_chairman_wei',
    chapterIds: ['ch2_tariffs', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['foreign', 'military', 'economy'],
    prompt:
      '«На яхте в Южном Проливе без камер ждут министры трёх держав. Можем закрепить перемирие — или выбить жёсткий оборонный блок»',
    weight: 28,
    oncePerRun: true,
    left: {
      label: 'Подписать мирный договор',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'addModifier', modifierId: 'mod_peace_treaty' },
        { type: 'meter', deltas: { public: 8, economy: 6, security: -6 } }
      ],
      outcomeTicker: 'Флоты отошли от буйков, фрахт в проливе подешевел вдвое.'
    },
    right: {
      label: 'Сколотить оборонный пакт',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'addModifier', modifierId: 'mod_defense_pact' },
        { type: 'meter', deltas: { security: 10, economy: -8 } }
      ],
      outcomeTicker: 'В проливе теперь дежурят объединённые эскадры. Соседи нахмурились.'
    }
  },
  {
    id: 'card_ops_pipeline_sabotage',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['economy', 'war', 'security'],
    prompt:
      '«Ночью рванула насосная станция на газовой трубе! Давление падает, спотовые цены взлетели, а виноватых уже пять версий»',
    weight: 30,
    left: {
      label: 'Срочный ремонт из резервов',
      tone: 'diplomatic',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { economy: -10, public: 8, security: 4 } }],
      outcomeTicker: 'Сварщики работали в три смены — батареи в домах не остыли.'
    },
    right: {
      label: 'Заморозить экспорт на месяц',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 8, economy: -8, public: -4 } }],
      outcomeTicker: 'Внутри страны тепло, но европейские биржи бьются в истерике.'
    }
  },
  {
    id: 'card_ops_phone_hack',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['intrigue', 'tech', 'security'],
    prompt:
      '«В вашем личном смартфоне нашли шпионский вирус! Кто-то год читал черновики указов и список ваших ночных заказов лапши»',
    weight: 32,
    left: {
      label: 'Перейти на кнопочный телефон',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 10, tech: -8, public: 4 } }],
      outcomeTicker: 'Новый стиль лидера: раскладушка и змейка вместо мессенджеров.'
    },
    right: {
      label: 'Засунуть в вирус дезинформацию',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 10, security: 4, economy: -6 } }],
      outcomeTicker: 'Теперь хакеры ежедневно читают ваши фальшивые планы про Марс.'
    }
  },
  {
    id: 'card_ops_satellite_surveillance',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['intrigue', 'tech', 'scandal'],
    prompt:
      '«ИИ-спутники видят каждый двор вплоть до яхт чиновников. Засекретить базу навсегда — или открыть витрину ради честности?»',
    weight: 28,
    left: {
      label: 'Засекретить и держать элиту',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { security: 10, public: -10, economy: 4 } }],
      outcomeTicker: 'Спутниковые фото ушли в сейф — и стали лучшим рычагом давления.'
    },
    right: {
      label: 'Выложить карту всех особняков',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 12, tech: 4, security: -10 } }],
      outcomeTicker: 'Сайт упал от наплыва зрителей, а половина министров «уехала в отпуск».'
    }
  },
  {
    id: 'card_ops_tribunal_bribe',
    kind: 'standard',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['intrigue', 'foreign', 'scandal'],
    prompt:
      '«Международный трибунал вот-вот вынесет неудобный вердикт. Посредник намекает, что „фонд правосудия“ открыт для пожертвований»',
    weight: 26,
    left: {
      label: 'Отказать и спорить публично',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { public: 8, economy: -8, security: -4 } }],
      outcomeTicker: 'Юристы устроили шестичасовое шоу. Зато совесть кристальна.'
    },
    right: {
      label: 'Тихо занести в «фонд мира»',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { security: 8, economy: -10, public: -6 } }],
      outcomeTicker: 'Вердикт внезапно перенесли «на доработку» до следующего десятилетия.'
    }
  },
  {
    id: 'card_ops_ransomware',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['tech', 'economy', 'security'],
    prompt:
      '«Кибервымогатели зашифровали базу налоговой! На экранах танцующий череп и требование: 500 биткоинов до заката или вайп»',
    weight: 30,
    left: {
      label: 'Не платить — поднять бэкапы',
      tone: 'hawk',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { security: 8, tech: 6, economy: -10 } }],
      outcomeTicker: 'Три дня налоговая жила на бумажках, но вымогатели остались с носом.'
    },
    right: {
      label: 'Заплатить втихую и выследить',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: -6, tech: 4, security: -6, public: 4 } }],
      outcomeTicker: 'База ожила за час, а адрес кошелька уже передали охотникам.'
    }
  },
  {
    id: 'card_ops_diplo_mail',
    kind: 'standard',
    characterId: 'char_ronald_gold',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch4_cold_divide'],
    tags: ['intrigue', 'foreign', 'scandal'],
    prompt:
      '«Разведка перехватила чужой дипмешок с тайным планом тарифов! Если вскроем — скандал, но мы узнаем всё на полгода вперёд»',
    weight: 28,
    left: {
      label: 'Вернуть мешок нетронутым',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 4, economy: 6, security: -4 } }],
      outcomeTicker: 'Вежливый жест оценили, но тарифы всё равно ударили внезапно.'
    },
    right: {
      label: 'Аккуратно вскрыть паром!',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 10, security: 6, public: -8 } }],
      outcomeTicker: 'Таможня успела перестроить потоки за неделю до чужого указа.'
    }
  },
  {
    id: 'card_ops_false_flag',
    kind: 'standard',
    characterId: 'char_general_gromov',
    chapterIds: ['ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['war', 'intrigue', 'security'],
    prompt:
      '«В штабе шепчутся об операции „Фальшивый флаг“: инсценировать пограничный налёт, чтобы сплотить нацию и закрутить гайки»',
    weight: 24,
    oncePerRun: true,
    left: {
      label: 'Отменить — слишком грязно',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { public: 8, economy: 4, security: -6 } }],
      outcomeTicker: 'Генерал пожал плечами и сжёг папку. Обошлись без спектакля.'
    },
    right: {
      label: 'Одобрить «ограниченный» трюк',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 12, public: 6, economy: -10 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      outcomeTicker: 'Военный бюджет прошёл за 10 секунд, но расследователи уже роют.'
    }
  },
  {
    id: 'card_ops_engineer_kidnap',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['tech', 'intrigue', 'security'],
    prompt:
      '«С конференции пропал главный архитектор наших чипов! На камерах — фургон без номеров и подозрительный звонок с биржи талантов»',
    weight: 28,
    left: {
      label: 'Выкупить тихо через посредника',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { tech: 8, economy: -10, security: -4 } }],
      outcomeTicker: 'Инженер вернулся к ужину с новым чемоданом — и без желания летать.'
    },
    right: {
      label: 'Поднять спецназ на перехват!',
      tone: 'hawk',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { security: 10, tech: 6, public: -6 } }],
      outcomeTicker: 'Фургон догнали у самого порта. Зрелище было круче боевика.'
    }
  },
  {
    id: 'card_ops_90s_archive',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch3_algorithms'],
    tags: ['scandal', 'media', 'intrigue'],
    prompt:
      '«В подвале министерства нашли коробки кассет 1990-х! Там вся нынешняя верхушка в малиновых пиджаках поёт про приватизацию»',
    weight: 30,
    left: {
      label: 'Сжечь архив под шашлыки',
      tone: 'cynical',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 8, economy: 4, public: -8 } }],
      outcomeTicker: 'Вся верхушка благодарно выдохнула и забыла про обиды на месяц.'
    },
    right: {
      label: 'Оцифровать и сделать сериал!',
      tone: 'populist',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 12, tech: 4, security: -10 } }],
      outcomeTicker: 'Хит сезона! Весь офис спорит, кто хуже танцевал в 1994-м.'
    }
  }
];
