import type { Card } from '../../../engine/types';

export const MEDIANA_CAMPAIGN_CARDS: Card[] = [
  {
    id: 'card_nat_mediana_01',
    kind: 'story',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['*'],
    tags: ['mediana', 'media', 'direct_line'],
    prompt:
      'Пятый час «Прямой линии» в Медиане. В эфир пробились два вопроса: про цену на яйца и про тайный договор с пришельцами с орбиты.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 2,
    oncePerRun: true,
    left: {
      label: 'Ответить про цены на яйца',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 7, economy: -6, tech: -1 } },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: 1 },
        {
          type: 'newsTicker',
          headline: 'В Медиане пообещали победить куриный дефицит силой слова',
          tone: 'neutral'
        }
      ]
    },
    right: {
      label: 'Пошутить про рептилоидов',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: -5, tech: 6, economy: -1 } },
        {
          type: 'newsTicker',
          headline: 'Мем с «Прямой линии» вытеснил ценники из всех новостей страны',
          tone: 'meme'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_02',
    kind: 'standard',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['mediana', 'city', 'satire'],
    prompt:
      'Мэр Медианы кладёт плитку в гололёд и клянётся, что это «зимний тест-драйв баланса». Граждане уже добираются до метро в шпагате.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 3,
    oncePerRun: true,
    left: {
      label: 'Показательно снять мэра',
      tone: 'populist',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 7, economy: -4, security: -3 } },
        {
          type: 'newsTicker',
          headline: 'Плитку на проспекте временно объявили переходящим трофеем',
          tone: 'alert'
        }
      ]
    },
    right: {
      label: 'Открыть сезон кёрлинга',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: -5, economy: 6, tech: 1 } },
        { type: 'loyalty', characterId: 'char_alisa', delta: 1 },
        {
          type: 'newsTicker',
          headline: 'Столица Медиана вошла в топ курортов экстремального скольжения',
          tone: 'meme'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_03',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['*'],
    tags: ['mediana', 'design', 'budget'],
    prompt:
      'Артём Синий принёс новый герб Медианы за полмиллиарда. На листе синий квадрат с точкой. «Точка — это баланс», — гордо поясняет он.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 5,
    oncePerRun: true,
    left: {
      label: 'Утвердить синий квадрат',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 7, public: -6, economy: -1 } },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: 1 },
        {
          type: 'newsTicker',
          headline: 'Герб Медианы теперь умещается в один пиксель и полбюджета',
          tone: 'meme'
        }
      ]
    },
    right: {
      label: 'Оставить прежний герб',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 5, security: 3, economy: -3, tech: -4 } },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: -1 },
        {
          type: 'newsTicker',
          headline: 'Главный дизайнер обиделся и перекрасил сайт мэрии в серый',
          tone: 'neutral'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_04',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['mediana', 'economy', 'cb'],
    prompt:
      'Перед брифингом Эльвира Ключ открыла футляр с брошами: ястреб, якорь и золотая улитка. Биржа Медианы замерла и не дышит.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 6,
    oncePerRun: true,
    left: {
      label: 'Выбрать брошь-ястреба',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: -6, security: 2, tech: -2 } },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 1 },
        {
          type: 'newsTicker',
          headline: 'Ювелирный сигнал ЦБ остудил инфляцию и пыл ипотечников',
          tone: 'alert'
        }
      ]
    },
    right: {
      label: 'Надеть золотую улитку',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 6, economy: -6, tech: 2 } },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: -1 },
        {
          type: 'newsTicker',
          headline: 'Курс валюты Медианы перешёл на мягкое скольжение к вечеру',
          tone: 'neutral'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_05',
    kind: 'story',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    tags: ['mediana', 'media', 'stream'],
    prompt:
      'Михаил Лям просит пустить стрим прямо из зала кабмина. Обещает донат, если министр транспорта сделает сальто с трибуны.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 8,
    oncePerRun: true,
    left: {
      label: 'Пустить за 10% в казну',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: 4, security: -9, tech: -1 } },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: 2 },
        {
          type: 'newsTicker',
          headline: 'Сальто министра собрало миллион лайков и три жалобы в Совбез',
          tone: 'meme'
        }
      ]
    },
    right: {
      label: 'Вывести блогера под конвоем',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -3, public: -4 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: -1 },
        {
          type: 'newsTicker',
          headline: 'Трибуну кабмина опечатали от несогласованной акробатики',
          tone: 'neutral'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_06',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['*'],
    tags: ['mediana', 'censor', 'runet'],
    prompt:
      'Лига Чистого Рунета просит запретить иронию по будням до 18:00. По словам Цензор, сарказм подрывает строгий контур Медианы.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 9,
    oncePerRun: true,
    left: {
      label: 'Ввести реестр улыбок',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 8, public: -7, tech: -3 } },
        { type: 'addModifier', modifierId: 'mod_media_fog', durationOverride: 3 },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: 2 },
        {
          type: 'newsTicker',
          headline: 'В сети запущена горячая линия по проверке шуток на серьёзность',
          tone: 'alert'
        }
      ]
    },
    right: {
      label: 'Оставить мемы свободными',
      tone: 'tech',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 4, security: -8 } },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: -1 },
        {
          type: 'newsTicker',
          headline: 'Комментаторы Медианы отпраздновали победу новой волной картинок',
          tone: 'meme'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_07',
    kind: 'standard',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['mediana', 'security', 'network'],
    prompt:
      'Громов докладывает: суверенный рубильник Медианы готов к тесту, но прямо на кнопке «ПУСК» уснул служебный кот. Будить страшно.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 11,
    oncePerRun: true,
    left: {
      label: 'Сместить кота и нажать',
      tone: 'hawk',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 7, tech: -6, public: -2 } },
        { type: 'addModifier', modifierId: 'mod_sovereign_net', durationOverride: 4 },
        {
          type: 'newsTicker',
          headline: 'Во время учений Медиана на час перешла на телеграммы и тосты',
          tone: 'alert'
        }
      ]
    },
    right: {
      label: 'Не трогать хвостатый пост',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 5, tech: 4, security: -7 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -1 },
        {
          type: 'newsTicker',
          headline: 'Служебный кот спас интернет Медианы, не открывая глаз',
          tone: 'meme'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_08',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['mediana', 'street', 'traffic'],
    prompt:
      'Виталик уверяет: пробки в центре Медианы исчезнут за день, если отменить левые повороты всем, кроме президентского кортежа.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 12,
    oncePerRun: true,
    left: {
      label: 'Только кортежу — налево',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -7, economy: 2 } },
        {
          type: 'newsTicker',
          headline: 'Навигаторы Медианы начали прокладывать маршрут строго через восток',
          tone: 'meme'
        }
      ]
    },
    right: {
      label: 'Встать в пробку со всеми',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, security: -6, tech: -1 } },
        { type: 'loyalty', characterId: 'char_vitalik', delta: 2 },
        {
          type: 'newsTicker',
          headline: 'Селфи кортежа в заторе стало главным народным рейтингом недели',
          tone: 'neutral'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_09',
    kind: 'story',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    tags: ['mediana', 'tech', 'privacy'],
    prompt:
      'Павел Шифр записал обращение из ледяной купели: переведёт госуслуги Медианы на сквозной шифр, но требует ноль логов и ноль галстуков.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 14,
    oncePerRun: true,
    left: {
      label: 'Принять условия Шифра',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 9, security: -8, economy: 1 } },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 2 },
        {
          type: 'newsTicker',
          headline: 'В кабинете министров разрешили входить в худи и без отпечатков',
          tone: 'neutral'
        }
      ]
    },
    right: {
      label: 'Попросить копию ключей',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 7, tech: -7, economy: -1 } },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: -2 },
        {
          type: 'newsTicker',
          headline: 'Шифр в ответ прислал ведомству фото айсберга и тёплый совет',
          tone: 'meme'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_10',
    kind: 'standard',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    tags: ['mediana', 'foreign', 'trade'],
    prompt:
      'Вэй дарит Медиане бесплатный скоростной вокзал. В сноске четвёртым шрифтом сказано: вывески будут сиять только нефритовым светом.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 16,
    oncePerRun: true,
    left: {
      label: 'Подписать торговый коридор',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 3, security: -8, public: -2 } },
        { type: 'addModifier', modifierId: 'mod_trade_corridor', durationOverride: 4 },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 2 },
        {
          type: 'newsTicker',
          headline: 'Поезда в Медиану ускорились, а указатели сменили оттенок',
          tone: 'neutral'
        }
      ]
    },
    right: {
      label: 'Переписать мелкий шрифт',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 5, public: 3, economy: -5, tech: -2 } },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: -1 },
        {
          type: 'newsTicker',
          headline: 'Канцелярия Медианы закупила лупы для чтения восточных контрактов',
          tone: 'meme'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_11',
    kind: 'standard',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    tags: ['mediana', 'foreign', 'tariffs'],
    prompt:
      'Рональд Голд обиделся, что Медиана не репостнула его саммит, и ввёл 40% пошлину на наши матрёшки, самовары и биржевые мемы.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 18,
    oncePerRun: true,
    left: {
      label: 'Ввести пошлину на шоу Голда',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 6, security: 3, economy: -7 } },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: -1 },
        {
          type: 'newsTicker',
          headline: 'Матрёшки Медианы объявлены стратегическим активом недели',
          tone: 'alert'
        }
      ]
    },
    right: {
      label: 'Подарить золотой самовар',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 6, security: -5, public: -2 } },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 2 },
        {
          type: 'newsTicker',
          headline: 'Голд назвал сделку по самовару «крупнейшей победой в истории чая»',
          tone: 'meme'
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_12',
    kind: 'story',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['mediana', 'tech', 'ai'],
    prompt:
      'Сэмми Оракул предлагает заменить полкабмина на нейросеть. Она не просит дач и премий — только три мегаватта на вежливые комплименты.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 20,
    oncePerRun: true,
    left: {
      label: 'Запустить ИИ-министерства',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 8, economy: 4, public: -6, security: -5 } },
        { type: 'addModifier', modifierId: 'mod_ai_ministries', durationOverride: 4 },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: 2 },
        {
          type: 'newsTicker',
          headline: 'Первый указ ИИ Медианы похвалил сервер и сократил отчётность',
          tone: 'neutral'
        }
      ]
    },
    right: {
      label: 'Оставить живых чиновников',
      tone: 'populist',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 4, security: 3, economy: -4, tech: -3 } },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: -1 },
        {
          type: 'newsTicker',
          headline: 'Клерки канцелярии выдохнули и спрятали кабель подальше',
          tone: 'meme'
        }
      ]
    }
  },
  // === ФИРМЕННАЯ АРКА «БЕЛЫЙ СТОЛ И ДВОРЦОВЫЙ ПЕРЕДЕЛ» (4 КАРТЫ) ===
  {
    id: 'card_nat_mediana_13',
    kind: 'story',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['*'],
    tags: ['mediana', 'white_table', 'arc_start'],
    prompt:
      'Управделами тревожится: советники шепчутся слишком близко. Предлагают выточить 12-метровый белый стол, чтобы элита сидела по углам зала.',
    conditions: [{ type: 'nation', nationId: 'nation_mediana' }],
    weight: 80,
    minTurn: 4,
    oncePerRun: true,
    left: {
      label: 'Заказать 12-метровый стол',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -5, economy: -2 } },
        { type: 'setFlag', flag: 'mediana_table_size', value: 'xl' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mediana_white_table_2',
          delayTurns: 3,
          priority: 2,
          tags: ['mediana', 'white_table'],
          payloadCardId: 'card_nat_mediana_14',
          tickerStages: [
            'Во дворец Медианы завезли мраморный лак и рулетку на двадцать метров',
            'Мастера пилят главный стол республики, проход в буфет временно перекрыт'
          ]
        }
      ]
    },
    right: {
      label: 'Оставить круглый столик',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 5, economy: 2, security: -6 } },
        { type: 'setFlag', flag: 'mediana_table_size', value: 'round' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mediana_white_table_2',
          delayTurns: 3,
          priority: 2,
          tags: ['mediana', 'white_table'],
          payloadCardId: 'card_nat_mediana_14',
          tickerStages: [
            'Круглый столик во дворце породил слухи о тайной реформе этикета',
            'Советники спорят, кто имеет право первым дотянуться до графика бюджета'
          ]
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_14',
    kind: 'delayed_payoff',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['mediana', 'white_table', 'arc_mid'],
    consequenceOf: 'БЕЛЫЙ СТОЛ',
    prompt:
      'Из-за новой рассадки министры не расслышали указ и разом запустили аудит и банкет. В коридоре уже пахнет дворцовым переделом.',
    weight: 0,
    oncePerRun: true,
    left: {
      label: 'Вскрыть папку силовиков',
      tone: 'cynical',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 5, economy: -4, public: -1 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mediana_white_table_3',
          delayTurns: 3,
          priority: 2,
          tags: ['mediana', 'white_table'],
          payloadCardId: 'card_nat_mediana_15',
          tickerStages: [
            'В приёмной Медианы внезапно закончились бланки «на доверие»',
            'Охрана меряет шагами дистанцию от двери до кресел министров'
          ]
        }
      ]
    },
    right: {
      label: 'Пустить слух через ботов',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 5, tech: 2, security: -6 } },
        { type: 'addModifier', modifierId: 'mod_bot_farm', durationOverride: 3 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mediana_white_table_3',
          delayTurns: 3,
          priority: 2,
          tags: ['mediana', 'white_table'],
          payloadCardId: 'card_nat_mediana_15',
          tickerStages: [
            'Анонимные каналы спорят, кто кого подвинет на следующем брифинге',
            'Рейтинг кресел у белого стола впервые обогнал курс акций'
          ]
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_15',
    kind: 'delayed_payoff',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['mediana', 'white_table', 'arc_climax'],
    consequenceOf: 'БЕЛЫЙ СТОЛ',
    prompt:
      'Громов и Ключ делят стулья ближе к центру. Белый стол стал линейкой влияния: кто сидит дальше трёх метров, теряет пропуск в лифт.',
    weight: 0,
    oncePerRun: true,
    left: {
      label: 'Приблизить силовиков',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 7, economy: -6, tech: -1 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 2 },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: -2 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mediana_white_table_4',
          delayTurns: 3,
          priority: 3,
          tags: ['mediana', 'white_table'],
          payloadCardId: 'card_nat_mediana_16',
          tickerStages: [
            'Финансисты перенесли совещания в переговорную без длинных столов',
            'Во дворце готовят финальный брифинг по итогам рассадки'
          ]
        }
      ]
    },
    right: {
      label: 'Посадить рядом казну',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 7, security: -6, public: -1 } },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 2 },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -2 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mediana_white_table_4',
          delayTurns: 3,
          priority: 3,
          tags: ['mediana', 'white_table'],
          payloadCardId: 'card_nat_mediana_16',
          tickerStages: [
            'Силовики демонстративно принесли собственные раскладные стулья',
            'Решающий раунд дворцового передела назначен на ближайшее утро'
          ]
        }
      ]
    }
  },
  {
    id: 'card_nat_mediana_16',
    kind: 'delayed_payoff',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['*'],
    tags: ['mediana', 'white_table', 'arc_end'],
    consequenceOf: 'БЕЛЫЙ СТОЛ',
    prompt:
      'Передел окончен. К столу выкатили микрофоны, и Державин улыбается: «Дистанция идеальна». Как закрыть историю белого стола?',
    weight: 0,
    oncePerRun: true,
    left: {
      label: 'Пустить стол на шоу и кэш',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 7, economy: 5, security: -9, tech: -1 } },
        { type: 'addModifier', modifierId: 'mod_offshore_cushion', durationOverride: 4 },
        {
          type: 'newsTicker',
          headline: 'Легендарный стол Медианы продали на аукционе под музей компромиссов',
          tone: 'meme'
        }
      ]
    },
    right: {
      label: 'Отлить вертикаль в гранит',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 9, economy: 1, tech: -3, public: -5 } },
        { type: 'addModifier', modifierId: 'mod_insider_brief', durationOverride: 4 },
        {
          type: 'newsTicker',
          headline: 'Кабмин Медианы утвердил новую дистанцию и полную тишину в коридоре',
          tone: 'alert'
        }
      ]
    }
  }
];
