import type { Card } from '../../../engine/types';

/**
 * Эксклюзивная кампания для державы «Западный Блок» (nation_west_bloc).
 * 16 сатирических карт:
 * - 12 независимых карточек (card_nat_west_01 .. card_nat_west_12)
 * - 4-карточная фирменная арка «Большой Аукцион и Шоу-Выборы» (card_nat_west_13 .. card_nat_west_16)
 */
export const WEST_CAMPAIGN_CARDS: Card[] = [
  // === 12 НЕЗАВИСИМЫХ КАРТ КАМПАНИИ ЗАПАДНОГО БЛОКА ===
  {
    id: 'card_nat_west_01',
    kind: 'story',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['economy', 'trade', 'foreign'],
    prompt:
      '«Потрясающая идея: тариф 145% на чужие тостеры, сыр и кофе. Все заплачут от счастья — или от цен на завтрак!»',
    left: {
      label: 'Оставить свободный импорт',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -4, security: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_trade_corridor' }
      ],
      outcomeTicker: 'Кофе в Голд-Харборе подешевел, но лобби заводов ворчит.'
    },
    right: {
      label: 'Влупить 145% на всё!',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, security: 4, public: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: -1 }
      ],
      outcomeTicker: 'Биржа чихнула, а в магазинах открыли кредит на тостер.'
    }
  },
  {
    id: 'card_nat_west_02',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['media', 'scandal'],
    prompt:
      '«Продюсеры кабельного „Шоу-24“ умоляют о драке в прямом эфире. Иначе рейтинги рухнут ниже прогноза погоды!»',
    left: {
      label: 'Скучный брифинг с графиками',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { tech: 6, economy: 4, public: -6 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_insider_brief' }
      ],
      outcomeTicker: 'Зрители уснули на слайде №3, зато аналитики довольны.'
    },
    right: {
      label: 'Дебаты с гонгом и мемами!',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: 4, security: -6 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_media_fog' },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: 1 }
      ],
      outcomeTicker: 'Клип со стулом и галстуком собрал 40 млн просмотров!'
    }
  },
  {
    id: 'card_nat_west_03',
    kind: 'story',
    characterId: 'char_marcus_x',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['tech', 'economy', 'media'],
    prompt:
      '«Грандиозный план: запустим на Луну золотую статую в виде буквы X. Нужно всего 40 миллиардов субсидий!»',
    left: {
      label: 'Обложить ракеты спецналогом',
      tone: 'cynical',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: 4, tech: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: -1 }
      ],
      outcomeTicker: 'Маркус обиделся и пригрозил перенести космодром на плот.'
    },
    right: {
      label: 'Спонсировать «Лунный Икс»',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 12, public: 4, economy: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 }
      ],
      outcomeTicker: 'Ракета улетела под техно-ремикс, но пенсии подождут.'
    }
  },
  {
    id: 'card_nat_west_04',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['economy', 'media'],
    prompt:
      '«На Уолл-стрит безумие: школьники с форума разогнали акции сети чебуречных на 900%. Хедж-фонды в истерике!»',
    left: {
      label: 'Остановить торги мем-акций',
      tone: 'diplomatic',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { economy: 6, security: 4, public: -8 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_offshore_cushion' }
      ],
      outcomeTicker: 'Фонды выдохнули, но форумы обрушили рейтинг приложения.'
    },
    right: {
      label: 'Купить чебуречную в госфонд',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 10, tech: 4, economy: -10 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'ТРЕНД: Госчебурек торгуется дороже авиапрома!', tone: 'meme' }
      ],
      outcomeTicker: 'Трейдеры в костюмах выстроились в очередь за акциями с соусом.'
    }
  },
  {
    id: 'card_nat_west_05',
    kind: 'standard',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['economy', 'scandal', 'diplomacy'],
    prompt:
      '«В холле Сената лоббисты фармы и нефти торгуются за одну запятую в законе о ценах. Кто даст больше?»',
    left: {
      label: 'Выставить лоббистов за дверь',
      tone: 'populist',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 9, security: 4, economy: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 1 }
      ],
      outcomeTicker: 'Тариф на честность вырос, спонсорские чеки резко похудели.'
    },
    right: {
      label: 'Продать запятую с молотка',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 11, tech: 3, public: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 }
      ],
      outcomeTicker: 'Одна запятая принесла бюджету ярд и два громких иска.'
    }
  },
  {
    id: 'card_nat_west_06',
    kind: 'standard',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['media', 'foreign', 'scandal'],
    prompt:
      '«Три ночи, а у вас набран пост про покупку чужого ледника под гольф-клуб. Нажать „Опубликовать“ или спим?»',
    left: {
      label: 'Удалить черновик и уснуть',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -4, tech: 2 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_alisa', delta: 1 }
      ],
      outcomeTicker: 'Алиса выдохнула и впервые за месяц поспала четыре часа.'
    },
    right: {
      label: 'Запостить с гифкой орла!',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: 4, security: -8 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'НОЧНОЙ ПОСТ: Послы судорожно гуглят цены на лёд.', tone: 'alert' }
      ],
      outcomeTicker: 'Утром весь МИД обсуждал гандикап на полярном круге.'
    }
  },
  {
    id: 'card_nat_west_07',
    kind: 'standard',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['foreign', 'trade', 'tech'],
    prompt:
      '«Председатель Вэй шлёт тихий оффер: редкие чипы без задержек в обмен на зелёный свет его электрокарам»',
    left: {
      label: 'Стоять на жёсткой пошлине',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, public: 4, tech: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: -1 }
      ],
      outcomeTicker: 'Чипы задержались в порту, зато свой автопром аплодирует.'
    },
    right: {
      label: 'Подписать закрытый своп',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 10, economy: 6, security: -9 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ],
      outcomeTicker: 'Склады завалены чипами, а в салонах появились китайские седаны.'
    }
  },
  {
    id: 'card_nat_west_08',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['eco', 'protest', 'economy'],
    prompt:
      '«Фрейя разбила палатки прямо у фонтана Уолл-стрит: требует закрыть буровые на шельфе и перейти на ветер!»',
    left: {
      label: 'Ввести зелёный сбор с нефти',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -8, tech: 4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_green_tax' },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 1 }
      ],
      outcomeTicker: 'Активисты свернули плакаты, а нефтяники грозят судом.'
    },
    right: {
      label: '«Бурим, крошка, бурим!»',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, security: 4, public: -9 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: -1 }
      ],
      outcomeTicker: 'Бензин подешевел на цент, но мемы про дым захватили ленту.'
    }
  },
  {
    id: 'card_nat_west_09',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['tech', 'ai', 'economy'],
    prompt:
      '«Наш ИИ уже пишет законы быстрее сенаторов и не просит обеденный перерыв. Дадите кресло в Конгрессе?»',
    left: {
      label: 'Оставить живых чиновников',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 7, security: 4, tech: -7 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: -1 }
      ],
      outcomeTicker: 'Сенаторы выдохнули и ушли на трёхнедельный перерыв.'
    },
    right: {
      label: 'Запустить ИИ-министерства',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 10, economy: 6, public: -9 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_ai_ministries' },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: 1 }
      ],
      outcomeTicker: 'Бюджет сверстали за 0.4 секунды — без единого тоста.'
    }
  },
  {
    id: 'card_nat_west_10',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['tech', 'security', 'media'],
    prompt:
      '«Сенат требует тайную лазейку во все чаты перед выборами. Скажете „нет“ — вас назовут врагом порядка!»',
    left: {
      label: 'Отстоять сквозное шифрование',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 9, public: 6, security: -9 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 }
      ],
      outcomeTicker: 'Пользователи аплодируют, а кураторы в чёрных очках хмурятся.'
    },
    right: {
      label: 'Открыть доступ спецслужбам',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 10, economy: 2, tech: -9 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_sovereign_net' },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: -1 }
      ],
      outcomeTicker: 'Чат стал «под надзором» — шутки переехали на голубиную почту.'
    }
  },
  {
    id: 'card_nat_west_11',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['economy', 'street', 'populist'],
    prompt:
      '«Яйца в Голд-Харборе дороже криптовалюты! Народ требует либо чеки с автографом, либо удар по сетям»',
    left: {
      label: 'Раздать чеки «лично от шефа»',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: -9, security: 2 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_ubi' },
        { type: 'loyalty', characterId: 'char_vitalik', delta: 1 }
      ],
      outcomeTicker: 'Конверты с росписью вызвали восторг и лёгкую инфляцию.'
    },
    right: {
      label: 'Срезать наценку супермаркетов',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 6, economy: 5, tech: -6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: -1 }
      ],
      outcomeTicker: 'Десяток яиц подешевел, но ритейлеры угрожают пустой полкой.'
    }
  },
  {
    id: 'card_nat_west_12',
    kind: 'standard',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['security', 'foreign', 'tech'],
    prompt:
      '«Штаб просит триллион на орбитальный „Золотой Купол“ от чужих спутников. Союзники готовы скинуться — за долю»',
    left: {
      label: 'Продать купол по подписке',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 9, security: 4, tech: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_defense_pact' }
      ],
      outcomeTicker: 'Порто-Норд оформил тариф «Премиум-Щит» на год вперёд.'
    },
    right: {
      label: 'Влить триллион в свой ВПК',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 10, tech: 6, economy: -11 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_drone_shield' }
      ],
      outcomeTicker: 'Заводы работают в три смены, акции обороны летят в космос.'
    }
  },

  // === ФИРМЕННАЯ АРКА ИЗ 4 КАРТ: «БОЛЬШОЙ АУКЦИОН И ШОУ-ВЫБОРЫ» ===
  {
    id: 'card_nat_west_13',
    kind: 'story',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_west_bloc' }],
    oncePerRun: true,
    weight: 80,
    tags: ['economy', 'media', 'scandal'],
    prompt:
      '«Начинаем Шоу-Выборы! Ложи на инаугурацию и кресло министра уйдут с молотка в прямом эфире. Как крутим сезон?»',
    left: {
      label: 'Продать ложи корпорациям',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 10, security: 3, public: -9 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'west_auction_mode', value: 'corporate' },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_west_show_arc_2',
          delayTurns: 2,
          priority: 92,
          tags: ['media', 'economy'],
          tickerStages: [
            'АНОНС: VIP-ложа на дебаты продана за рекордный чек!',
            'ПРЯМОЙ ЭФИР: Шоу-Выборы переезжают на космодром!'
          ],
          payloadCardId: 'card_nat_west_14'
        }
      ],
      outcomeTicker: 'Логотипы банков уже пришили на ковровую дорожку.'
    },
    right: {
      label: 'Разыграть кресла в лотерее',
      tone: 'populist',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { public: 10, tech: 3, economy: -8 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'west_auction_mode', value: 'reality' },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_west_show_arc_2',
          delayTurns: 2,
          priority: 92,
          tags: ['media', 'populist'],
          tickerStages: [
            'ХИТ: Билет в Сенат можно выиграть за репост тизера!',
            'ПРЯМОЙ ЭФИР: Дебаты стартуют под рёв ракетных сопел!'
          ],
          payloadCardId: 'card_nat_west_14'
        }
      ],
      outcomeTicker: 'Вся страна сметает лотерейные билеты с портретом орла.'
    }
  },
  {
    id: 'card_nat_west_14',
    kind: 'delayed_payoff',
    consequenceOf: 'ШОУ-ВЫБОРЫ',
    characterId: 'char_marcus_x',
    chapterIds: ['*'],
    oncePerRun: true,
    weight: 0,
    tags: ['tech', 'media', 'scandal'],
    prompt:
      '«Дебаты на космодроме бьют рекорды! Давайте устроим голосование прямо в „Птичке-Х“ — с платной супер-галочкой!»',
    left: {
      label: 'Только бумажные бюллетени',
      tone: 'diplomatic',
      emotion: 'neutral',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 8, public: 4, tech: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_west_show_arc_3',
          delayTurns: 2,
          priority: 93,
          tags: ['media', 'security'],
          tickerStages: [
            'ИНТРИГА: Грузовики с бюллетенями встали в пробке у моста!',
            'НОЧЬ ВЫБОРОВ: Кабельные каналы не сходятся в цифрах!'
          ],
          payloadCardId: 'card_nat_west_15'
        }
      ],
      outcomeTicker: 'Печатные урны едут под конвоем, а мемы летят в эфир.'
    },
    right: {
      label: 'Голосование лайками и бустом',
      tone: 'tech',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { tech: 9, economy: 6, security: -10 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_bot_farm' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_west_show_arc_3',
          delayTurns: 2,
          priority: 93,
          tags: ['media', 'tech'],
          tickerStages: [
            'СКАНДАЛ: В топе голосования лидирует мем про енота!',
            'НОЧЬ ВЫБОРОВ: Боты и хейтеры устроили дуэль на серверах!'
          ],
          payloadCardId: 'card_nat_west_15'
        }
      ],
      outcomeTicker: 'Подписки взлетели вдвое — честность вышла погулять.'
    }
  },
  {
    id: 'card_nat_west_15',
    kind: 'delayed_payoff',
    consequenceOf: 'ШОУ-ВЫБОРЫ',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    oncePerRun: true,
    weight: 0,
    tags: ['media', 'economy', 'scandal'],
    prompt:
      '«Жаркая ночь! Два канала объявили разных победителей, а Уолл-стрит торгует ставками на цвет твоего галстука!»',
    left: {
      label: 'Заморозить эфир на пересчёт',
      tone: 'hawk',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 8, public: -7, economy: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_media_fog' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_west_show_arc_4',
          delayTurns: 2,
          priority: 95,
          tags: ['media', 'economy'],
          tickerStages: [
            'СЛУХИ: Пересчёт затянулся — букмекеры подняли кэфы!',
            'ФИНАЛ СЕЗОНА: Голд-Харбор готовит золотой гонг!'
          ],
          payloadCardId: 'card_nat_west_16'
        }
      ],
      outcomeTicker: 'Тишина в студии длилась ровно до рекламной паузы.'
    },
    right: {
      label: 'Объявить победу в прайм-тайм!',
      tone: 'populist',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { public: 8, economy: 6, security: -10 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_insider_brief' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_west_show_arc_4',
          delayTurns: 2,
          priority: 95,
          tags: ['media', 'populist'],
          tickerStages: [
            'ХАЙП: Конфетти уже высыпали, хотя протоколы ещё не пришли!',
            'ФИНАЛ СЕЗОНА: Соперники требуют реванш в стиле рестлинга!'
          ],
          payloadCardId: 'card_nat_west_16'
        }
      ],
      outcomeTicker: 'Салют бахнул раньше времени — теперь точно надо побеждать.'
    }
  },
  {
    id: 'card_nat_west_16',
    kind: 'delayed_payoff',
    consequenceOf: 'ШОУ-ВЫБОРЫ',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    oncePerRun: true,
    weight: 0,
    tags: ['media', 'economy', 'diplomacy'],
    prompt:
      '«Гранд-финал! Шоу-Выборы собрали рекордную кассу в истории. Мир замер: чем закрываем трансляцию сезона?»',
    left: {
      label: 'Сделка века и перемирие тарифов',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: 6, security: -6 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_peace_treaty' },
        { type: 'setFlag', flag: 'west_show_election_done', value: true },
        { type: 'addWorldTag', tag: 'west_show_deal', label: 'Сделка под фанфары' },
        { type: 'newsTicker', headline: 'ФИНАЛ: Шоу-Выборы закончились перемирием и рекордом!', tone: 'neutral' }
      ],
      outcomeTicker: 'Рейтинги зашкалили, а пошлины временно ушли в отпуск.'
    },
    right: {
      label: 'Удвоить ставки на второй сезон!',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, tech: 6, public: -10 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_offshore_cushion' },
        { type: 'setFlag', flag: 'west_show_election_done', value: true },
        { type: 'addWorldTag', tag: 'west_show_triumph', label: 'Вечное шоу Голд-Харбора' },
        { type: 'newsTicker', headline: 'БИС: Аукцион портфелей продлили ещё на один срок!', tone: 'meme' }
      ],
      outcomeTicker: 'Зрители спорят, но спонсоры уже выкупили рекламу на год.'
    }
  }
];
