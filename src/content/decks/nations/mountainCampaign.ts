import type { Card } from '../../../engine/types';

export const MOUNTAIN_CAMPAIGN_CARDS: Card[] = [
  // === 12 НЕЗАВИСИМЫХ ВХОДНЫХ КАРТ КАМПАНИИ ГОРНОЙ РЕСПУБЛИКИ (КАВКАЗИЯ) ===
  {
    id: 'card_nat_mountain_01',
    kind: 'story',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'border', 'security', 'tech'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«На заставе у снежного перевала солдаты просят спутниковую тарелку вместо биноклей — иначе не видят ни карту, ни свежие мемы про медведей»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Бинокль, журнал и строгий режим',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, tech: -6, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      outcomeTicker: 'Застава вернулась к бумажным картам — сигналы передают эхом.'
    },
    right: {
      label: 'Поставить тарелку и шифр-канал',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 9, security: 3, economy: -5 }, ignoreScaling: true }
      ],
      outcomeTicker: 'На высоте три тысячи метров наконец ловит служебный чат.'
    }
  },
  {
    id: 'card_nat_mountain_02',
    kind: 'standard',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'economy', 'tech'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Паводок лупит по турбинам нашей горной ГЭС. Банкиры советуют выпустить “гидрооблигации” и надеть брошь в форме плотины»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Выпустить гидрооблигации в народ',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, public: -6, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 1 }
      ],
      outcomeTicker: 'Инвесторы скупают бумаги — вместе с прогнозом осадков.'
    },
    right: {
      label: 'Укрепить бетон и отложить прибыль',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { tech: 6, security: 6, economy: -7 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Инженеры залатали дамбу раньше, чем вода добралась до сметы.'
    }
  },
  {
    id: 'card_nat_mountain_03',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'border', 'economy', 'security'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«По козьей тропе ночью ходят мулы с сыром, запчастями и редким кофе. Пограничники требуют забор, таксисты — долю с поклажи»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Перекрыть тропу колючкой и РЛС',
      tone: 'hawk',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 9, economy: -6, public: -4 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Контрабандисты обиделись, но цены на кофе взлетели до пика.'
    },
    right: {
      label: 'Ввести законный вьючный сбор',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 9, public: 4, security: -7 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_trade_corridor', durationOverride: 6 }
      ],
      outcomeTicker: 'На тропе повесили кассу и табличку “Свежий сыр — по тарифу”.'
    }
  },
  {
    id: 'card_nat_mountain_04',
    kind: 'story',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'public', 'diplomacy'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Совет старейшин Каменного Перевала требует вписать в регламент запрет на переименование ущелий без тоста и согласия семи кланов»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Подписать и поднять рог за мир',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, security: 3, tech: -6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_alisa', delta: 1 }
      ],
      outcomeTicker: 'Кланы рукоплещут: бюрократия теперь измеряется в тостах.'
    },
    right: {
      label: 'Оставить обрядам только портал',
      tone: 'cynical',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { tech: 8, economy: 4, public: -8 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Аксакалы спорят, где в электронном бланке ставить печать рода.'
    }
  },
  {
    id: 'card_nat_mountain_05',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'media', 'security', 'border'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«В аулах ловят южные сериалы и ток-шоу про “их” исконные перевалы. Лига тишины просит срочно накрыть хребет радиоколпаком»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Заглушить чужой луч по горам',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, tech: -5, public: -5 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_media_fog', durationOverride: 4 }
      ],
      outcomeTicker: 'Вместо мелодрам по вечерам показывают снег и прогноз лавин.'
    },
    right: {
      label: 'Снять свой сериал про заставу',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, tech: 3, economy: -6 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Премьера о любви на перевале обогнала соседей по рейтингам.'
    }
  },
  {
    id: 'card_nat_mountain_06',
    kind: 'standard',
    characterId: 'char_freya_nord',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'eco', 'public', 'economy'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Ледник над плотиной темнеет от щебёночного карьера. Экологи привезли плакаты и требуют спасти горную форель от прогресса»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Заморозить карьер и ввести сбор',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 9, tech: 3, economy: -7 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_green_tax', durationOverride: 6 }
      ],
      outcomeTicker: 'Вода снова прозрачная — форель даёт одобрительное интервью.'
    },
    right: {
      label: 'Копать дальше: щебень кормит',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, security: 2, public: -8 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Тоннель строится быстрее, но воздух пахнет свежим скандалом.'
    }
  },
  {
    id: 'card_nat_mountain_07',
    kind: 'story',
    characterId: 'char_marcus_x',
    substituteCharacterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'tech', 'economy', 'public'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Маркус хочет построить космопорт на нашем плато: меньше гравитация, дешевле пуск, в подарок — селфи ракеты на фоне орлов»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Отдать плато под пусковой стол',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 11, economy: 6, public: -9, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 }
      ],
      outcomeTicker: 'Овцы в шоке, зато у Республики появилась своя орбита.'
    },
    right: {
      label: 'Беречь пастбища и тишину гор',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 8, security: 4, tech: -6, economy: -3 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Плато осталось тихим: местные благодарят за целый слух.'
    }
  },
  {
    id: 'card_nat_mountain_08',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'media', 'public', 'economy'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Главный дизайнер принёс новый герб Каменного Перевала: острый серый треугольник на бархате. Просит полбюджета на дороги»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Утвердить минимализм и пафос',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 7, security: 3, public: -6, economy: -5 }, ignoreScaling: true }
      ],
      outcomeTicker: 'На указателях красуется треугольник — туристы гадают, где верх.'
    },
    right: {
      label: 'Вернуть орла, горы и кинжал',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, security: 4, tech: -4 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Традиция победила: старый герб снова смотрит грозно.'
    }
  },
  {
    id: 'card_nat_mountain_09',
    kind: 'story',
    characterId: 'char_chairman_wei',
    substituteCharacterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'foreign', 'economy', 'security'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Председатель Вэй готов пробурить тоннель сквозь хребет за год. Мелкий шрифт обещает концессию и сбор с каждой фуры на 30 лет»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Подписать контракт на тоннель',
      tone: 'diplomatic',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 11, tech: 6, security: -9 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ],
      outcomeTicker: 'Проходчики уже жужжат под горой — касса тоже на подходе.'
    },
    right: {
      label: 'Бурить самим в своём темпе',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -7, tech: -3 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      outcomeTicker: 'Стройка идёт медленно, зато ключи от ворот только наши.'
    }
  },
  {
    id: 'card_nat_mountain_10',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'tech', 'security', 'public'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Лавина срезала кабель в трёх ущельях. Шифр предлагает меш-сеть по старым башням, но Совбез требует положить ключи на стол»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Пустить сеть без задних дверей',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 10, public: 5, security: -8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 }
      ],
      outcomeTicker: 'Горные аулы болтают даже в метель — ведомство нервно ищет рубильник.'
    },
    right: {
      label: 'Подчинить ретрансляторы Совбезу',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { security: 9, tech: -6, public: -4 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_sovereign_net', durationOverride: 5 }
      ],
      outcomeTicker: 'Связь восстановлена строго по списку разрешённых фраз.'
    }
  },
  {
    id: 'card_nat_mountain_11',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    substituteCharacterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'media', 'public', 'economy'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Лям просит военный серпантин на выходные под дрифт суперкаров. Обещает донат на ремонт мостов и сто миллионов просмотров»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Открыть трассу для громкого шоу',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 9, economy: 8, security: -8 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'ХИТ: горный серпантин пахнет резиной и аплодисментами!', tone: 'meme' }
      ]
    },
    right: {
      label: 'Оставить дорогу только для БТР',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 7, public: -6, economy: -4 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Колонна прошла тихо — зрители уехали гуглить другой перевал.'
    }
  },
  {
    id: 'card_nat_mountain_12',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    substituteCharacterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'tech', 'security', 'economy'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«ИИ-диспетчер предсказывает сход лавин по свисту ветра. Побочный эффект: сам рассылает заставам советы не спорить о границе»',
    weight: 80,
    oncePerRun: true,
    left: {
      label: 'Встроить нейросеть в штаб ЧС',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 9, security: 5, economy: -5 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_drone_shield', durationOverride: 7 }
      ],
      outcomeTicker: 'Дроны и датчики берегут трассу лучше сонного дежурного.'
    },
    right: {
      label: 'Довериться егерям и рациям',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 6, security: 4, tech: -5, economy: -2 }, ignoreScaling: true }
      ],
      outcomeTicker: 'Старые проводники хвалят тишину без умных уведомлений.'
    }
  },

  // === ФИРМЕННАЯ АРКА ИЗ 4 КАРТ: «КЛЯТВА ПЕРЕВАЛА» (13..16) ===
  {
    id: 'card_nat_mountain_13',
    kind: 'story',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_vladimir_derzhavin',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'border', 'diplomacy', 'security', 'polarizing'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Клятва Перевала: соседи с юга прикрутили шлюз на горной реке — ГЭС теряет напор. Зовём совет кланов или шлём гарнизон к воде?»',
    weight: 80,
    oncePerRun: true,
    urgent: true,
    left: {
      label: 'Созвать совет кланов и послов',
      tone: 'diplomatic',
      emotion: 'neutral',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { public: 6, economy: -4, security: -3 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'calm' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mountain_oath_14',
          delayTurns: 2,
          priority: 85,
          tags: ['mountain', 'border'],
          tickerStages: [
            'Гонцы несут грамоты кланов к южному шлюзу.',
            'МОЛНИЯ: у плотины собрались посредники и караван!'
          ],
          payloadCardId: 'card_nat_mountain_14'
        }
      ],
      outcomeTicker: 'Начаты переговоры у реки — старейшины готовят чай и условия.'
    },
    right: {
      label: 'Выдвинуть гарнизон к шлюзам',
      tone: 'hawk',
      emotion: 'shock',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 8, economy: -6, public: -2 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'warm' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mountain_oath_14',
          delayTurns: 2,
          priority: 85,
          tags: ['mountain', 'border'],
          tickerStages: [
            'БТРы вышли на серпантин к пограничной дамбе.',
            'МОЛНИЯ: напряжение на границе растёт — ждут ответа!'
          ],
          payloadCardId: 'card_nat_mountain_14'
        }
      ],
      outcomeTicker: 'Патрули заняли высоты над шлюзом — эхо грозит бурей.'
    }
  },
  {
    id: 'card_nat_mountain_14',
    kind: 'delayed_payoff',
    consequenceOf: 'КЛЯТВА ПЕРЕВАЛА',
    characterId: 'char_ronald_gold',
    substituteCharacterId: 'char_chairman_wei',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'border', 'economy', 'diplomacy'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Посредники у дамбы предлагают сделку: вода пойдёт в наши турбины, если караваны мулов пойдут через перевал без досмотра»',
    weight: 0,
    oncePerRun: true,
    left: {
      label: 'Открыть коридор взамен на воду',
      tone: 'diplomatic',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 10, public: 4, security: -6 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_trade_corridor', durationOverride: 6 },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'calm' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mountain_oath_15',
          delayTurns: 2,
          priority: 88,
          tags: ['mountain', 'border'],
          tickerStages: [
            'Первый караван с юга поднимается по серпантину.',
            'ТРЕВОГА: в тумане над ущельем вспыхнули огни!'
          ],
          payloadCardId: 'card_nat_mountain_15'
        }
      ],
      outcomeTicker: 'Вода шумит в турбинах, а вьюки идут под прищуром таможни.'
    },
    right: {
      label: 'Закрыть тропу и усилить заслон',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 9, tech: 3, economy: -8 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_defense_pact', durationOverride: 6 },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'warm' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_mountain_oath_15',
          delayTurns: 2,
          priority: 88,
          tags: ['mountain', 'border'],
          tickerStages: [
            'На хребте включили прожекторы и посты наблюдения.',
            'ТРЕВОГА: у дамбы заметили ночные дроны!'
          ],
          payloadCardId: 'card_nat_mountain_15'
        }
      ],
      outcomeTicker: 'Ни один мешок не прошёл без печати — сделка трещит по швам.'
    }
  },
  {
    id: 'card_nat_mountain_15',
    kind: 'delayed_payoff',
    consequenceOf: 'КЛЯТВА ПЕРЕВАЛА',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'border', 'war', 'security', 'diplomacy'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Ночь у ущелья: над плотиной кружат чужие дроны. Старейшины готовы вывести общий патруль — либо объявляем полную готовность»',
    weight: 0,
    oncePerRun: true,
    left: {
      label: 'Общий патруль с аксакалами',
      tone: 'diplomatic',
      emotion: 'approve',
      nextCardId: 'card_nat_mountain_16',
      effects: [
        { type: 'meter', deltas: { public: 8, security: 4, economy: -5 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'calm' }
      ],
      outcomeTicker: 'Две заставы вместе светили фонарями — стрельба отменилась.'
    },
    right: {
      label: 'Полная готовность на хребте',
      tone: 'hawk',
      emotion: 'shock',
      nextCardId: 'card_nat_mountain_16',
      effects: [
        { type: 'meter', deltas: { security: 10, public: -6, economy: -6 }, ignoreScaling: true },
        { type: 'addModifier', modifierId: 'mod_martial_law', durationOverride: 5 },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'war' }
      ],
      outcomeTicker: 'Сирена разбудила весь хребет — граница замерла перед рассветом.'
    }
  },
  {
    id: 'card_nat_mountain_16',
    kind: 'delayed_payoff',
    consequenceOf: 'КЛЯТВА ПЕРЕВАЛА',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['mountain', 'nation_mountain', 'border', 'diplomacy', 'security', 'public'],
    conditions: [{ type: 'nation', nationId: 'nation_mountain' }],
    prompt:
      '«Рассвет над Каменным Перевалом: турбины поют, споры стихли. Какую клятву выбить на граните у главной заставы?»',
    weight: 0,
    oncePerRun: true,
    left: {
      label: 'Выбить “Договор Вершин”',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: 8, security: -4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'MOUNTAIN_STABLE', value: true },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'calm' },
        { type: 'addModifier', modifierId: 'mod_peace_treaty', durationOverride: 8 },
        { type: 'addWorldTag', tag: 'mountain_oath', label: 'КЛЯТВА ПЕРЕВАЛА' },
        {
          type: 'newsTicker',
          headline: 'Клятва Перевала скреплена миром: Кавказия открывает торговые врата!',
          tone: 'neutral'
        }
      ],
      outcomeTicker: 'Флаги обоих берегов реют рядом над спокойной рекой.'
    },
    right: {
      label: 'Утвердить “Железный Замок”',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 12, tech: 5, public: -4, economy: -4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'MOUNTAIN_STABLE', value: true },
        { type: 'setFlag', flag: 'BORDER_TENSION', value: 'warm' },
        { type: 'addModifier', modifierId: 'mod_drone_shield', durationOverride: 8 },
        { type: 'addWorldTag', tag: 'iron_pass', label: 'ЖЕЛЕЗНЫЙ ПЕРЕВАЛ' },
        {
          type: 'newsTicker',
          headline: 'Каменный Перевал стал неприступной крепостью — граница на замке!',
          tone: 'alert'
        }
      ],
      outcomeTicker: 'Гранитная плита и купол дронов берегут наш покой на годы.'
    }
  }
];
