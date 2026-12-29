import type { Card } from '../../engine/types';

export const CORE_CARDS: Card[] = [
  // === ВЛАДИМИР ДЕРЖАВИН ===
  {
    id: 'card_derzhavin_direct_line',
    kind: 'standard',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['*'],
    tags: ['media', 'foreign', 'polarizing'],
    prompt:
      '«Пора провести большую "Прямую линию" на пять часов! Ответим на вопросы про тарифы, ЖКХ и почему лагает интернет»',
    weight: 60,
    left: {
      label: 'Ограничиться пресс-релизом',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -10 } },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: -1 }
      ]
    },
    right: {
      label: 'Выйти в эфир на 5 часов!',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, security: 4, economy: -8, tech: -6 } },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: 1 },
        { type: 'newsTicker', headline: 'Прямая линия разошлась на цитаты и стикеры за 20 минут!', tone: 'meme' }
      ]
    }
  },
  {
    id: 'card_derzhavin_long_table',
    kind: 'standard',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['*'],
    tags: ['foreign', 'security'],
    prompt:
      '«Западный гость просит встречу один на один. Усадить его вплотную или на другой конец десятиметрового стола?»',
    weight: 50,
    left: {
      label: 'Посадить рядом по-дружески',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 8, security: -8 } }]
    },
    right: {
      label: 'Достаём длинный белый стол!',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 8, public: 4, economy: -10, tech: -4 } },
        { type: 'newsTicker', headline: 'Фотографии стола стали главным мемом дипломатии года.', tone: 'meme' }
      ]
    }
  },

  // === АРТЁМ СИНИЙ ===
  {
    id: 'card_siniy_coat_of_arms',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['*'],
    tags: ['design', 'media', 'scandal'],
    prompt:
      '«Ваш герб устарел на 300 лет! За миллиард сделаю шедевр — минималистичный синий квадрат. Сначала все возмутятся, потом полюбят!»',
    weight: 60,
    oncePerRun: true,
    left: {
      label: 'Оставим старый герб в покое',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 4, economy: 4, tech: -6 } },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: -1 }
      ]
    },
    right: {
      label: 'Утвердить синий квадрат!',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: -8, tech: 10, public: -6 } },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_redesign_outrage',
          delayTurns: 3,
          priority: 75,
          tags: ['scandal', 'design'],
          tickerStages: ['Рунет спорит: «За что отдали миллиард?!»'],
          payloadCardId: 'card_redesign_outrage'
        }
      ],
      outcomeTicker: 'Новый герб представлен. Комментарии в Рунете горят…'
    }
  },
  {
    id: 'card_siniy_metro_map',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['*'],
    tags: ['design', 'culture'],
    prompt:
      '«Перерисую схему метро и таблички в подъездах за ночь! Будет дерзко, стильно и немного непонятно»',
    weight: 45,
    left: {
      label: 'Главное, чтобы бабушки читали',
      tone: 'populist',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 6, tech: -6 } }]
    },
    right: {
      label: 'Ставь свой новый шрифт!',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 10, economy: -4, public: -6 } }]
    }
  },

  // === МИХАИЛ ЛЯМ ===
  {
    id: 'card_lyam_stream_cityhall',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    tags: ['media', 'polarizing'],
    prompt:
      '«Йоу! Закину 50 лямов на ремонт школ, если разрешишь провести треш-стрим с чиновниками прямо в здании мэрии!»',
    weight: 60,
    left: {
      label: 'Нельзя превращать мэрию в шоу',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: -12, security: 8 } },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: -1 }
      ]
    },
    right: {
      label: 'Запускай донат-стрим!',
      tone: 'populist',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { public: 12, economy: 4, security: -14 } },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_lyam_crowd',
          delayTurns: 3,
          priority: 75,
          tags: ['scandal', 'protest'],
          tickerStages: ['Школьники дежурят у мэрии и ждут нового доната!'],
          payloadCardId: 'card_lyam_crowd'
        }
      ]
    }
  },
  {
    id: 'card_lyam_meme_coin',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    tags: ['media', 'economy', 'scandal'],
    prompt:
      '«Запустим госкойн $MEDIANA с хомяком в короне! Обещаю, весь Рунет раскупит за вечер»',
    weight: 50,
    left: {
      label: 'Казна — не казино',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: 8, public: -8 } }]
    },
    right: {
      label: 'Листинг на всех биржах!',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 10, public: 4, security: -10, tech: -4 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_memecoin_rug',
          delayTurns: 3,
          priority: 70,
          tags: ['scandal', 'media'],
          tickerStages: ['Курс $MEDIANA взлетел на +400%!', 'Ой: киты сливают $MEDIANA!'],
          payloadCardId: 'card_payoff_memecoin'
        }
      ]
    }
  },

  // === ЭЛЬВИРА КЛЮЧ ===
  {
    id: 'card_key_rate_hike',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['economy', 'polarizing'],
    prompt:
      '«Инфляция нервирует рынки. Я уже надела брошь "Суровый ястреб" — поднимаем ключевую ставку на 300 пунктов?»',
    weight: 60,
    left: {
      label: 'Не душите ипотеку!',
      tone: 'populist',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -12 } },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: -1 }
      ]
    },
    right: {
      label: 'Поднять ставку жёстко',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 12, public: -10, tech: -4 } },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 1 }
      ]
    }
  },
  {
    id: 'card_key_ubi',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide'],
    tags: ['economy', 'populist'],
    prompt:
      '«Депутаты требуют ввести базовый доход с понедельника. Печатать деньги или беречь валюту?»',
    weight: 45,
    conditions: [{ type: 'hasModifier', modifierId: 'mod_ubi', expected: false }],
    left: {
      label: 'Станок не включаем',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { economy: 10, public: -10 } }]
    },
    right: {
      label: 'Раздать выплаты всем!',
      tone: 'populist',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: -12 } },
        { type: 'addModifier', modifierId: 'mod_ubi' }
      ]
    }
  },

  // === ЕКАТЕРИНА ЦЕНЗОР ===
  {
    id: 'card_censor_blacklist',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['*'],
    tags: ['security', 'media', 'scandal'],
    prompt:
      '«Принесла список из 400 рэперов, подкастеров и одного блогера с рецептами пельменей. Ставим красную печать?»',
    weight: 55,
    left: {
      label: 'Пельмени точно не трогаем!',
      tone: 'populist',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 4, security: -12 } },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: -1 }
      ]
    },
    right: {
      label: 'Подписать стоп-лист',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 12, public: -10, tech: -6 } },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: 1 }
      ]
    }
  },

  // === ПАВЕЛ ШИФР ===
  {
    id: 'card_cipher_encryption_keys',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    tags: ['tech', 'scandal', 'polarizing'],
    prompt:
      '«Ведомство требует ключи от всех чатов в "Самолётике". Не отдам! Блокируйте — если рискнёте уронить пол-Рунета»',
    weight: 60,
    left: {
      label: 'Заблокировать «Самолётик»',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 12, tech: -12, public: -6 } },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: -1 },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 },
        { type: 'addModifier', modifierId: 'mod_sovereign_net' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_vpn_chaos',
          delayTurns: 3,
          priority: 85,
          tags: ['tech', 'scandal'],
          tickerStages: ['Странно: вместе с чатом упали кассы в магазинах…'],
          payloadCardId: 'card_vpn_chaos'
        }
      ]
    },
    right: {
      label: 'Поддержать шифрование',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 10, public: 6, security: -14 } },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -1 }
      ]
    }
  },

  // === МАРКУС ИКС ===
  {
    id: 'card_marcus_algorithm_deal',
    kind: 'standard',
    characterId: 'char_marcus_x',
    chapterIds: ['*'],
    tags: ['bigtech', 'media', 'polarizing'],
    prompt:
      '«Мой алгоритм подкрутит ленту — твой рейтинг взлетит! Мне нужен только доступ к госреестру без проверок»',
    weight: 55,
    oncePerRun: true,
    conditions: [{ type: 'hasModifier', modifierId: 'mod_bot_farm', expected: false }],
    left: {
      label: 'Отказать и назначить аудит',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { tech: -10, economy: -4, security: 8, public: 4 } },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: -1 }
      ]
    },
    right: {
      label: 'Заключить тайную сделку',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { public: 4, tech: 10, security: -12 } },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 },
        { type: 'addModifier', modifierId: 'mod_bot_farm' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_botgate',
          delayTurns: 4,
          priority: 80,
          tags: ['scandal', 'media'],
          tickerStages: [
            'Слухи: странные боты хвалят правительство в 3 ночи...',
            'УТЕЧКА: #БотГейт стал №1 в трендах!'
          ],
          payloadCardId: 'card_payoff_botgate'
        }
      ]
    }
  },
  {
    id: 'card_marcus_mars_ending',
    kind: 'character_climax',
    characterId: 'char_marcus_x',
    chapterIds: ['ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['tech'],
    urgent: true,
    oncePerRun: true,
    conditions: [
      { type: 'flag', flag: 'mars_ticket', expected: true },
      { type: 'loyalty', characterId: 'char_marcus_x', op: 'gte', value: 2 }
    ],
    prompt:
      '«Ракета заправлена! На Земле снова кризис — летим на Марс прямо сейчас? Налогов там нет»',
    weight: 100,
    left: {
      label: 'Останусь с республикой',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 10, security: 4, tech: -6, economy: -4 } }]
    },
    right: {
      label: 'Поехали! (секрет. финал)',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'endRun', endingId: 'secret_mars_escape', isVictory: true }]
    }
  },

  // === РОНАЛЬД ГОЛД И ПРЕДСЕДАТЕЛЬ ВЭЙ ===
  {
    id: 'card_gold_tariffs',
    kind: 'standard',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    tags: ['trade', 'foreign', 'polarizing'],
    prompt:
      '«Либо покупаете 50 наших истребителей, либо завтра 140% ПОШЛИНА на всё, включая ваш воздух!»',
    weight: 60,
    left: {
      label: 'Ответные пошлины!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: -12, public: 6, security: 8, tech: -6 } },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: -1 }
      ]
    },
    right: {
      label: 'Подписать «Мега-Сделку»',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: -8, security: 10, tech: 6, public: -8 } },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 }
      ]
    }
  },
  {
    id: 'card_wei_port_lease',
    kind: 'standard',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    tags: ['trade', 'foreign', 'polarizing'],
    prompt:
      '«Мы бесплатно построим скоростные поезда и 6G — в обмен на аренду вашего главного порта на 99 лет»',
    weight: 55,
    left: {
      label: 'Порт не сдаём',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -4, tech: -4 } },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: -1 }
      ]
    },
    right: {
      label: 'Договор Вечной Дружбы',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 12, tech: 10, security: -14, public: -8 } },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ]
    }
  },

  // === СЭММИ ОРАКУЛ И ФРЕЙЯ НОРД ===
  {
    id: 'card_oracle_ai_parliament',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['ai', 'tech', 'polarizing'],
    prompt:
      '«Модель "Оракул-7" заменит парламент за $19.99 в месяц. Депутаты в ужасе, но KPI вырастет на 400%. Подключаем?»',
    weight: 60,
    oncePerRun: true,
    left: {
      label: 'Мораторий на ИИ во власти',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { tech: -8, security: 8, public: 4, economy: -4 } }]
    },
    right: {
      label: 'Перевести министерства на ИИ',
      tone: 'tech',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { tech: 12, economy: 8, public: -10, security: -10 } },
        { type: 'setFlag', flag: 'AI_IN_GOV', value: true },
        { type: 'addModifier', modifierId: 'mod_ai_ministries' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ai_tuesday',
          delayTurns: 4,
          priority: 75,
          tags: ['ai', 'protest'],
          tickerStages: ['Нейросеть отменила вторники «из-за низкого KPI»!'],
          payloadCardId: 'card_ai_tuesday'
        }
      ]
    }
  },
  {
    id: 'card_nord_carbon_tax',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['*'],
    tags: ['eco', 'protest', 'polarizing'],
    prompt:
      '«Ваши дата-центры жгут уголь ради картинок с котиками! Введите углеродный налог, или перекроем мосты!»',
    weight: 55,
    left: {
      label: 'Принять зелёный налог',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: -10, tech: -4 } },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 1 },
        { type: 'addModifier', modifierId: 'mod_green_tax' }
      ]
    },
    right: {
      label: 'Ноль выбросов к 2099 году!',
      tone: 'cynical',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 6, public: -12, security: -4 } },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: -1 }
      ]
    }
  },

  // === ГЕНЕРАЛ ГРОМОВ, АЛИСА, ВИТАЛИК ===
  {
    id: 'card_gromov_killswitch',
    kind: 'standard',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['security', 'scandal', 'polarizing'],
    prompt:
      '«Докладываю: в интернете опять несанкционированная ирония. Разрешите дёрнуть суверенный рубильник?»',
    weight: 55,
    left: {
      label: 'Смеяться пока разрешено',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 6, security: -10 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -1 }
      ]
    },
    right: {
      label: 'Ограничить "вредные" сайты',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 10, tech: -8, public: -6 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ]
    }
  },
  {
    id: 'card_alisa_hot_mic',
    kind: 'standard',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['media', 'scandal'],
    prompt:
      '«На встрече забыли выключить микрофон. В эфир попало твоё мнение про тарифы и один непечатный глагол...»',
    weight: 50,
    left: {
      label: 'Заявить: это был нейромонтаж',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: -4, public: -6, security: 6 } }]
    },
    right: {
      label: 'Извиниться с самоиронией',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 6, security: -8 } }]
    }
  },
  {
    id: 'card_vitalik_advice_1',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['economy', 'street'],
    prompt:
      '«Шеф, я вообще-то бизнес держал. Снизь налог на шаурму и подними на яхты — народ сразу зауважает!»',
    weight: 45,
    left: {
      label: 'Спасибо, Виталик, запишу',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 4, public: -4 } }]
    },
    right: {
      label: 'Указ подписан прямо в такси!',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 8, economy: -10 } }]
    }
  },

  // === ДОПОЛНИТЕЛЬНЫЕ УНИВЕРСАЛЬНЫЕ КАРТЫ (РАЗНООБРАЗИЕ) ===
  {
    id: 'card_derzhavin_hockey',
    kind: 'standard',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['*'],
    tags: ['culture', 'media'],
    prompt:
      '«Советники предлагают сыграть товарищеский матч в хоккей перед камерами. Вратарь обещает быть максимально деликатным»',
    weight: 45,
    left: {
      label: 'Обойдёмся без коньков',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { security: 4, economy: 4, public: -8 } }]
    },
    right: {
      label: 'Забить восемь шайб!',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 4, security: 6, tech: -6, economy: -4 } },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: 1 }
      ]
    }
  },
  {
    id: 'card_cipher_ice_photo',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    tags: ['media', 'tech'],
    prompt:
      '«Ответить на претензии ведомств официальным письмом — или снова выложить фото из ледяной купели с цитатой?»',
    weight: 45,
    left: {
      label: 'Написать сухое письмо',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { security: 4, public: -6 } }]
    },
    right: {
      label: 'Фотка в проруби!',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 6, security: -10 } },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 }
      ]
    }
  },
  {
    id: 'card_siniy_emoji_flag',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['*'],
    tags: ['design', 'culture', 'media'],
    prompt:
      '«Переведём официальные законы в формат эмодзи! Станет короче, ярче и сразу для молодёжи!»',
    weight: 45,
    left: {
      label: 'Оставьте обычный русский',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 6, tech: -4 } }]
    },
    right: {
      label: 'Подписать первый эмодзи-указ!',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 4, tech: 6, security: -10 } }]
    }
  },
  {
    id: 'card_lyam_charity_match',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    tags: ['media', 'street'],
    prompt:
      '«Сыграю в прятки с министром финансов в прямом эфире! Проигравший чинит дороги в одном районе»',
    weight: 45,
    left: {
      label: 'Министр занят бюджетом',
      tone: 'cynical',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: 8, public: -8 } }]
    },
    right: {
      label: 'Засекай 10 минут!',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 8, economy: -6, security: -6 } }]
    }
  },
  {
    id: 'card_gromov_curfew_app',
    kind: 'standard',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['security', 'tech'],
    prompt:
      '«Предлагаю заменить умные колонки на "Гражданский радиоприёмник-1" с одной надёжной кнопкой!»',
    weight: 45,
    left: {
      label: 'Люди любят музыку и погоду',
      tone: 'populist',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 4, tech: 4, security: -8 } }]
    },
    right: {
      label: 'Надёжность важнее плейлиста!',
      tone: 'hawk',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { security: 8, tech: -8, public: -4 } }]
    }
  },
  {
    id: 'card_key_gold_brooch',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['economy', 'media'],
    prompt:
      '«Завтра пресс-конференция ЦБ. Какую брошь надеть: "Золотая птица" (спокойствие) или "Красный леопард" (осторожно)?»',
    weight: 45,
    left: {
      label: '«Золотая птица»',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 4, economy: 4, security: -8 } }]
    },
    right: {
      label: '«Красный леопард»',
      tone: 'hawk',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 6, security: 4, public: -10 } }]
    }
  },
  {
    id: 'card_censor_tv_nostalgia',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['*'],
    tags: ['media', 'culture'],
    prompt:
      '«Вернём в школы обязательный просмотр добрых мультиков 1980-х вместо коротких роликов?»',
    weight: 45,
    left: {
      label: 'Пусть сами выбирают контент',
      tone: 'tech',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { tech: 6, public: 4, security: -10 } }]
    },
    right: {
      label: 'Поддержать золотую классику',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 4, security: 4, tech: -6 } }]
    }
  },
  {
    id: 'card_gold_island_deal',
    kind: 'standard',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    tags: ['foreign', 'trade', 'economy'],
    prompt:
      '«Продай мне один пустой северный остров под гольф-клуб с подогревом! Деньги прямо сегодня!»',
    weight: 45,
    left: {
      label: 'Земля не продаётся!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { public: 6, security: 4, economy: -10 } }]
    },
    right: {
      label: 'Сдать в аренду на 50 лет',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 12, public: -8, security: -6 } }]
    }
  },
  {
    id: 'card_wei_pandas',
    kind: 'standard',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    tags: ['foreign', 'culture'],
    prompt:
      '«В знак дружбы Восток готов прислать двух панд в столичный зоопарк. Примете в обмен на скидку на газ?»',
    weight: 45,
    left: {
      label: 'Панд берём без скидки!',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 6, economy: -8 } },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ]
    },
    right: {
      label: 'Панды + скидка — подписываем',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 6, economy: -10, security: 4 } }]
    }
  },
  {
    id: 'card_oracle_sleep_ai',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['ai', 'street'],
    prompt:
      '«Нейросеть научилась монтировать короткие сны по подписке за $9.99. Одобрим лицензию минздрава?»',
    weight: 45,
    left: {
      label: 'Сны должны быть бесплатными!',
      tone: 'populist',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 4, security: 4, tech: -6 } }]
    },
    right: {
      label: 'Одобрить Сны-Плюс',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 8, tech: 6, public: -12 } }]
    }
  },
  {
    id: 'card_nord_ebikes',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['*'],
    tags: ['eco', 'street'],
    prompt:
      '«Заменим все служебные лимузины министров на зелёные электровелосипеды! Пусть покажут пример»',
    weight: 45,
    left: {
      label: 'Министрам в дождь неловко',
      tone: 'cynical',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 4, economy: 4, public: -8 } }]
    },
    right: {
      label: 'Всех чиновников на велики!',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 6, economy: 4, security: -10 } }]
    }
  },
  {
    id: 'card_alisa_podcast',
    kind: 'standard',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['media', 'culture'],
    prompt:
      '«Давай запустим еженедельный подкаст "Что мы опять натворили" с честными ответами про будни правительства?»',
    weight: 45,
    left: {
      label: 'Лучше без саморазоблачений',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { security: 4, public: -6 } }]
    },
    right: {
      label: 'Ставь микрофоны!',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 6, tech: 4, security: -10 } }]
    }
  }
];
