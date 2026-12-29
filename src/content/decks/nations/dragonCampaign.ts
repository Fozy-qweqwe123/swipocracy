import type { Card } from '../../../engine/types';

/**
 * Эксклюзивная кампания для фракции «Восточный Техно-Дракон» (nation_east_dragon).
 * 12 независимых событий (01–12) + 4-карточная фирменная арка «Нефритовый Мегапорт 2040» (13–16).
 */
export const DRAGON_CAMPAIGN_CARDS: Card[] = [
  // === 12 НЕЗАВИСИМЫХ КАРТ КАМПАНИИ (01–12) ===
  {
    id: 'card_nat_dragon_01',
    kind: 'story',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    tags: ['dragon', 'tech', 'economy', 'plan'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Госплан принёс Пятилетку №108 со сроком до 2126 года. В пункте 4 — летающие трамваи и запрет стареть без согласования с министерством.»',
    left: {
      label: 'Растянуть сроки на век вперёд',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: 4, tech: -5, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 },
        { type: 'newsTicker', headline: 'Пятилетка официально объявлена «вековой» — графики перенесли в 22 век.', tone: 'meme' }
      ],
      outcomeTicker: 'Сроки сдвинули за горизонт — чиновники впервые выдохнули.'
    },
    right: {
      label: 'Утвердить и ускорить втрое!',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 10, economy: -8, public: -5 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_ai_ministries', durationOverride: 6 },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: 1 }
      ],
      outcomeTicker: 'Госплан перешёл на нейросети. Стареть теперь разрешено по талонам.'
    }
  },
  {
    id: 'card_nat_dragon_02',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['dragon', 'tech', 'chips', 'economy'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Инженеры клянутся выточить 2-нм чипы на своём станке. Пока выходят 2-метровые плиты — зато на них идеально жарятся пельмени.»',
    left: {
      label: 'Влить триллион в свою фабрику',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 11, security: 6, economy: -10, public: -4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dragon_chip_path', value: 'sovereign' },
        { type: 'newsTicker', headline: 'Нефрит-Сити открыл мегафабрику чипов. Первые 1000 штук — коллекционные.', tone: 'neutral' }
      ]
    },
    right: {
      label: 'Везти станки через пять островов',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 7, tech: 5, security: -8 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_offshore_cushion', durationOverride: 8 },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: -1 }
      ],
      outcomeTicker: 'Серые контейнеры прибыли с маркировкой «овощные тёрки».'
    }
  },
  {
    id: 'card_nat_dragon_03',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['*'],
    tags: ['dragon', 'social_credit', 'media', 'security'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Городской ИИ списал 50 баллов рейтинга мэру за мем с сонной пандой. Теперь ему запрещено покупать лапшу быстрее 15 км/ч!»',
    left: {
      label: 'Помиловать мэра и панду',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, tech: 2, security: -7 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: -1 },
        { type: 'newsTicker', headline: 'Мэра амнистировали: сонные панды признаны культурным наследием.', tone: 'meme' }
      ]
    },
    right: {
      label: 'Ужесточить рейтинг за шутки!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 9, public: -9, economy: 3 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_sovereign_net', durationOverride: 5 },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: 1 }
      ],
      outcomeTicker: 'За каждый лайк без печати теперь снимают скидку на метро.'
    }
  },
  {
    id: 'card_nat_dragon_04',
    kind: 'standard',
    characterId: 'char_marcus_x',
    chapterIds: ['*'],
    tags: ['dragon', 'tech', 'automation', 'public'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«В квартале Нефрит-8 курьеры, дворники и даже голуби заменены дронами. Жители жалуются: дроны слишком вежливо бурят асфальт в 5 утра.»',
    left: {
      label: 'Ввести тихий час для роботов',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -6, tech: -3 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Дроны перешли на шёпот и теперь извиняются перед каждой ямой.', tone: 'meme' }
      ]
    },
    right: {
      label: 'Развернуть рой над всем городом',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 8, security: 6, public: -8, economy: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_drone_shield', durationOverride: 6 }
      ],
      outcomeTicker: 'Небо над столицей жужжит как огромный системный блок.'
    }
  },
  {
    id: 'card_nat_dragon_05',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['dragon', 'transport', 'public', 'economy'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Новый поезд-пуля долетает из Нефрит-Сити до порта за 9 минут! Один минус: пассажиры не успевают доесть лапшу и массово обижаются.»',
    left: {
      label: 'Замедлить рейс ради комфорта',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 9, economy: -4, tech: -5 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_vitalik', delta: 1 },
        { type: 'newsTicker', headline: 'Экспресс замедлили до 450 км/ч — бульон наконец перестал взлетать.', tone: 'meme' }
      ]
    },
    right: {
      label: 'Встроить капсулы с едой на ходу',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 8, economy: 4, public: -4, security: -3 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Маглев подаёт лапшу при перегрузке 1.5G. Туристы визжат от восторга.', tone: 'neutral' }
      ]
    }
  },
  {
    id: 'card_nat_dragon_06',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    tags: ['dragon', 'cable', 'tech', 'security'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Наш океанский кабель к северным портам "случайно" перекусила сытая субмарина с усами. Тянем резервную линию или зовём флот?»',
    left: {
      label: 'Проложить двойной кабель в обход',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 8, economy: -8, security: 3 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_insider_brief', durationOverride: 3 },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 }
      ],
      outcomeTicker: 'Под водой проложен шифрованный контур — трафик снова летит.'
    },
    right: {
      label: 'Послать патрульные подлодки',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 10, economy: -6, public: -5 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Флот взял океанские кабели под охрану. Чайки летают по пропускам.', tone: 'alert' }
      ]
    }
  },
  {
    id: 'card_nat_dragon_07',
    kind: 'standard',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    tags: ['dragon', 'trade', 'foreign', 'economy'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Западный Блок ввёл 245% пошлину на наши электрочайники и плюшевых драконов! Голд звонит: "Отмените — и это будет ВЕЛИКАЯ СДЕЛКА!"»',
    left: {
      label: 'Ввести пошлину на его галстуки',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 8, public: 6, economy: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: -1 },
        { type: 'newsTicker', headline: 'Ответный тариф на красные галстуки обвалил аукционы Голд-Харбора.', tone: 'meme' }
      ]
    },
    right: {
      label: 'Обменять чайники на транзит',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: -5, security: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_trade_corridor', durationOverride: 6 },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 }
      ],
      outcomeTicker: 'Сделка века подписана: драконы едут без пошлин в обмен на скидку.'
    }
  },
  {
    id: 'card_nat_dragon_08',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['*'],
    tags: ['dragon', 'eco', 'public', 'media'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Чип-фабрики покрасили закат в цвет "кибер-персик"! Блогеры в восторге, но врачи просят раздать противогазы с неоновой подсветкой.»',
    left: {
      label: 'Включить эко-налог и фильтры',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -8, tech: 3 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_green_tax', durationOverride: 6 },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 1 }
      ],
      outcomeTicker: 'Заводам надели фильтры — небо посветлело, казна нахмурилась.'
    },
    right: {
      label: 'Объявить смог «модным фильтром»',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 9, public: -9, security: -3 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_media_fog', durationOverride: 4 },
        { type: 'newsTicker', headline: 'Минприроды назвало туман «премиальным ретро-градиентом».', tone: 'meme' }
      ]
    }
  },
  {
    id: 'card_nat_dragon_09',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['dragon', 'economy', 'megacity', 'tech'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Построили 40 умных небоскрёбов для роботов, а роботы ушли в облако! Пустые башни жрут бюджет и печально гудят на ветру.»',
    left: {
      label: 'Сдать башни под дата-центры',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 9, economy: 6, public: -7, security: -3 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Стеклянные башни заполнились серверами и греют район вместо батарей.', tone: 'neutral' }
      ]
    },
    right: {
      label: 'Заселить людей с базовым доходом',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: -9, security: 2 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_ubi', durationOverride: 5 },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: -1 }
      ],
      outcomeTicker: 'В умных башнях наконец завелись котики и ипотечники.'
    }
  },
  {
    id: 'card_nat_dragon_10',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    tags: ['dragon', 'media', 'economy', 'automation'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Робозавод скучает без зрителей! Зовут меня вести суточный аукцион электрокаров с золотой цепью и фейерверками прямо в цеху.»',
    left: {
      label: 'Продать всю партию на стриме!',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, public: 6, security: -7, tech: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_bot_farm', durationOverride: 5 },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: 1 }
      ],
      outcomeTicker: 'За ночь раскупили все электрокары — включая тот, на котором ехал Лям.'
    },
    right: {
      label: 'Беречь строгий имидж корпорации',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 7, tech: 4, public: -6, economy: -4 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'Завод выпустил строгий отчёт в PDF. Его дочитали два робота.', tone: 'meme' }
      ]
    }
  },
  {
    id: 'card_nat_dragon_11',
    kind: 'standard',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['dragon', 'military', 'security', 'tech'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Генералы хотят пустить по площади шагающих мехов! Батареи держат ровно 4 минуты, зато топот слышно даже на соседнем материке.»',
    left: {
      label: 'Вывести мехов на главный парад!',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 10, public: 5, economy: -9, tech: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_war_economy', durationOverride: 5 },
        { type: 'newsTicker', headline: 'Мехи прошли 300 метров и торжественно попросили розетку.', tone: 'meme' }
      ]
    },
    right: {
      label: 'Тихо вернуть мехов в цех',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { tech: 8, economy: 4, security: -7 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -1 }
      ],
      outcomeTicker: 'Генералы бурчат, зато батарейки переделают до зимы.'
    }
  },
  {
    id: 'card_nat_dragon_12',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['*'],
    tags: ['dragon', 'design', 'megacity', 'media'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Перестроим Нефрит-Сити в фрактальный QR-город! Любой прохожий из космоса сможет навести камеру и сразу открыть сайт госуслуг.»',
    left: {
      label: 'Оставить старые пагоды и неон',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 7, security: 4, tech: -5, economy: -3 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: -1 }
      ],
      outcomeTicker: 'Нефрит-Сити сохранил душу — туристы благодарно фотографируют мосты.'
    },
    right: {
      label: 'Утвердить QR-генплан столицы!',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 9, economy: -8, public: -6, security: 4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: 1 },
        { type: 'newsTicker', headline: 'Жители заблудились в новом районе, но случайно оплатили ЖКХ.', tone: 'meme' }
      ]
    }
  },

  // === ФИРМЕННАЯ 4-КАРТОЧНАЯ АРКА: «НЕФРИТОВЫЙ МЕГАПОРТ 2040» (13–16) ===
  {
    id: 'card_nat_dragon_13',
    kind: 'story',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    tags: ['dragon', 'megaport', 'economy', 'trade'],
    conditions: [{ type: 'nation', nationId: 'nation_east_dragon' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Товарищ, залив ждёт! Запускаем Мегапорт-2040: беспилотные краны, квантовая таможня и нуль выходных. Строим крепость или витрину мира?»',
    left: {
      label: 'Закрытый военно-морской хаб',
      tone: 'hawk',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 8, tech: 4, economy: -6, public: -3 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dragon_megaport_mode', value: 'naval' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dragon_megaport_2',
          delayTurns: 3,
          priority: 90,
          tags: ['dragon', 'megaport'],
          tickerStages: [
            'Сваи Мегапорта-2040 уходят в залив под марш кранов.',
            'ОТЧЁТ: беспилотные краны выходят на первую смену!'
          ],
          payloadCardId: 'card_nat_dragon_14'
        }
      ],
      outcomeTicker: 'Периметр Мегапорта-2040 закрыли радарами. Чайки в шоке.'
    },
    right: {
      label: 'Открытый мировой торговый узел',
      tone: 'diplomatic',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 4, security: -5, public: -2 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dragon_megaport_mode', value: 'trade' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dragon_megaport_2',
          delayTurns: 3,
          priority: 90,
          tags: ['dragon', 'megaport'],
          tickerStages: [
            'Судоходные гиганты занимают очередь к Мегапорту-2040.',
            'ОТЧЁТ: беспилотные краны выходят на первую смену!'
          ],
          payloadCardId: 'card_nat_dragon_14'
        }
      ],
      outcomeTicker: 'Предзаказы на причалы раскупили на десять лет вперёд.'
    }
  },
  {
    id: 'card_nat_dragon_14',
    kind: 'delayed_payoff',
    consequenceOf: 'МЕГАПОРТ 2040',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['dragon', 'megaport', 'ai', 'tech'],
    oncePerRun: true,
    weight: 0,
    prompt:
      '«Краны Мегапорта-2040 оптимизировали склад и за ночь пересортировали 8000 контейнеров по цвету и настроению! Таможня пьёт корвалол.»',
    left: {
      label: 'Вернуть людей за пульты кранов',
      tone: 'populist',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { public: 8, security: 5, economy: -7, tech: -5 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'dragon_megaport_ai', value: 'manual' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dragon_megaport_3',
          delayTurns: 3,
          priority: 92,
          tags: ['dragon', 'megaport'],
          tickerStages: [
            'Операторы вручную ищут пропавшие контейнеры с лимонами.',
            'ТРЕВОГА: на внешнем рейде Мегапорта появились чужие корабли!'
          ],
          payloadCardId: 'card_nat_dragon_15'
        }
      ],
      outcomeTicker: 'Порт притормозил, зато контейнеры больше не спорят с логистами.'
    },
    right: {
      label: 'Пусть ИИ оптимизирует дальше!',
      tone: 'tech',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { tech: 9, economy: 6, public: -8, security: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_ai_ministries', durationOverride: 5 },
        { type: 'setFlag', flag: 'dragon_megaport_ai', value: 'auto' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dragon_megaport_3',
          delayTurns: 3,
          priority: 92,
          tags: ['dragon', 'megaport'],
          tickerStages: [
            'ИИ Мегапорта-2040 ускорил погрузку втрое — мир завидует.',
            'ТРЕВОГА: на внешнем рейде Мегапорта появились чужие корабли!'
          ],
          payloadCardId: 'card_nat_dragon_15'
        }
      ],
      outcomeTicker: 'Скорость погрузки побила рекорд — теперь ждём реакции соседей.'
    }
  },
  {
    id: 'card_nat_dragon_15',
    kind: 'delayed_payoff',
    consequenceOf: 'МЕГАПОРТ 2040',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    tags: ['dragon', 'megaport', 'foreign', 'security'],
    oncePerRun: true,
    weight: 0,
    prompt:
      '«Наш флот встал у входа в ваш Мегапорт-2040 ради "прозрачного досмотра"! Полтысячи контейнеров с чипами греются на солнышке.»',
    left: {
      label: 'Выслать эскорт и прорвать рейд',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 10, tech: 3, economy: -9, public: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_drone_shield', durationOverride: 5 },
        { type: 'setFlag', flag: 'dragon_megaport_standoff', value: 'force' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dragon_megaport_4',
          delayTurns: 3,
          priority: 95,
          tags: ['dragon', 'megaport'],
          tickerStages: [
            'Катера разошлись в паре кабельтовых от входа в бухту.',
            'ФИНАЛ: Нефритовый Мегапорт-2040 готов к главному открытию!'
          ],
          payloadCardId: 'card_nat_dragon_16'
        }
      ],
      outcomeTicker: 'Блокаду сдвинули силой — акции страховщиков улетели в стратосферу.'
    },
    right: {
      label: 'Обменять досмотр на скидку в порту',
      tone: 'diplomatic',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 8, public: 5, security: -8 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_peace_treaty', durationOverride: 5 },
        { type: 'setFlag', flag: 'dragon_megaport_standoff', value: 'deal' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_dragon_megaport_4',
          delayTurns: 3,
          priority: 95,
          tags: ['dragon', 'megaport'],
          tickerStages: [
            'Дипломаты делят слоты разгрузки и спорят о цвете флажков.',
            'ФИНАЛ: Нефритовый Мегапорт-2040 готов к главному открытию!'
          ],
          payloadCardId: 'card_nat_dragon_16'
        }
      ],
      outcomeTicker: 'Инспекторы уплыли довольными — с сувенирами и скидкой 3%.'
    }
  },
  {
    id: 'card_nat_dragon_16',
    kind: 'delayed_payoff',
    consequenceOf: 'МЕГАПОРТ 2040',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    tags: ['dragon', 'megaport', 'finale', 'economy'],
    oncePerRun: true,
    weight: 0,
    prompt:
      '«Нефритовый Мегапорт-2040 готов принять первый миллион контейнеров! Последняя подпись: мировая витрина или стальная цитадель Востока?»',
    left: {
      label: 'Открыть витрину мировой торговли',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 14, public: 8, tech: 6, security: -9 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_trade_corridor', durationOverride: 8 },
        { type: 'addWorldTag', tag: 'jade_megaport_hub', label: 'Нефритовый Мегапорт' },
        { type: 'newsTicker', headline: 'ТРЕНД: Мегапорт-2040 открыт! Каждый третий контейнер мира идёт через Нефрит-Сити.', tone: 'neutral' }
      ],
      outcomeTicker: 'Салют над заливом: Восточный Техно-Дракон стал главным хабом океана.'
    },
    right: {
      label: 'Объявить стальной цитаделью моря',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 14, tech: 8, economy: -7, public: -8 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_defense_pact', durationOverride: 8 },
        { type: 'addWorldTag', tag: 'jade_megaport_fort', label: 'Морская Цитадель' },
        { type: 'newsTicker', headline: 'ТРЕНД: Мегапорт-2040 превращён в крепость — проход к проливу под полным контролем!', tone: 'alert' }
      ],
      outcomeTicker: 'Бетонные причалы ощетинились радарами: спокойствие залива стоит дорого.'
    }
  }
];
