import type { Card } from '../../engine/types';

/**
 * Многоступенчатые цепочки последствий — выбор игрока реально меняет будущие события и мир!
 */
export const CONSEQUENCE_CARDS: Card[] = [
  // === ВЕТКА 1: ПЕРЕИМЕНОВАНИЕ СТОЛИЦЫ В ИКС-СИТИ (3 ЭТАПА!) ===
  {
    id: 'card_xcity_stage1',
    kind: 'delayed_payoff',
    consequenceOf: 'СТОЛИЦА «ИКС-СИТИ»',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['protest', 'media', 'scandal'],
    prompt:
      '«Шеф, из-за твоего "Икс-Сити" навигаторы сошли с ума! Горожане несут старые таблички прямо под окна администрации»',
    weight: 10,
    left: {
      label: 'Срочно вернуть «Медиана»',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'setCapitalName', name: '__RESTORE_DEFAULT__' },
        { type: 'setFlag', flag: 'renamed_x_city', value: false },
        { type: 'meter', deltas: { public: 8, economy: -8, tech: -6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: -1 }
      ],
      outcomeTicker: 'Старое название вернули — люди успокоились, но Маркус дуется.'
    },
    right: {
      label: 'Пусть привыкают к Икс-Сити!',
      tone: 'hawk',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 6, tech: 4, public: -10 }, ignoreScaling: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_xcity_rebellion',
          delayTurns: 4,
          priority: 95,
          tags: ['protest', 'scandal'],
          tickerStages: [
            'Соцсети кипят: #НеМойИксСити собрал миллион репостов!',
            'НАРОДНЫЙ СХОД: горожане собираются на главной площади Икс-Сити!'
          ],
          payloadCardId: 'card_xcity_rebellion'
        }
      ],
      outcomeTicker: 'Упрямство оценили не все. На площади назревает бунт…'
    }
  },
  {
    id: 'card_xcity_rebellion',
    kind: 'delayed_payoff',
    consequenceOf: 'БУНТ В ИКС-СИТИ',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['protest', 'security', 'scandal'],
    prompt:
      '«БУНТ В ИКС-СИТИ! 50 тысяч человек перекрыли проспект, срывают баннеры "X" и требуют вернуть настоящее имя города!»',
    weight: 10,
    left: {
      label: 'Вернуть имя и извиниться',
      tone: 'populist',
      emotion: 'shock',
      effects: [
        { type: 'setCapitalName', name: '__RESTORE_DEFAULT__' },
        { type: 'meter', deltas: { public: 12, economy: -10, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: -2 }
      ],
      outcomeTicker: 'Площадь ликует! Столица снова «Медиана», но смена вывесок съела бюджет.'
    },
    right: {
      label: 'Разогнать и оставить Икс-Сити',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 10, public: -12, tech: 4 }, ignoreScaling: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_xcity_corp',
          delayTurns: 4,
          priority: 90,
          tags: ['bigtech', 'economy'],
          tickerStages: [
            'СМИ: после бунта в Икс-Сити пустует полцентра…',
            'Маркус Икс готовит предложение выкупить весь центр Икс-Сити!'
          ],
          payloadCardId: 'card_xcity_corp_city'
        }
      ],
      outcomeTicker: 'Бунт подавлен, но рейтинг просел. Следующий ход — за корпорацией.'
    }
  },
  {
    id: 'card_xcity_corp_city',
    kind: 'delayed_payoff',
    consequenceOf: 'ПОДАВЛЕННЫЙ БУНТ В ИКС-СИТИ',
    characterId: 'char_marcus_x',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['bigtech', 'economy', 'polarizing'],
    prompt:
      '«После бунта в Икс-Сити инвесторы боятся. Продай центр города моей корпорации — я сделаю частный мегаполис без налогов!»',
    weight: 10,
    left: {
      label: 'Столица — не корпорация!',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [
        { type: 'setCapitalName', name: '__RESTORE_DEFAULT__' },
        { type: 'meter', deltas: { public: 10, security: 6, economy: -8 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Вы выкупили вывески обратно — Икс-Сити стал легендой учебников истории.'
    },
    right: {
      label: 'Сдать центр в управление X',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 14, tech: 8, security: -12, public: -10 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'mars_ticket', value: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 2 }
      ],
      outcomeTicker: 'В центре Икс-Сити теперь пропуск по подписке, а у тебя — билет на Марс.'
    }
  },

  // === ВЕТКА 2: БЛОКИРОВКА «САМОЛЁТИКА» -> СБОЙ -> УТЕЧКА IT ===
  {
    id: 'card_vpn_chaos',
    kind: 'delayed_payoff',
    consequenceOf: 'БЛОКИРОВКА «САМОЛЁТИКА»',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'scandal'],
    prompt:
      '«После блокировки "Самолётика" случайно легли кассы супермаркетов, светофоры и сайт самого ведомства!»',
    weight: 10,
    left: {
      label: 'Откатить блокировку тихо',
      tone: 'diplomatic',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { tech: 6, public: 6, security: -10 }, ignoreScaling: true }]
    },
    right: {
      label: 'Объявить учениями Рунета',
      tone: 'hawk',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 8, tech: -12, public: -6 }, ignoreScaling: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_vpn_braindrain',
          delayTurns: 4,
          priority: 75,
          tags: ['tech', 'economy'],
          tickerStages: ['Продажи VPN выросли на 900% за сутки…', 'Айтишники массово пакуют ноутбуки!'],
          payloadCardId: 'card_vpn_braindrain'
        }
      ]
    }
  },
  {
    id: 'card_vpn_braindrain',
    kind: 'delayed_payoff',
    consequenceOf: '«УЧЕНИЯ» РУНЕТА',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'economy'],
    prompt:
      '«Треть программистов уехала работать на пляжах. Предлагаю цифровую амнистию — или жди падения IT-сектора»',
    weight: 10,
    left: {
      label: 'Обойдёмся своими силами',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { tech: -12, economy: -8, security: 6 }, ignoreScaling: true }]
    },
    right: {
      label: 'Объявить IT-амнистию!',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 10, economy: 6, security: -10 }, ignoreScaling: true }]
    }
  },

  // === ВЕТКА 3: РЕДИЗАЙН ГЕРБА (АРТЁМ СИНИЙ) ===
  {
    id: 'card_redesign_outrage',
    kind: 'delayed_payoff',
    consequenceOf: 'РЕДИЗАЙН ГЕРБА ЗА МИЛЛИАРД',
    characterId: 'char_artem_siniy',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['design', 'media', 'scandal'],
    prompt:
      '«Рунет сгорает от ярости из-за нашего нового герба — минималистичного синего квадрата! Но охват уже 40 млн!»',
    weight: 10,
    left: {
      label: 'Вернуть старый герб с орлом',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { public: 8, economy: -6 }, ignoreScaling: true }]
    },
    right: {
      label: '«Потом полюбят!» — выпускаем мерч',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { public: -8, economy: 6 }, ignoreScaling: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_redesign_boom',
          delayTurns: 4,
          priority: 65,
          tags: ['design', 'media'],
          tickerStages: ['Модники начали раскупать худи с синим квадратом…'],
          payloadCardId: 'card_redesign_boom'
        }
      ]
    }
  },
  {
    id: 'card_redesign_boom',
    kind: 'delayed_payoff',
    consequenceOf: 'ХУДИ С СИНИМ КВАДРАТОМ',
    characterId: 'char_artem_siniy',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['design', 'media', 'economy'],
    prompt:
      '«Оказывается, ты был прав! Худи с синим квадратом попали на неделю моды в Милане — бюджет в плюсе!»',
    weight: 10,
    left: {
      label: 'Отдать прибыль на парки',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 12, economy: -4 }, ignoreScaling: true }]
    },
    right: {
      label: 'Заказать редизайн денег!',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 10, tech: 4, public: -6 }, ignoreScaling: true }]
    }
  },

  // === ВЕТКА 4: ДОНАТ-ЧЕЛЛЕНДЖ МИХАИЛА ЛЯМА -> ЦЕНЗУРА ===
  {
    id: 'card_lyam_crowd',
    kind: 'delayed_payoff',
    consequenceOf: 'СТРИМ В МЭРИИ',
    characterId: 'char_ekaterina_censor',
    substituteCharacterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['media', 'scandal', 'protest'],
    prompt:
      '«После стрима Михаила Ляма школьники штурмуют госучреждения с вопросом "Где занос?!". Срочно баним стримеров?»',
    weight: 10,
    left: {
      label: 'Нельзя банить целый Рунет',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 8, security: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: -1 }
      ]
    },
    right: {
      label: 'Ввести строгий реестр блогеров',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 10, public: -10, tech: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: 1 }
      ]
    }
  },

  // === ВЕТКА 5: ИИ В МИНИСТЕРСТВАХ ===
  {
    id: 'card_ai_tuesday',
    kind: 'delayed_payoff',
    consequenceOf: 'ИИ В МИНИСТЕРСТВАХ',
    characterId: 'char_sammy_oracle',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['ai', 'tech', 'protest'],
    prompt:
      '«Нейросеть оптимизировала госаппарат: уволенные чиновники вышли на пикет против серверной, зато бюджет растёт!»',
    weight: 10,
    left: {
      label: 'Вернуть людям работу',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'removeModifier', modifierId: 'mod_ai_ministries' },
        { type: 'meter', deltas: { public: 8, economy: -10, tech: -8 }, ignoreScaling: true }
      ]
    },
    right: {
      label: 'Переобучить их в промпт-инженеры',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 6, economy: 6, public: -10 }, ignoreScaling: true }]
    }
  },

  // === ВЕТКА 6: ОБЩИЕ ОТЛОЖЕННЫЕ ПОСЛЕДСТВИЯ ===
  {
    id: 'card_payoff_botgate',
    kind: 'delayed_payoff',
    consequenceOf: '#БОТГЕЙТ / ОФШОРЫ',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['scandal', 'media', 'protest'],
    prompt:
      '«#БотГейт ВЗОРВАЛ ЛЕНТУ! Хакеры опубликовали переписку, где боты хвалят твою причёску в 4 утра»',
    weight: 10,
    left: {
      label: 'Закрыть ферму и извиниться',
      tone: 'diplomatic',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { public: -6, tech: -10, security: 6 }, ignoreScaling: true },
        { type: 'removeModifier', modifierId: 'mod_bot_farm' }
      ]
    },
    right: {
      label: 'Сказать: это волонтёры!',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: -12, security: 6 }, ignoreScaling: true }]
    }
  },
  {
    id: 'card_payoff_memecoin',
    kind: 'delayed_payoff',
    consequenceOf: 'ГОСКОЙН $MEDIANA',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['scandal', 'economy'],
    prompt:
      '«После падения $MEDIANA обманутые инвесторы требуют вернуть деньги. Центробанк смотрит на тебя с укором»',
    weight: 10,
    left: {
      label: 'Частично компенсировать',
      tone: 'populist',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: -10, public: 10 }, ignoreScaling: true }]
    },
    right: {
      label: 'Крипта — личный риск!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { public: -12, economy: 6 }, ignoreScaling: true }]
    }
  },

  // === ВЕТКА 7: КРИПТО-СИБИРЬ (3 ЭТАПА) ===
  {
    id: 'card_crypto_stage1',
    kind: 'delayed_payoff',
    consequenceOf: 'КРИПТО-СИБИРЬ',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['tech', 'economy', 'street'],
    prompt:
      '«Шеф, в Крипто-Сибири снег растаял в январе от майнинг-ферм! Местные выращивают клубнику, но подстанции дымятся»',
    weight: 10,
    left: {
      label: 'Ввести лимиты на майнинг',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { security: 6, public: 8, economy: -6, tech: -4 }, ignoreScaling: true }]
    },
    right: {
      label: 'Перенаправить тепло в теплицы!',
      tone: 'tech',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 6, security: -10 }, ignoreScaling: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_crypto_stage2',
          delayTurns: 4,
          priority: 82,
          tags: ['economy', 'tech'],
          tickerStages: ['Крипто-Сибирь экспортирует зимнюю клубнику в полмира!'],
          payloadCardId: 'card_crypto_stage2'
        }
      ]
    }
  },
  {
    id: 'card_crypto_stage2',
    kind: 'delayed_payoff',
    consequenceOf: 'СИБИРСКАЯ КРИПТО-КЛУБНИКА',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['economy', 'tech'],
    prompt:
      '«Хайп вышел из-под контроля: половина бюджета зависит от биткоина! Зафиксировать прибыль в золоте?»',
    weight: 10,
    left: {
      label: 'Зафиксировать в золотой запас',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { economy: 10, security: 6, tech: -8 }, ignoreScaling: true }]
    },
    right: {
      label: 'ДЕРЖАТЬ ДО ЛУНЫ!',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { tech: 6, economy: -10, public: 8 }, ignoreScaling: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_crypto_crash',
          delayTurns: 4,
          priority: 80,
          tags: ['economy', 'scandal'],
          tickerStages: ['КРИПТО-ЗИМА: курс монет упал на 60% за ночь!'],
          payloadCardId: 'card_crypto_stage3'
        }
      ]
    }
  },
  {
    id: 'card_crypto_stage3',
    kind: 'delayed_payoff',
    consequenceOf: 'КРИПТО-ЗИМА',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['economy', 'scandal'],
    prompt:
      '«После обвала крипты майнеры распродают видеокарты на вес! Выкупим их для госуслуг или спишем потери?»',
    weight: 10,
    left: {
      label: 'Скупить карты для своих ИИ!',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 10, economy: -10 }, ignoreScaling: true }]
    },
    right: {
      label: 'Пусть рынок сам разгребает',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: -8, public: -6, security: 6 }, ignoreScaling: true }]
    }
  },

  // === ВЕТКА 8: НЕЙРО-СУД (2 ЭТАПА) ===
  {
    id: 'card_ai_court_stage1',
    kind: 'delayed_payoff',
    consequenceOf: 'НЕЙРО-СУД',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['ai', 'security', 'scandal'],
    prompt:
      '«Нейро-судья выписал штраф… сам себе за медленный ответ, а заодно амнистировал всех владельцев мопсов!»',
    weight: 10,
    left: {
      label: 'Откатить обновление до суда',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { security: 8, tech: -10, public: -4 }, ignoreScaling: true }]
    },
    right: {
      label: 'Мопсы свободны! Чиним промпт',
      tone: 'tech',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { public: 8, tech: 4, security: -10 }, ignoreScaling: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ai_court_2',
          delayTurns: 4,
          priority: 75,
          tags: ['ai', 'media'],
          tickerStages: ['Владельцы мопсов организовали парад благодарности!'],
          payloadCardId: 'card_ai_court_stage2'
        }
      ]
    }
  },
  {
    id: 'card_ai_court_stage2',
    kind: 'delayed_payoff',
    consequenceOf: 'ПРОМПТ НЕЙРО-СУДА',
    characterId: 'char_sammy_oracle',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['ai', 'economy'],
    prompt:
      '«Патч готов! Теперь Нейро-Суд экономит миллиарды и даже цитирует Пушкина в приговорах. Делаем его главным?»',
    weight: 10,
    left: {
      label: 'Оставить только для штрафов',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { economy: 6, security: 4, tech: -8 }, ignoreScaling: true }]
    },
    right: {
      label: 'Даёшь полную ИИ-юстицию!',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 8, economy: 6, security: -12 }, ignoreScaling: true }]
    }
  },

  // === ВЕТКА 9: ЕДИНОЕ СУПЕР-АПП (2 ЭТАПА) ===
  {
    id: 'card_superapp_stage1',
    kind: 'delayed_payoff',
    consequenceOf: 'ЕДИНОЕ СУПЕР-АПП',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'scandal'],
    prompt:
      '«Утром упал сервер Супер-Аппа: люди не могут ни открыть домофон, ни заказать хлеб, ни проверить очередь к врачу!»',
    weight: 10,
    left: {
      label: 'Разделить сервисы обратно',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 6, public: 6, security: -10 }, ignoreScaling: true }]
    },
    right: {
      label: 'Держать всё в одном окне!',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 8, tech: -12, public: -8 }, ignoreScaling: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_superapp_2',
          delayTurns: 4,
          priority: 75,
          tags: ['tech', 'protest'],
          tickerStages: ['Граждане приносят в мэрию бумажные ключи от домофонов…'],
          payloadCardId: 'card_superapp_stage2'
        }
      ]
    }
  },
  {
    id: 'card_superapp_stage2',
    kind: 'delayed_payoff',
    consequenceOf: 'МОНОПОЛИЯ СУПЕР-АПП',
    characterId: 'char_ekaterina_censor',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['security', 'tech'],
    prompt:
      '«Сбой починили, зато теперь весь трафик проходит через один дата-центр. Одобрить платный VIP-вход без очереди?»',
    weight: 10,
    left: {
      label: 'Никаких платных очередей!',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 10, economy: -6 }, ignoreScaling: true }]
    },
    right: {
      label: 'VIP-подписка «Гражданин+»!',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 12, public: -12 }, ignoreScaling: true }]
    }
  },

  // === ВЕТКА 10: АРКТИЧЕСКИЙ МЕГАПОРТ (2 ЭТАПА) ===
  {
    id: 'card_wei_port_stage1',
    kind: 'delayed_payoff',
    consequenceOf: 'МЕГАПОРТ «ПОРТ-99»',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['foreign', 'security'],
    prompt:
      '«В арктическом порту уже больше восточных контейнеров, чем наших ледоколов. Таможню просят перевести на их софт!»',
    weight: 10,
    left: {
      label: 'Таможня — только наш софт!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 8, economy: -6, tech: -4 }, ignoreScaling: true }]
    },
    right: {
      label: 'Объединить системы ради оборота',
      tone: 'diplomatic',
      emotion: 'neutral',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 4, security: -10 }, ignoreScaling: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_wei_port_2',
          delayTurns: 4,
          priority: 75,
          tags: ['foreign', 'economy'],
          tickerStages: ['Грузооборот в Арктике побил рекорд столетия!'],
          payloadCardId: 'card_wei_port_stage2'
        }
      ]
    }
  },
  {
    id: 'card_wei_port_stage2',
    kind: 'delayed_payoff',
    consequenceOf: 'АРКТИЧЕСКИЙ КОРИДОР',
    characterId: 'char_chairman_wei',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['foreign', 'economy', 'trade'],
    prompt:
      '«Торговый маршрут приносит золотые реки. Выкупим контрольный пакет или делим прибыль ещё сто лет?»',
    weight: 10,
    left: {
      label: 'Выкупить контроль обратно',
      tone: 'hawk',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { security: 10, economy: -10 }, ignoreScaling: true }]
    },
    right: {
      label: 'Продлить выгодный союз',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 10, tech: 4, security: -10 }, ignoreScaling: true }]
    }
  },

  // === ВЕТКА 11: КОСМИЧЕСКИЙ ЛИФТ (2 ЭТАПА) ===
  {
    id: 'card_space_lift_stage1',
    kind: 'delayed_payoff',
    consequenceOf: 'КОСМИЧЕСКИЙ ЛИФТ',
    characterId: 'char_marcus_x',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'economy'],
    prompt:
      '«Кабина Космического Лифта поднялась на 30 км! Там шикарный вид и слабый сигнал. Вкладываемся в финал?»',
    weight: 10,
    left: {
      label: 'Остановиться на аттракционе',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 6, public: 6, tech: -8 }, ignoreScaling: true }]
    },
    right: {
      label: 'Тянуть трос до орбиты!',
      tone: 'tech',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { tech: 10, economy: -10 }, ignoreScaling: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_space_lift_2',
          delayTurns: 4,
          priority: 80,
          tags: ['tech'],
          tickerStages: ['Орбитальный лифт готов к первому коммерческому рейсу!'],
          payloadCardId: 'card_space_lift_stage2'
        }
      ]
    }
  },
  {
    id: 'card_space_lift_stage2',
    kind: 'delayed_payoff',
    consequenceOf: 'ОРБИТАЛЬНЫЙ ЛИФТ',
    characterId: 'char_marcus_x',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'economy'],
    prompt:
      '«Лифт работает! Маркус зовёт сделать первый рейс бесплатным для учёных — или продать билеты олигархам?»',
    weight: 10,
    left: {
      label: 'Отправить учёных бесплатно',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 10, public: 6, economy: -12 }, ignoreScaling: true }]
    },
    right: {
      label: 'VIP-билеты по $100 млн!',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 12, public: -10, tech: -4 }, ignoreScaling: true }]
    }
  }
];
