import type { Card } from '../../engine/types';

/**
 * 16 разнообразных стартовых карт Дня 1 (isOpening: true).
 * Движок исключает повторы последних 6 забегов — новая партия всегда начинается по-разному!
 */
export const ONBOARDING_CARDS: Card[] = [
  {
    id: 'card_onboard_karaoke',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_mikhail_lyam', 'char_artem_siniy'],
    characterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['media', 'scandal'],
    prompt:
      '«С первым днём в кресле! В Рунет только что слили твой дипфейк из караоке. Что отвечаем?»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Отрицать всё',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: -8, security: 6 }, ignoreScaling: true },
        {
          type: 'newsTicker',
          headline: 'Эффект Стрейзанд: ролик из караоке собрал 12 млн просмотров!',
          tone: 'meme'
        }
      ]
    },
    right: {
      label: 'Выложить ремикс самому',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 4, security: -10 }, ignoreScaling: true },
        {
          type: 'newsTicker',
          headline: 'Официальный канал власти дропнул фонк-ремикс из караоке!',
          tone: 'meme'
        }
      ]
    }
  },
  {
    id: 'card_onboard_x_city',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_marcus_x', 'char_ronald_gold'],
    characterId: 'char_marcus_x',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['bigtech', 'trade', 'polarizing'],
    prompt:
      '«Название вашей столицы плохо ложится на мерч. Переведу $5 млрд в казну, если переименуешь её в "Икс-Сити"»',
    weight: 65,
    oncePerRun: true,
    left: {
      label: 'Столица не продаётся',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: -6, public: 6, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: -1 }
      ],
      outcomeTicker: 'Маркус Икс назвал столицу «устаревшим интерфейсом».'
    },
    right: {
      label: 'Оформляй в «Икс-Сити»!',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 12, tech: 6, public: -10, security: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 },
        { type: 'setFlag', flag: 'renamed_x_city', value: true },
        { type: 'setCapitalName', name: 'Икс-Сити' },
        { type: 'addWorldTag', tag: 'xcity', label: 'ИКС-СИТИ' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_xcity_stage1',
          delayTurns: 3,
          priority: 90,
          tags: ['scandal', 'protest'],
          tickerStages: [
            'Навигаторы ведут курьеров Икс-Сити прямо в пустырь...',
            'Жители несут старые таблички «Медиана» под мэрию!'
          ],
          payloadCardId: 'card_xcity_stage1'
        }
      ],
      outcomeTicker: 'Столица за ночь стала «Икс-Сити». Жди реакции горожан…'
    }
  },
  {
    id: 'card_open_teleprompter',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_vladimir_derzhavin', 'char_pavel_cipher'],
    characterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['media', 'tech'],
    prompt:
      '«Твой телесуфлёр на инаугурации взломали! На экране вместо речи — рецепт окрошки на квасе. Выходишь?»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Импровизировать всерьёз',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { security: 6, economy: 4, public: -8, tech: -4 }, ignoreScaling: true }],
      outcomeTicker: 'Речь прошла сухо, но курс не шелохнулся.'
    },
    right: {
      label: 'Зачитать рецепт как программу!',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 8, tech: 4, security: -8, economy: -4 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Вся страна спорит: окрошка на квасе или кефире!', tone: 'meme' }
      ]
    }
  },
  {
    id: 'card_open_red_envelope',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_general_gromov', 'char_ekaterina_censor'],
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['security', 'scandal'],
    prompt:
      '«Предшественник оставил в сейфе красный конверт и старый кнопочный телефон. Проверим, что внутри?»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Сжечь, не открывая',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, tech: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ]
    },
    right: {
      label: 'Открыть и рассекретить',
      tone: 'populist',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 4, security: -10 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'В конверте оказался лишь пароль от гос-Wi-Fi: «123456»!', tone: 'meme' }
      ]
    }
  },
  {
    id: 'card_open_morning_rate',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_elvira_key', 'char_ronald_gold'],
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['economy'],
    prompt:
      '«8:01 утра первого дня! На открытии биржи валюта вздрогнула, услышав твою фамилию. Какой сигнал даём?»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Выйти с брошью «Спокойствие»',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: -4, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 1 }
      ]
    },
    right: {
      label: 'Пообещать всем дёшевую ипотеку',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: -1 }
      ]
    }
  },
  {
    id: 'card_open_vitalik_ride',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_vladimir_derzhavin', 'char_freya_nord'],
    characterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['street', 'economy'],
    prompt:
      '«Шеф, кортеж застрял! Докину на присягу без мигалок, заодно расскажу, как за день победить пробки и инфляцию»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Поехать с Виталиком тихо',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 6, security: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_vitalik', delta: 1 },
        { type: 'newsTicker', headline: 'Новый лидер приехал на присягу в старой «Приоре»!', tone: 'meme' }
      ]
    },
    right: {
      label: 'Перекрыть проспект ради кортежа',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, public: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_vitalik', delta: -1 }
      ]
    }
  },
  {
    id: 'card_open_podium_redesign',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_artem_siniy'],
    characterId: 'char_artem_siniy',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['design', 'media'],
    prompt:
      '«Сделал трибуну для твоей первой речи в виде пустого голубого куба! Народ ахнет — или хотя бы погуглит»',
    weight: 40,
    oncePerRun: true,
    left: {
      label: 'Вернуть обычную деревянную',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { security: 4, economy: 4, tech: -6, public: -4 }, ignoreScaling: true }]
    },
    right: {
      label: 'Ставь куб — пусть обсуждают!',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 6, public: 4, economy: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: 1 }
      ]
    }
  },
  {
    id: 'card_open_lyam_outside',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_mikhail_lyam'],
    characterId: 'char_mikhail_lyam',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['media', 'street'],
    prompt:
      '«Здарова, босс! Я уже стримлю под балконом дворца! Помашешь рукой за донат на 100 тысяч в бюджет?»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Вызвать охрану вежливо',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: -1 }
      ]
    },
    right: {
      label: 'Помахать с кофейной кружкой!',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: 4, security: -10, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: 1 }
      ]
    }
  },
  {
    id: 'card_open_gold_call',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_ronald_gold'],
    characterId: 'char_ronald_gold',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['foreign', 'trade'],
    prompt:
      '«Поздравляю, отличное кресло! Кстати, с завтрашнего дня 25% пошлина на ваш сыр. Сразу обсудим ЛУЧШУЮ СДЕЛКУ?»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Наш сыр бесценен!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 6, security: 4, economy: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: -1 }
      ]
    },
    right: {
      label: 'Пошутить и предложить бартер',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: -6, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 }
      ]
    }
  },
  {
    id: 'card_open_wei_tea',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_chairman_wei'],
    characterId: 'char_chairman_wei',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['foreign', 'trade', 'economy'],
    prompt:
      '«Примите в подарок редкий чай и договор о дружбе на сто лет. Мелкий шрифт можно почитать после чаепития»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Сначала прочитать мелкий шрифт',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ]
    },
    right: {
      label: 'Подписать прямо под чай!',
      tone: 'cynical',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 4, security: -12 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Договор подписан: аналитики ищут сноску №47.', tone: 'alert' }
      ]
    }
  },
  {
    id: 'card_open_cipher_phones',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_pavel_cipher'],
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['tech', 'security'],
    prompt:
      '«Весь ваш кабинет сидит в общем чате без шифрования. Раздать защищённые трубки — или оставить всё как есть?»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Не трогать старый мессенджер',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 4, tech: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: -1 }
      ]
    },
    right: {
      label: 'Перейти на шифрованный «Самолётик»',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 8, economy: -4, security: -6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 }
      ]
    }
  },
  {
    id: 'card_open_oracle_bot',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_sammy_oracle'],
    characterId: 'char_sammy_oracle',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['ai', 'tech'],
    prompt:
      '«Доброе утро! Я уже загрузил в твой компьютер ИИ-помощника — он отвечает на письма лучше министров»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Обойдёмся живыми людьми',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 4, security: 4, tech: -8, economy: -4 }, ignoreScaling: true }]
    },
    right: {
      label: 'Включить автопилот на неделю!',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 8, economy: 4, public: -8, security: -6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: 1 }
      ]
    }
  },
  {
    id: 'card_open_freya_banner',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_freya_nord'],
    characterId: 'char_freya_nord',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['eco', 'protest'],
    prompt:
      '«Смотри в окно! Студенты развернули огромный зелёный баннер прямо перед резиденцией. Выйдешь к ним в первый день?»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Ограничиться сухим ответом',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: -1 }
      ]
    },
    right: {
      label: 'Выйти и пообещать парк!',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 1 }
      ]
    }
  },
  {
    id: 'card_open_censor_list',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_ekaterina_censor'],
    characterId: 'char_ekaterina_censor',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['security', 'media'],
    prompt:
      '«Поздравляю с назначением! В сети уже 400 мемов про твой пиджак. Начинаем первый день с круглой красной печати?»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Мемы — лучшая реклама!',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 4, security: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: -1 }
      ]
    },
    right: {
      label: 'Запустить «Лигу Порядка»',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 8, public: -8, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: 1 }
      ]
    }
  },
  {
    id: 'card_open_coffee_budget',
    kind: 'story',
    isOpening: true,
    characterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['economy', 'street'],
    prompt:
      '«Нашла в бюджете строчку "Кофе для совещаний" на полмиллиарда. Срезаем — или пусть чиновники не засыпают?»',
    weight: 40,
    oncePerRun: true,
    left: {
      label: 'Перевести всех на чай!',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { economy: 8, public: 4, tech: -8, security: -4 }, ignoreScaling: true }]
    },
    right: {
      label: 'Без эспрессо реформы встанут',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 6, security: 4, economy: -10 }, ignoreScaling: true }]
    }
  },
  {
    id: 'card_open_derzhavin_mentor',
    kind: 'story',
    isOpening: true,
    openingForLeaderIds: ['char_vladimir_derzhavin'],
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['ch1_honeymoon'],
    maxTurn: 10,
    tags: ['foreign', 'security'],
    prompt:
      '«Главный совет на первый день: никогда не обещай то, что можно сдвинуть на следующий квартал. Начнём с налогов?»',
    weight: 45,
    oncePerRun: true,
    left: {
      label: 'Обещать смелые реформы сразу!',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 6, tech: 4, economy: -10 }, ignoreScaling: true }]
    },
    right: {
      label: 'Обещать стабильность и паузу',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: 4, public: -10, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: 1 }
      ]
    }
  }
];
