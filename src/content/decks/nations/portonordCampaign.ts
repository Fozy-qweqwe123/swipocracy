import type { Card } from '../../../engine/types';

/**
 * Эксклюзивная кампания для Порто-Норда (nationId: 'nation_portonord') — 16 карт:
 * - 12 независимых входных карт (card_nat_portonord_01 .. card_nat_portonord_12)
 * - 4-карточная фирменная арка «Северный конвой и Крипто-гавань» (13..16),
 *   отыгрывающая флаги PORT_SMUGGLING и ARCTIC_DEAL.
 */
export const PORTONORD_CAMPAIGN_CARDS: Card[] = [
  // === 12 НЕЗАВИСИМЫХ КАРТ ПОРТО-НОРДА ===
  {
    id: 'card_nat_portonord_01',
    kind: 'story',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'economy', 'portonord', 'cable'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Серверы крипто-банка греют фьорд лучше котельной! Инженеры предлагают проложить подводный кабель прямо к ледяной купели»',
    left: {
      label: 'Охлаждать серверы льдом',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 8, economy: 6, public: -4 } },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: 1 }
      ],
      outcomeTicker: 'В Норд-Гавани самая холодная купель и самый быстрый пинг в море.'
    },
    right: {
      label: 'Сдать мощность под майнинг',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, tech: 4, security: -8 } },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: -1 }
      ],
      outcomeTicker: 'Бюджет заливает криптовалюта, но чайки у причала греют лапы об кабель.'
    }
  },
  {
    id: 'card_nat_portonord_02',
    kind: 'standard',
    characterId: 'char_elvira_key',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['economy', 'finance', 'portonord', 'crypto'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«У причала №2 встали три баржи с зашифрованными крипто-банками. Я надела брошь „Амбарный замок“ — берём налог или открываем офшор?»',
    left: {
      label: 'Ввести портовый крипто-сбор',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 10, public: 4, tech: -8 } },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 1 }
      ],
      outcomeTicker: 'Баржи платят пошлину в казну, но стартаперы хмурятся.'
    },
    right: {
      label: 'Открыть офшор на воде',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'addModifier', modifierId: 'mod_offshore_cushion' },
        { type: 'meter', deltas: { economy: 8, tech: 6, security: -8 } },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: -1 }
      ],
      outcomeTicker: 'Норд-Гавань стала плавучим сейфом — подушка готова, разведка нервничает.'
    }
  },
  {
    id: 'card_nat_portonord_03',
    kind: 'story',
    characterId: 'char_vitalik',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['smuggling', 'economy', 'portonord', 'security'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Смотритель маяка по ночам моргает азбукой Морзе: то ли просит треску, то ли гонит серые контейнеры мимо таможни. Прикрыть лавочку?»',
    left: {
      label: 'Поставить охрану на маяк',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'setFlag', flag: 'PORT_SMUGGLING', value: false },
        { type: 'meter', deltas: { security: 8, public: 4, economy: -8 } },
        { type: 'loyalty', characterId: 'char_vitalik', delta: 1 }
      ],
      outcomeTicker: 'Маяк снова светит только кораблям, а не ночным курьерам.'
    },
    right: {
      label: 'Брать процент за туман',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'PORT_SMUGGLING', value: true },
        { type: 'meter', deltas: { economy: 10, tech: 4, security: -8 } },
        { type: 'loyalty', characterId: 'char_vitalik', delta: -1 }
      ],
      outcomeTicker: 'В трюмах тихо, в конверте тепло — схема с маяком запущена.'
    }
  },
  {
    id: 'card_nat_portonord_04',
    kind: 'standard',
    characterId: 'char_general_gromov',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['military', 'security', 'portonord', 'tech'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Наш ледокол поймал в сети дрейфующий буй с камерой и пачкой наклеек „Не трогать, наука!“. Топим или подключаем к своей сети?»',
    left: {
      label: 'Усилить щит у побережья',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'addModifier', modifierId: 'mod_drone_shield' },
        { type: 'meter', deltas: { security: 8, economy: -6, public: 4 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 1 }
      ],
      outcomeTicker: 'Над акваторией развернули купол ПВО и морских дронов.'
    },
    right: {
      label: 'Перепрошить буй под себя',
      tone: 'tech',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 10, economy: 4, security: -8 } },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: -1 }
      ],
      outcomeTicker: 'Теперь буй шлёт нам прогноз клёва и чужие радиопереговоры.'
    }
  },
  {
    id: 'card_nat_portonord_05',
    kind: 'standard',
    characterId: 'char_freya_nord',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['eco', 'public', 'portonord', 'economy'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Байдарочники перекрыли выход ледоколам: требуют зелёный налог на дизель и тишину для тюленей в акватории Норд-Гавани!»',
    left: {
      label: 'Ввести ледовый эко-налог',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'addModifier', modifierId: 'mod_green_tax' },
        { type: 'meter', deltas: { public: 8, tech: 4, economy: -8 } },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 1 }
      ],
      outcomeTicker: 'Тюлени довольны, портовые грузчики считают копейки.'
    },
    right: {
      label: 'Списать всё на северных китов',
      tone: 'cynical',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 8, security: 4, public: -10 } },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: -1 }
      ],
      outcomeTicker: 'Ледоколы вышли по расписанию, а в соцсетях гремит мем про китов.'
    }
  },
  {
    id: 'card_nat_portonord_06',
    kind: 'story',
    characterId: 'char_chairman_wei',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['foreign', 'trade', 'portonord', 'arctic'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Предлагаем бесплатно углубить фарватер и пригнать два ледокола. Взамен — скромная аренда причала №4 на сто зим. Согласны?»',
    left: {
      label: 'Подписать арктическую сделку',
      tone: 'diplomatic',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'ARCTIC_DEAL', value: true },
        { type: 'meter', deltas: { economy: 10, tech: 6, security: -10 } },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 1 }
      ],
      outcomeTicker: 'Причал №4 сверкает иероглифами, а в казне звенит валюта.'
    },
    right: {
      label: 'Копать фарватер своими силами',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, public: 6, economy: -10 } },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: -1 }
      ],
      outcomeTicker: 'Сухой док строим сами — медленно, дорого, зато без мелкого шрифта.'
    }
  },
  {
    id: 'card_nat_portonord_07',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['media', 'public', 'portonord', 'tech'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Ваши полосатые маяки — привет из прошлого века. За скромный грант я превращу весь порт в минималистичный синий квадрат с QR!»',
    left: {
      label: 'Одобрить ребрендинг гавани',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, tech: 6, economy: -8 } },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: 1 }
      ],
      outcomeTicker: 'Туристы в восторге фоткают квадрат; боцманы путают левый и правый берег.'
    },
    right: {
      label: 'Оставить полосатую классику',
      tone: 'diplomatic',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, economy: 4, public: -6 } },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: -1 }
      ],
      outcomeTicker: 'Навигация не пострадала, но дизайнер пообещал злой пост.'
    }
  },
  {
    id: 'card_nat_portonord_08',
    kind: 'standard',
    characterId: 'char_ronald_gold',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['foreign', 'economy', 'portonord'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Шикарный айсберг у вашего берега! Продайте его мне под отель „Голд-Лёд“ — лучшая сделка до того, как он растает в июле!»',
    left: {
      label: 'Продать льдину без гарантии',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 12, public: -6, security: -6 } },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 1 }
      ],
      outcomeTicker: 'Деньги пришли авансом, акт приёмки подписываем до оттепели.'
    },
    right: {
      label: 'Объявить ледник заповедником',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, security: 4, economy: -8 } },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: -1 }
      ],
      outcomeTicker: 'Голд назвал сделку «холодной» и пригрозил пошлиной на треску.'
    }
  },
  {
    id: 'card_nat_portonord_09',
    kind: 'standard',
    characterId: 'char_marcus_x',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'portonord', 'security'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Я сбросил в вашу бухту три капсулы со спутниковыми модемами. Дайте розетку на пирсе — и весь Север получит интернет с буквой X!»',
    left: {
      label: 'Подключить орбитальную сеть',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 10, public: 4, security: -8 } },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 }
      ],
      outcomeTicker: 'Даже белые медведи теперь ловят 4K без лагов, а Совбез пьёт валерьянку.'
    },
    right: {
      label: 'Оформить налог на упавший лом',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 8, security: 6, tech: -8 } },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: -1 }
      ],
      outcomeTicker: 'Капсулы арестованы как «космический прилов» до оплаты пошлины.'
    }
  },
  {
    id: 'card_nat_portonord_10',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['security', 'tech', 'cable', 'portonord'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Через ваш подводный кабель течёт всё подряд без круглой печати! Срочно ставим суверенный кран и фильтруем каждый мем»',
    left: {
      label: 'Врезать суверенный рубильник',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'addModifier', modifierId: 'mod_sovereign_net' },
        { type: 'meter', deltas: { security: 10, tech: -10, public: -4 } },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: 1 }
      ],
      outcomeTicker: 'На кабеле стоит пломба: пинг вырос вдвое, зато в чатах тишь и гладь.'
    },
    right: {
      label: 'Оставить шифрованный транзит',
      tone: 'tech',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { tech: 10, public: 4, security: -8 } },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: -1 }
      ],
      outcomeTicker: 'Свободный трафик снова гудит по дну моря под бурчание регуляторов.'
    }
  },
  {
    id: 'card_nat_portonord_11',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['media', 'public', 'portonord', 'crypto'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Брат, даю 50 миллионов в крипте, если начальник порта нырнёт в прорубь с борта ледокола в прямом эфире! Рейтинг улетит в космос!»',
    left: {
      label: 'Одобрить треш-шоу на борту',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'addModifier', modifierId: 'mod_media_fog' },
        { type: 'meter', deltas: { public: 12, economy: -8, security: -4 } },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: 1 }
      ],
      outcomeTicker: 'Стрим побил рекорды, но новостной шум накрыл серьёзные сводки.'
    },
    right: {
      label: 'Забрать донат в казну порта',
      tone: 'cynical',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: 8, security: 6, public: -8 } },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: -1 }
      ],
      outcomeTicker: 'Заплыв отменили, а причальные краны покрасили свежей краской.'
    }
  },
  {
    id: 'card_nat_portonord_12',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['tech', 'economy', 'portonord'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Наш ИИ-лоцман чует айсберги за сто миль и считает пошлины без ошибок. Просит всего лишь 20% бюджета на чипы и доступ к маякам»',
    left: {
      label: 'Передать руль ИИ-лоцману',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'addModifier', modifierId: 'mod_ai_ministries' },
        { type: 'meter', deltas: { tech: 8, economy: 4, public: -6 } },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: 1 }
      ],
      outcomeTicker: 'Алгоритмы рулят портом быстрее людей; профсоюз боцманов бастует.'
    },
    right: {
      label: 'Верить компасу и боцману',
      tone: 'populist',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { public: 8, security: 6, tech: -8 } },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: -1 }
      ],
      outcomeTicker: 'Лоцманы выдохнули, но Оракул назвал порт «аналоговой гаванью».'
    }
  },

  // === ФИРМЕННАЯ АРКА (4 КАРТЫ): «СЕВЕРНЫЙ КОНВОЙ И КРИПТО-ГАВАНЬ» ===
  {
    id: 'card_nat_portonord_13',
    kind: 'story',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['story', 'portonord', 'smuggling', 'arctic', 'crypto'],
    conditions: [{ type: 'nation', nationId: 'nation_portonord' }],
    oncePerRun: true,
    weight: 80,
    prompt:
      '«Сквозь туман идёт ледокол без флага: на борту ключи от крипто-гавани, арктический литий и серые ящики. Как встретим Северный конвой?»',
    left: {
      label: 'Спрятать ящики у маяка',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'PORT_SMUGGLING', value: true },
        { type: 'meter', deltas: { economy: 10, tech: 6, security: -8 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_pn_convoy_14',
          delayTurns: 2,
          priority: 88,
          tags: ['portonord', 'smuggling'],
          tickerStages: [
            'Серый конвой тихо разгружается за старым маяком…',
            'Таможня чует неладное в ночных накладных Порто-Норда!'
          ],
          payloadCardId: 'card_nat_portonord_14'
        }
      ],
      outcomeTicker: 'Контейнеры без маркировки ушли под лёд — но слухи уже плывут.'
    },
    right: {
      label: 'Открыть арктический пай',
      tone: 'diplomatic',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'ARCTIC_DEAL', value: true },
        { type: 'meter', deltas: { economy: 8, security: 6, public: -6 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_pn_convoy_14',
          delayTurns: 2,
          priority: 88,
          tags: ['portonord', 'arctic'],
          tickerStages: [
            'Караван ледоколов оформили по временному северному паю…',
            'Державы требуют пересмотреть квоты на литий и кабели!'
          ],
          payloadCardId: 'card_nat_portonord_14'
        }
      ],
      outcomeTicker: 'Конвой вошёл по белому пропуску — соседи уже точат договоры.'
    }
  },
  {
    id: 'card_nat_portonord_14',
    kind: 'delayed_payoff',
    consequenceOf: 'СЕВЕРНЫЙ КОНВОЙ',
    characterId: 'char_vladimir_derzhavin',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['portonord', 'smuggling', 'security'],
    oncePerRun: true,
    weight: 0,
    prompt:
      '«Всплыла схема ночной контрабанды у старого маяка: на рейде ждут три яхты с серым грузом. Закроем канал или возьмём их в тихую долю?»',
    left: {
      label: 'Вскрыть трюмы и закрыть схему',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'PORT_SMUGGLING', value: false },
        { type: 'addModifier', modifierId: 'mod_insider_brief' },
        { type: 'meter', deltas: { security: 8, public: 6, economy: -8 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_pn_convoy_15',
          delayTurns: 2,
          priority: 88,
          tags: ['portonord', 'arctic'],
          tickerStages: [
            'После зачистки маяка в архивах нашли старый арктический реестр…',
            'Соседи зовут делить ледовый маршрут и подводные узлы!'
          ],
          payloadCardId: 'card_nat_portonord_15'
        }
      ],
      outcomeTicker: 'Контрабандистов скрутили, а изъятые блокноты открыли инсайды.'
    },
    right: {
      label: 'Взять яхты в серый пул',
      tone: 'cynical',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'PORT_SMUGGLING', value: true },
        { type: 'addModifier', modifierId: 'mod_offshore_cushion' },
        { type: 'meter', deltas: { economy: 10, tech: 6, security: -10 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_pn_convoy_15',
          delayTurns: 2,
          priority: 88,
          tags: ['portonord', 'arctic'],
          tickerStages: [
            'Тайные яхты пополнили казну крипто-гавани…',
            'Заморские гости просят свою долю в арктической трассе!'
          ],
          payloadCardId: 'card_nat_portonord_15'
        }
      ],
      outcomeTicker: 'Офшорный запас распух — осталось отбиться от вопросов с берега.'
    }
  },
  {
    id: 'card_nat_portonord_15',
    kind: 'delayed_payoff',
    consequenceOf: 'СЕВЕРНЫЙ КОНВОЙ',
    characterId: 'char_chairman_wei',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['portonord', 'arctic', 'foreign', 'trade'],
    oncePerRun: true,
    weight: 0,
    prompt:
      '«Арктическая сделка догнала нас у кромки льда: партнёры требуют единый коридор для ледоколов и подводных кабелей. Пустим или закроем?»',
    left: {
      label: 'Открыть общий ледовый коридор',
      tone: 'diplomatic',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'ARCTIC_DEAL', value: true },
        { type: 'addModifier', modifierId: 'mod_trade_corridor' },
        { type: 'meter', deltas: { economy: 10, public: 4, security: -8 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_pn_convoy_16',
          delayTurns: 2,
          priority: 90,
          tags: ['portonord', 'crypto'],
          tickerStages: [
            'Ледоколы идут сплошным потоком через открытый коридор…',
            'Пора решить, кому достанутся мастер-ключи Крипто-гавани!'
          ],
          payloadCardId: 'card_nat_portonord_16'
        }
      ],
      outcomeTicker: 'Корабли платят за проход каждую милю — казна поёт, охрана на взводе.'
    },
    right: {
      label: 'Перекрыть северный пролив',
      tone: 'hawk',
      emotion: 'reject',
      showEchoHint: true,
      effects: [
        { type: 'setFlag', flag: 'ARCTIC_DEAL', value: false },
        { type: 'addModifier', modifierId: 'mod_war_economy' },
        { type: 'meter', deltas: { security: 10, tech: 4, economy: -10 } },
        {
          type: 'scheduleEvent',
          eventId: 'evt_pn_convoy_16',
          delayTurns: 2,
          priority: 90,
          tags: ['portonord', 'crypto'],
          tickerStages: [
            'Северный пролив закрыт на военный учёт…',
            'Финальное слово за владельцем ключей Крипто-гавани!'
          ],
          payloadCardId: 'card_nat_portonord_16'
        }
      ],
      outcomeTicker: 'Пролив на замке, заводы штампуют бронелёд — но бюджет трещит.'
    }
  },
  {
    id: 'card_nat_portonord_16',
    kind: 'delayed_payoff',
    consequenceOf: 'СЕВЕРНЫЙ КОНВОЙ',
    characterId: 'char_pavel_cipher',
    substituteCharacterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['portonord', 'crypto', 'story', 'diplomacy'],
    oncePerRun: true,
    weight: 0,
    prompt:
      '«Конвой разгружен, старые долги по контрабанде и льдам закрыты. Мастер-ключи от Крипто-гавани у тебя: сделаем её вольной или крепостью?»',
    left: {
      label: 'Вольная крипто-гавань мира',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'addModifier', modifierId: 'mod_peace_treaty' },
        { type: 'meter', deltas: { tech: 10, public: 8, security: -8 } },
        { type: 'addWorldTag', tag: 'portonord_crypto_haven', label: 'Крипто-гавань' },
        {
          type: 'newsTicker',
          headline: 'НОРД-ГАВАНЬ: открыта вольная Крипто-гавань и подписан мирный устав!',
          tone: 'neutral'
        }
      ],
      outcomeTicker: 'Танкеры, хакеры и дипломаты салютуют под северным сиянием.'
    },
    right: {
      label: 'Неприступная ледовая цитадель',
      tone: 'hawk',
      emotion: 'smug',
      effects: [
        { type: 'addModifier', modifierId: 'mod_defense_pact' },
        { type: 'meter', deltas: { security: 10, economy: 8, public: -8 } },
        { type: 'addWorldTag', tag: 'portonord_arctic_citadel', label: 'Ледовая цитадель' },
        {
          type: 'newsTicker',
          headline: 'СЕВЕРНЫЙ ФОРТ: ключи гавани сданы под защиту оборонного пакта!',
          tone: 'alert'
        }
      ],
      outcomeTicker: 'Крипто-сейфы теперь охраняют ледоколы и союзные корветы.'
    }
  }
];
