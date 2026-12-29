import type { Card } from '../../../engine/types';

/**
 * Эксклюзивная кампания для Степного Союза (Алатау) (`nation_steppe`).
 * 12 независимых карточек (01..12) + 4-карточная фирменная арка «Великий Транзитный Коридор» (13..16),
 * завязывающая и развязывающая флаги `STEPPE_RIVALRY` и `ENERGY_BRIDGE`.
 */
export const STEPPE_CAMPAIGN_CARDS: Card[] = [
  // === 12 НЕЗАВИСИМЫХ КАРТ КАМПАНИИ (01..12) ===
  {
    id: 'card_nat_steppe_01',
    kind: 'story',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['economy', 'steppe', 'fund'],
    prompt:
      '«Фонд будущих поколений пухнет от нефти. Депутаты требуют золотой памятник рынку в центре Алатау — я советую спрятать всё в облигации»',
    left: {
      label: 'Поставить золотой монумент',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -9 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: -1 }
      ],
      outcomeTicker: 'В Алатау открыли статую невидимой руки — туристы в восторге, Эльвира морщится.'
    },
    right: {
      label: 'В кубышку и резервный фонд',
      tone: 'cynical',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 9, public: -10 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_offshore_cushion', durationOverride: 10 },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 1 }
      ],
      outcomeTicker: 'Фонд будущих поколений заперт на три замка — бюджет спит спокойно.'
    }
  },
  {
    id: 'card_nat_steppe_02',
    kind: 'story',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['economy', 'tech', 'steppe', 'rare_earths'],
    prompt:
      '«Под степью нашли залежи лития и редких земель. Председатель Вэй прислал кредит, экскаваторы и договор на 99 лет мелким иероглифом»',
    left: {
      label: 'Добывать самим, пусть дольше',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 6, tech: 4, economy: -11 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: -1 }
      ],
      outcomeTicker: 'Алатау строит собственный ГОК по литию — дороже, зато без мелкого шрифта.'
    },
    right: {
      label: 'Подписать концессию на 99 лет',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 10, tech: 4, security: -9, public: -6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ],
      outcomeTicker: 'Экскаваторы Вэя вгрызлись в степь — валюта течёт, местные считают грузовики.'
    }
  },
  {
    id: 'card_nat_steppe_03',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['steppe', 'transit', 'street'],
    prompt:
      '«Начальник депо просит вагон с кумысом и Wi-Fi в каждый грузовой состав. Иначе, говорит, машинисты уйдут гонять на верблюдах»',
    left: {
      label: 'Только уголь, рельсы и план',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 7, security: 4, public: -12 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Кумыс отменили ради графика — составы едут строго, но без души.'
    },
    right: {
      label: 'Запустить «Кумыс-Экспресс»!',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 7, economy: -10, tech: 4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_vitalik', delta: 1 }
      ],
      outcomeTicker: '«Кумыс-Экспресс» стал хитом соцсетей — билеты раскупили до осени!'
    }
  },
  {
    id: 'card_nat_steppe_04',
    kind: 'story',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['diplomacy', 'economy', 'steppe', 'transit'],
    prompt:
      '«Голд требует скидку 40% за прогон контейнеров через Алатау. Грозит обложить пошлиной даже наш степной ветер»',
    left: {
      label: 'Удвоить тариф за наглость',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 5, public: 4, economy: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: -1 }
      ],
      outcomeTicker: 'Таможня Алатау подняла шлагбаум-сюрприз — Голд негодует в прямом эфире.'
    },
    right: {
      label: 'Дать скидку ради оборота',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 9, public: -6, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 }
      ],
      outcomeTicker: 'Контейнеры Западного Блока хлынули в степь со скидкой «для друзей».'
    }
  },
  {
    id: 'card_nat_steppe_05',
    kind: 'story',
    characterId: 'char_marcus_x',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['tech', 'steppe', 'media'],
    prompt:
      '«Маркус Икс просит кусок голой степи под космодром „Степь-Х“. Обещает быстрый интернет и запуск плюшевого скакуна на орбиту»',
    left: {
      label: 'Поберечь пастбища от ракет',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 5, security: 4, tech: -10 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Пастбища остались чабанам, а ракету Маркус покатит на другую равнину.'
    },
    right: {
      label: 'Отдать полигон под «Степь-Х»',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 7, economy: 5, public: -8, security: -5 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 }
      ],
      outcomeTicker: 'Над барханами прогремел старт — интернет летает, коровы в шоке.'
    }
  },
  {
    id: 'card_nat_steppe_06',
    kind: 'standard',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['security', 'steppe', 'transit'],
    prompt:
      '«На глухом перегоне за ночь исчезли два вагона меди и один тепловоз. Свидетель — суслик, но он не даёт показаний»',
    left: {
      label: 'Купить страховку и дронов',
      tone: 'tech',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { tech: 4, security: 4, economy: -9 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_drone_shield', durationOverride: 7 }
      ],
      outcomeTicker: 'Над степными путями дежурят дроны — даже суслики под присмотром.'
    },
    right: {
      label: 'Пустить бронепоезд по ветке',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 8, public: -5, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      outcomeTicker: 'Медь больше не теряется: бронепоезд Громова слышно за три района.'
    }
  },
  {
    id: 'card_nat_steppe_07',
    kind: 'story',
    characterId: 'char_freya_nord',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['eco', 'steppe', 'street'],
    prompt:
      '«Пыльная буря накрыла магистраль! Фрейя приковала себя к вентилю нефтекачки и требует вернуть воду в обмелевший степной канал»',
    left: {
      label: 'Качать план до квартала',
      tone: 'cynical',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 9, public: -10 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: -1 }
      ],
      outcomeTicker: 'Квартальный план спасён, но кадры с сухой рекой крутят по всему миру.'
    },
    right: {
      label: 'Ввести эко-сбор и пустить воду',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 7, economy: -8 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_green_tax', durationOverride: 6 },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 1 }
      ],
      outcomeTicker: 'В канал вернулась вода — Фрейя отстегнула замок, бизнес подсчитывает сбор.'
    }
  },
  {
    id: 'card_nat_steppe_08',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['tech', 'economy', 'steppe'],
    prompt:
      '«У газовых факелов вырос посёлок крипто-юрт. Майнеры жгут попутный газ и готовы платить налог прямо в биткоинах»',
    left: {
      label: 'Прикрутить вентиль и опечатать',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: 4, tech: -7, economy: -4 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Крипто-юрты свернули провода — свет вернулся в районный клуб.'
    },
    right: {
      label: 'Узаконить и стричь комиссию',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 7, tech: 5, security: -8, public: -5 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 }
      ],
      outcomeTicker: 'Факелы работают на блокчейн — Алатау неофициально зовут «Степной Хеш».'
    }
  },
  {
    id: 'card_nat_steppe_09',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['media', 'steppe', 'scandal'],
    prompt:
      '«Михаил Лям снимает шоу „Автостоп по трубе“: показывает, как дальнобойщики часами ждут печать на посту, и собирает миллионы просмотров»',
    left: {
      label: 'Забанить съёмочную группу',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -7 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_media_fog', durationOverride: 3 }
      ],
      outcomeTicker: 'Камеру отобрали, но ролик про запрет собрал вдвое больше просмотров.'
    },
    right: {
      label: 'Провести пиар-гонку по таможне',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 7, economy: -4, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: 1 }
      ],
      outcomeTicker: 'Лям отснял ускоренный пост — очередь смеётся, казна оплатила декорации.'
    }
  },
  {
    id: 'card_nat_steppe_10',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['media', 'steppe', 'economy'],
    prompt:
      '«Я перекрашу все верстовые столбы и локомотивы Алатау в смелый синий квадрат. Смета скромная — полбюджета на краску»',
    left: {
      label: 'Оставить родную охру степи',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 6, public: 4, tech: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: -1 }
      ],
      outcomeTicker: 'Столбы остались старыми — Артём назвал решение «визуальным застоем».'
    },
    right: {
      label: 'Перекрасить магистраль в тренд!',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 4, economy: -11 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: 1 }
      ],
      outcomeTicker: 'Поезда Алатау теперь видны из космоса — эстетика на все деньги.'
    }
  },
  {
    id: 'card_nat_steppe_11',
    kind: 'story',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['tech', 'ai', 'steppe', 'transit'],
    prompt:
      '«Отдайте моей нейросети все стрелки и графики караванов. Обещаю ноль пробок и три процента шанса, что поезд сам уедет в порт»',
    left: {
      label: 'Диспетчер с рацией надёжнее',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 5, public: 4, tech: -11 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Стрелки переводят вручную — медленнее, зато вагоны знают свой адрес.'
    },
    right: {
      label: 'Врубить ИИ на всей магистрали',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 6, economy: 5, security: -12 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_ai_ministries', durationOverride: 8 },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: 1 }
      ],
      outcomeTicker: 'Нейро-диспетчер разогнал грузопоток — машинисты учатся здороваться с ботом.'
    }
  },
  {
    id: 'card_nat_steppe_12',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['security', 'media', 'steppe', 'transit'],
    prompt:
      '«На границе стоит эшелон с комиксами, смарт-колонками и учебником экономики. Вдруг там вредные мемы? Вскрываем каждый ящик?»',
    left: {
      label: 'Штамповать всё красной печатью',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -5, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: 1 }
      ],
      outcomeTicker: 'Комиксы проверяют поглавно — транзит встал, зато мысли чистые.'
    },
    right: {
      label: 'Пропустить за пошлину без чтения',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 7, public: 4, security: -12 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: -1 }
      ],
      outcomeTicker: 'Эшелон умчался в столицу — казна довольна, Екатерина пишет служебку.'
    }
  },

  // === ФИРМЕННАЯ 4-КАРТОЧНАЯ АРКА «ВЕЛИКИЙ ТРАНЗИТНЫЙ КОРИДОР» (13..16) ===
  {
    id: 'card_nat_steppe_13',
    kind: 'story',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    conditions: [{ type: 'nation', nationId: 'nation_steppe' }],
    oncePerRun: true,
    weight: 80,
    tags: ['steppe', 'transit', 'diplomacy', 'economy'],
    prompt:
      '«Великий Транзитный Коридор готов к стройке! Через Алатау пойдут рельсы, газ и кабель „Восток–Запад“. С кем делим главный вентиль?»',
    left: {
      label: 'Тянуть свою ветку без партнёров',
      tone: 'hawk',
      emotion: 'neutral',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 5, economy: -10, public: 4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'STEPPE_RIVALRY', value: true },
        { type: 'addModifier', modifierId: 'mod_trade_corridor', durationOverride: 8 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_steppe_corridor_2',
          delayTurns: 2,
          priority: 92,
          tags: ['steppe', 'transit'],
          tickerStages: [
            'Степные бульдозеры вышли на нулевой километр Коридора…',
            'У Алатау сошлись споры о трубе и энергомосте!'
          ],
          payloadCardId: 'card_nat_steppe_14'
        }
      ],
      outcomeTicker: 'Алатау строит коридор в одиночку — соседи прищурились на тарифы.'
    },
    right: {
      label: 'Открыть общий коридор с трубой',
      tone: 'diplomatic',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 8, tech: 4, security: -12 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'ENERGY_BRIDGE', value: true },
        { type: 'addModifier', modifierId: 'mod_trade_corridor', durationOverride: 8 },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_steppe_corridor_2',
          delayTurns: 2,
          priority: 92,
          tags: ['steppe', 'transit'],
          tickerStages: [
            'Инженеры соседей стыкуют кабель и газовую ветку в степи…',
            'Готов спор о главном рубильнике энергомоста!'
          ],
          payloadCardId: 'card_nat_steppe_14'
        }
      ],
      outcomeTicker: 'Дан старт энергомосту и общему транзиту через степь!'
    }
  },
  {
    id: 'card_nat_steppe_14',
    kind: 'delayed_payoff',
    consequenceOf: 'СТЕПНОЙ ТРАНЗИТ',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['*'],
    oncePerRun: true,
    weight: 0,
    tags: ['steppe', 'transit', 'energy', 'diplomacy'],
    prompt:
      '«Энергомост подошёл к границе Алатау. Столицы спорят, в чьём кабинете будет стоять главный рубильник газа и высокого напряжения»',
    left: {
      label: 'Рубильник только в Алатау!',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 6, economy: -10, public: 4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'STEPPE_RIVALRY', value: true },
        {
          type: 'scheduleEvent',
          eventId: 'evt_steppe_corridor_3',
          delayTurns: 3,
          priority: 94,
          tags: ['steppe', 'transit', 'economy'],
          tickerStages: [
            'Соседи считают ответные пошлины из-за степного рубильника…',
            'Вспыхнула тарифная дуэль на Великом Транзите!'
          ],
          payloadCardId: 'card_nat_steppe_15'
        }
      ],
      outcomeTicker: 'Задвижка осталась у Алатау — конкуренты готовят обходной маршрут.'
    },
    right: {
      label: 'Замкнуть общий энергомост',
      tone: 'diplomatic',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 7, tech: 4, security: -12 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'ENERGY_BRIDGE', value: true },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_steppe_corridor_3',
          delayTurns: 3,
          priority: 94,
          tags: ['steppe', 'transit', 'economy'],
          tickerStages: [
            'По энергомосту пошёл первый ток — но соседи спорят за квоты…',
            'Срочный торг по транзитным ставкам Алатау!'
          ],
          payloadCardId: 'card_nat_steppe_15'
        }
      ],
      outcomeTicker: 'Единый энергомост заработал — пора делить прибыль от караванов.'
    }
  },
  {
    id: 'card_nat_steppe_15',
    kind: 'delayed_payoff',
    consequenceOf: 'СТЕПНОЙ ТРАНЗИТ',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    oncePerRun: true,
    weight: 0,
    tags: ['steppe', 'transit', 'rivalry', 'economy'],
    prompt:
      '«Соперничество в степи достигло пика! Конкуренты режут ставки вдвое и пугают трейдеров, что уведут караваны мимо Алатау»',
    left: {
      label: 'Жёсткий транзит-ультиматум',
      tone: 'hawk',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 5, public: 4, economy: -10 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_insider_brief', durationOverride: 3 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_steppe_corridor_4',
          delayTurns: 3,
          priority: 96,
          tags: ['steppe', 'transit'],
          tickerStages: [
            'Трейдеры замерли: блеф или новый порядок на степном пути?',
            'Великий Транзитный Коридор выходит на финал!'
          ],
          payloadCardId: 'card_nat_steppe_16'
        }
      ],
      outcomeTicker: 'Ставки подняты до потолка — развязка по коридору уже на подходе.'
    },
    right: {
      label: 'Снять спор долей в транзите',
      tone: 'diplomatic',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 7, public: 4, security: -12 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'STEPPE_RIVALRY', value: false },
        { type: 'addModifier', modifierId: 'mod_peace_treaty', durationOverride: 6 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_steppe_corridor_4',
          delayTurns: 3,
          priority: 96,
          tags: ['steppe', 'transit'],
          tickerStages: [
            'Демпинговая война в степи затихает — эшелоны идут подряд…',
            'Финальное открытие Великого Транзитного Коридора!'
          ],
          payloadCardId: 'card_nat_steppe_16'
        }
      ],
      outcomeTicker: 'Соперничество погашено пакетом акций — составы вернулись в Алатау.'
    }
  },
  {
    id: 'card_nat_steppe_16',
    kind: 'delayed_payoff',
    consequenceOf: 'СТЕПНОЙ ТРАНЗИТ',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    oncePerRun: true,
    weight: 0,
    tags: ['steppe', 'transit', 'fund', 'victory'],
    prompt:
      '«Коридор гудит, энергомост греет полконтинента, пошлины бьют рекорды. Куда направить сверхприбыль Золотого узла Алатау?»',
    left: {
      label: 'Запереть в Суверенном фонде',
      tone: 'cynical',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 11, security: 4, public: -12 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'STEPPE_RIVALRY', value: false },
        { type: 'addModifier', modifierId: 'mod_offshore_cushion', durationOverride: 10 },
        { type: 'addWorldTag', tag: 'steppe_sovereign_fund', label: 'Золотой фонд Алатау' },
        {
          type: 'newsTicker',
          headline: 'Степной Союз закрыл арку Коридора: Суверенный фонд Алатау полон золота!',
          tone: 'neutral'
        }
      ],
      outcomeTicker: 'Подушка безопасности на десятилетие вперёд — народ бурчит, но казна гранитна.'
    },
    right: {
      label: 'Раздать дивиденды и газ людям',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 8, tech: 4, economy: -12 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'STEPPE_RIVALRY', value: false },
        { type: 'setFlag', flag: 'ENERGY_BRIDGE', value: true },
        { type: 'addModifier', modifierId: 'mod_ubi', durationOverride: 6 },
        { type: 'addWorldTag', tag: 'steppe_great_corridor', label: 'Великий Транзит' },
        {
          type: 'newsTicker',
          headline: 'Алатау делит доходы от энергомоста и Коридора напрямую с гражданами!',
          tone: 'meme'
        }
      ],
      outcomeTicker: 'Ликование в степи: каждый житель получил долю с транзитного поезда!'
    }
  }
];
