import type { Card } from '../../engine/types';

/**
 * Сюжетные карты по главам I–V, 5 новых дипфейков, 2 новых кризиса и финал Саммита 2035.
 */
export const CHAPTER_STORY_CARDS: Card[] = [
  // === ГЛАВА I: МЕДОВЫЙ МЕСЯЦ И ХАЙП ===
  {
    id: 'card_ch1_startup_grant',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['ch1_honeymoon'],
    tags: ['tech', 'economy'],
    prompt:
      '«Молодые айтишники просят грант на отечественный аналог соцсетей. Идея сырая, но глаза горят!»',
    weight: 50,
    left: {
      label: 'Сначала покажите прототип',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 6, tech: -5 } }]
    },
    right: {
      label: 'Раздать гранты авансом',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 10, public: 4, economy: -8 } }]
    }
  },
  {
    id: 'card_ch1_meme_award',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['ch1_honeymoon'],
    tags: ['media', 'culture'],
    prompt:
      '«Учредим госпремию "Золотой Хомяк" за лучшие мемы года! Вручим статуэтку прямо в зале заседаний?»',
    weight: 45,
    left: {
      label: 'Государство не шутит',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 6, public: -6 } }]
    },
    right: {
      label: 'Пусть молодёжь смеётся!',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 10, economy: 4, security: -6 } }]
    }
  },
  {
    id: 'card_ch1_metro_wifi',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['ch1_honeymoon'],
    tags: ['tech', 'design'],
    prompt:
      '«Сделаем бесплатный Wi-Fi во всём метро, но при входе — обязательная заставка с моим новым логотипом!»',
    weight: 45,
    left: {
      label: 'Без рекламы при входе',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 8, economy: -6 } }]
    },
    right: {
      label: 'Ставь заставку на 10 секунд',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 8, economy: 6, public: -7 } }]
    }
  },
  {
    id: 'card_ch1_esports',
    kind: 'standard',
    characterId: 'char_alisa',
    chapterIds: ['ch1_honeymoon'],
    tags: ['culture', 'media', 'street'],
    prompt:
      '«Депутаты предложили признать киберспорт школьным предметом вместо второй физкультуры. Подпишем?»',
    weight: 45,
    left: {
      label: 'Пусть бегают кросс!',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 5, public: -5 } }]
    },
    right: {
      label: 'Ввести турниры по Dota в школах',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 10, tech: 6, security: -6 } }]
    }
  },
  {
    id: 'card_ch1_neural_tax',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['ch1_honeymoon'],
    tags: ['ai', 'economy'],
    prompt:
      '«Запустим нейросеть для расчёта налогов за 1 секунду! Правда, она пока считает котов иждивенцами»',
    weight: 45,
    left: {
      label: 'Оставьте бухгалтеров',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 6, economy: -4 } }]
    },
    right: {
      label: 'Даёшь налоговые вычеты за котов!',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 12, tech: 6, economy: -10 } }]
    }
  },

  // === ГЛАВА II: ТУРБУЛЕНТНОСТЬ И ТАРИФЫ ===
  {
    id: 'card_ch2_crypto_city',
    kind: 'standard',
    characterId: 'char_marcus_x',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms'],
    tags: ['tech', 'economy', 'polarizing'],
    oncePerRun: true,
    prompt:
      '«Построим Крипто-Сибирь! Бесплатный холод для майнинг-ферм — налоги рекой, но энергетики в панике»',
    weight: 60,
    left: {
      label: 'Электричество нужнее домам',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { public: 6, security: 4, economy: -6 } }]
    },
    right: {
      label: 'Даёшь Крипто-Сибирь!',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 14, tech: 10, public: -8, security: -6 }, ignoreScaling: true },
        { type: 'addWorldTag', tag: 'crypto', label: 'КРИПТО-СИБИРЬ' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_crypto_stage1',
          delayTurns: 4,
          priority: 82,
          tags: ['economy', 'tech'],
          tickerStages: ['Фермы в Сибири греют воздух лучше ТЭЦ…', 'В посёлках мигает свет из-за майнеров!'],
          payloadCardId: 'card_crypto_stage1'
        }
      ],
      outcomeTicker: 'Пошла стройка первой крипто-столицы!'
    }
  },
  {
    id: 'card_ch2_digital_ruble',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['ch2_tariffs'],
    tags: ['economy', 'tech'],
    prompt:
      '«Вводим цифровой рубль со сроком годности? Не потратил зарплату до конца месяца — сгорела в пользу бюджета!»',
    weight: 55,
    left: {
      label: 'Никакого срока годности!',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 10, economy: -6 } }]
    },
    right: {
      label: 'Ввести пилотный район',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: 14, tech: 6, public: -12 } }]
    }
  },
  {
    id: 'card_ch2_marketplace_war',
    kind: 'standard',
    characterId: 'char_ronald_gold',
    chapterIds: ['ch2_tariffs'],
    tags: ['trade', 'economy'],
    prompt:
      '«Маркетплейсы завалили страну дешёвыми гаджетами без пошлин! Обложим посылки сбором или радуем покупателей?»',
    weight: 50,
    left: {
      label: 'Пошлина 15% на посылки',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { economy: 12, public: -10 } }]
    },
    right: {
      label: 'Оставить бесплатный шопинг',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 10, economy: -9 } }]
    }
  },
  {
    id: 'card_ch2_sneaker_brand',
    kind: 'standard',
    characterId: 'char_artem_siniy',
    chapterIds: ['ch2_tariffs'],
    tags: ['design', 'economy', 'culture'],
    prompt:
      '«Западный бренд кроссовок ушёл. Выпустим свой с логотипом "ШАГ-1" — уже придумал дерзкую подошву!»',
    weight: 45,
    left: {
      label: 'Главное, чтобы не промокали',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { economy: 6, public: 4, tech: -4 } }]
    },
    right: {
      label: 'Лимитированный дроп за 30к!',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 10, public: -6, tech: 4 } }]
    }
  },
  {
    id: 'card_ch2_mortgage_frenzy',
    kind: 'standard',
    characterId: 'char_vitalik',
    chapterIds: ['ch2_tariffs'],
    tags: ['economy', 'street'],
    prompt:
      '«Шеф, молодёжь берёт ипотеку на 100 лет за студию в 14 метров! Притормозим цены или дадим субсидии?»',
    weight: 50,
    left: {
      label: 'Субсидии — пусть покупают!',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 10, economy: -12 } }]
    },
    right: {
      label: 'Жёстко охладить рынок',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: 12, public: -10 } }]
    }
  },

  // === ГЛАВА III: ЭРА АЛГОРИТМОВ И ДИПФЕЙКОВ ===
  {
    id: 'card_ch3_ai_court',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide'],
    tags: ['ai', 'security', 'polarizing'],
    oncePerRun: true,
    prompt:
      '«Передадим мелкие суды нейросети! Никаких очередей и взяток — правда, апелляцию она пишет за 0.2 секунды»',
    weight: 60,
    left: {
      label: 'Судить должны только люди',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 6, security: 4, tech: -6 } }]
    },
    right: {
      label: 'Запустить Нейро-Суд!',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { tech: 12, economy: 8, security: -6, public: -6 }, ignoreScaling: true },
        { type: 'addWorldTag', tag: 'ai_court', label: 'НЕЙРО-СУД' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_ai_court_1',
          delayTurns: 4,
          priority: 80,
          tags: ['ai', 'scandal'],
          tickerStages: ['Нейро-судья выписал штраф… самому серверу!'],
          payloadCardId: 'card_ai_court_stage1'
        }
      ]
    }
  },
  {
    id: 'card_ch3_superapp',
    kind: 'standard',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['ch3_algorithms'],
    tags: ['tech', 'security', 'media'],
    oncePerRun: true,
    prompt:
      '«Объединим паспорт, чат, такси и доставку еды в одно Суперприложение! Удобно, прозрачно и всё под рукой»',
    weight: 60,
    left: {
      label: 'Нельзя складывать всё в одно',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { tech: 6, public: 6, security: -8 } }]
    },
    right: {
      label: 'Включить Единое Супер-Апп!',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { security: 12, economy: 8, tech: -6, public: -6 }, ignoreScaling: true },
        { type: 'addWorldTag', tag: 'superapp', label: 'СУПЕР-АПП' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_superapp_1',
          delayTurns: 4,
          priority: 80,
          tags: ['tech', 'scandal'],
          tickerStages: ['Из-за обновления Супер-Аппа не открываются двери подъездов!'],
          payloadCardId: 'card_superapp_stage1'
        }
      ]
    }
  },
  {
    id: 'card_ch3_watermark_law',
    kind: 'standard',
    characterId: 'char_pavel_cipher',
    chapterIds: ['ch3_algorithms'],
    tags: ['deepfake', 'tech', 'media'],
    prompt:
      '«Заставим все ИИ-видео нести невидимый водяной знак? Мошенников станет меньше, но стартапы взвоют»',
    weight: 50,
    left: {
      label: 'Не душите творчество',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { tech: 8, security: -6 } }]
    },
    right: {
      label: 'Обязательная маркировка ИИ',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { security: 10, public: 4, tech: -6 } }]
    }
  },
  {
    id: 'card_ch3_synth_star',
    kind: 'standard',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['ch3_algorithms'],
    tags: ['ai', 'media', 'culture'],
    prompt:
      '«Несуществующая певица из нейросети собрала стадион! Назначим её лицом госкампании "Будущее рядом"?»',
    weight: 45,
    left: {
      label: 'Лучше живых артистов',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 6, tech: -4 } }]
    },
    right: {
      label: 'Контракт с голограммой!',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 8, economy: 8, public: -8 } }]
    }
  },
  {
    id: 'card_ch3_school_ai',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['ch3_algorithms'],
    tags: ['ai', 'street'],
    prompt:
      '«Школьники сдают сочинения, которые написала нейросеть, а учителя проверяют их другой нейросетью. Что делаем?»',
    weight: 45,
    left: {
      label: 'Вернуть бумажные тетрадки!',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 6, public: 4, tech: -8 } }]
    },
    right: {
      label: 'Учить промпт-инжинирингу',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 10, economy: 4, security: -6 } }]
    }
  },

  // === 5 НОВЫХ ДИПФЕЙК-ЛОВУШЕК (ГЛАВА III+) ===
  {
    id: 'card_deepfake_marcus',
    kind: 'deepfake',
    characterId: 'char_marcus_x',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'bigtech', 'tech'],
    deepfakeArtifact: 'accessory_glitch',
    deepfakeHintText: 'Шифр: логотип X на футболке зеркальный — это подделка!',
    isDeepfakeTrapSide: 'right',
    prompt:
      '«СРОЧНО! Даю тебе 10 000 спутников бесплатно — только кликни подтверждение в этом письме!»',
    weight: 65,
    cooldownTurns: 20,
    left: {
      label: 'Отправить в карантин',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { tech: 10, security: 8 }, ignoreScaling: true }],
      outcomeTicker: 'ДИПФЕЙК РАСКРЫТ! Фишинг под видом Маркуса заблокирован.'
    },
    right: {
      label: 'Кликнуть «Принять спутники»',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { tech: -18, security: -12 }, ignoreScaling: true }],
      outcomeTicker: 'ЛОВУШКА! Это был скрипт-вымогатель!'
    }
  },
  {
    id: 'card_deepfake_wei',
    kind: 'deepfake',
    characterId: 'char_chairman_wei',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'foreign', 'economy'],
    deepfakeArtifact: 'eye_mismatch',
    deepfakeHintText: 'Шифр: Вэй никогда не моргает с разной скоростью глаз!',
    isDeepfakeTrapSide: 'right',
    prompt:
      '«Срочный перевод резервов за мост в Арктике! Новый счёт: @Wei_Fast_Pay_2030»',
    weight: 65,
    cooldownTurns: 20,
    left: {
      label: 'Проверить через МИД',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { economy: 8, security: 10 }, ignoreScaling: true }]
    },
    right: {
      label: 'Перевести транш мгновенно',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { economy: -20, security: -10 }, ignoreScaling: true }]
    }
  },
  {
    id: 'card_deepfake_alisa',
    kind: 'deepfake',
    characterId: 'char_alisa',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'media', 'scandal'],
    deepfakeArtifact: 'extra_finger',
    deepfakeHintText: 'Шифр: у стаканчика кофе 6 пальцев — это не настоящая Алиса!',
    isDeepfakeTrapSide: 'right',
    prompt:
      '«Босс, я уже опубликовала пост о роспуске кабинета! Срочно лайкни и подтверди отставку всех замов!»',
    weight: 70,
    cooldownTurns: 20,
    left: {
      label: 'Позвонить Алисе вживую',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 8, security: 10 }, ignoreScaling: true }]
    },
    right: {
      label: 'Лайкнуть и подтвердить!',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { public: -16, security: -14 }, ignoreScaling: true }]
    }
  },
  {
    id: 'card_deepfake_cipher',
    kind: 'deepfake',
    characterId: 'char_pavel_cipher',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'tech', 'security'],
    deepfakeArtifact: 'accessory_glitch',
    deepfakeHintText: 'Шифр: настоящий Павел НИКОГДА не попросил бы отключить шифрование!',
    isDeepfakeTrapSide: 'right',
    prompt:
      '«Я передумал! Отключаем сквозное шифрование ради удобства — пришлите мастер-ключ прямо сейчас!»',
    weight: 65,
    cooldownTurns: 20,
    left: {
      label: 'Стоп — это стопроцентный фейк',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 12, security: 8 }, ignoreScaling: true }]
    },
    right: {
      label: 'Выслать мастер-ключ',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { tech: -20, public: -10 }, ignoreScaling: true }]
    }
  },
  {
    id: 'card_deepfake_oracle',
    kind: 'deepfake',
    characterId: 'char_sammy_oracle',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'ai', 'tech'],
    deepfakeArtifact: 'eye_mismatch',
    deepfakeHintText: 'Шифр: частота мерцания стоек за спиной выдаёт поддельный поток!',
    isDeepfakeTrapSide: 'right',
    prompt:
      '«Модель вышла из-под контроля! Срочно нажми "Стереть все резервные копии" ради спасения мира!»',
    weight: 65,
    cooldownTurns: 20,
    left: {
      label: 'Сначала аудит инженеров',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 10, economy: 6 }, ignoreScaling: true }]
    },
    right: {
      label: 'Стереть бэкапы немедленно',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { tech: -22, economy: -10 }, ignoreScaling: true }]
    }
  },

  // === ГЛАВА IV: ХОЛОДНЫЙ ПЕРЕДЕЛ ===
  {
    id: 'card_ch4_wei_arctic_port',
    kind: 'standard',
    characterId: 'char_chairman_wei',
    chapterIds: ['ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['foreign', 'trade', 'economy'],
    oncePerRun: true,
    prompt:
      '«Построим ледокольный мегапорт в Арктике за 3 года! Ваша таможня, наши суда и общая прибыль»',
    weight: 60,
    left: {
      label: 'Строить медленно, но сами',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { security: 10, economy: -8 } }]
    },
    right: {
      label: 'Подписать мегапорт!',
      emotion: 'approve',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { economy: 14, tech: 8, security: -10 }, ignoreScaling: true },
        { type: 'addWorldTag', tag: 'wei_port', label: 'ПОРТ-99' },
        {
          type: 'scheduleEvent',
          eventId: 'evt_wei_port_1',
          delayTurns: 4,
          priority: 82,
          tags: ['foreign', 'trade'],
          tickerStages: ['В арктическом мегапорту уже три тысячи восточных контейнеров!'],
          payloadCardId: 'card_wei_port_stage1'
        }
      ]
    }
  },
  {
    id: 'card_ch4_space_lift',
    kind: 'standard',
    characterId: 'char_marcus_x',
    chapterIds: ['ch4_cold_divide'],
    tags: ['tech', 'bigtech'],
    oncePerRun: true,
    prompt:
      '«Запускаю проект Космического Лифта! Вложись в трос — и я подарю тебе VIP-билет на марсианский шаттл!»',
    weight: 60,
    left: {
      label: 'Земные дороги важнее',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { public: 8, economy: 4, tech: -6 } }]
    },
    right: {
      label: 'Вложиться в Космический Лифт!',
      emotion: 'smug',
      showEchoHint: true,
      effects: [
        { type: 'meter', deltas: { tech: 14, economy: -12, public: 4 }, ignoreScaling: true },
        { type: 'setFlag', flag: 'mars_ticket', value: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 1 },
        {
          type: 'scheduleEvent',
          eventId: 'evt_space_lift_1',
          delayTurns: 4,
          priority: 78,
          tags: ['tech', 'economy'],
          tickerStages: ['Испытания троса для Космического Лифта идут с искрами!'],
          payloadCardId: 'card_space_lift_stage1'
        }
      ]
    }
  },
  {
    id: 'card_ch4_chip_foundry',
    kind: 'standard',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['ch4_cold_divide'],
    tags: ['tech', 'security', 'economy'],
    prompt:
      '«Союзники подняли цены на 2-нм чипы. Строим собственную фабрику на триллион или покупаем по параллельным схемам?»',
    weight: 55,
    left: {
      label: 'Параллельный импорт дешевле',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 10, tech: -6, security: -6 } }]
    },
    right: {
      label: 'Своя фабрика любой ценой!',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { tech: 12, security: 10, economy: -14 } }]
    }
  },
  {
    id: 'card_ch4_power_ration',
    kind: 'standard',
    characterId: 'char_freya_nord',
    chapterIds: ['ch4_cold_divide'],
    tags: ['eco', 'tech', 'economy'],
    prompt:
      '«Дата-центры съедают электричество целого мегаполиса! Ограничим мощность ИИ или строим новый атомный блок?»',
    weight: 50,
    left: {
      label: 'Урезать квоты для ИИ',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 10, tech: -10 } }]
    },
    right: {
      label: 'Новый реактор без пауз!',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { tech: 12, economy: -8, public: -8 } }]
    }
  },

  // === ГЛАВА V: МИРОВОЙ САММИТ 2035 ===
  {
    id: 'card_ch5_ai_pact',
    kind: 'standard',
    characterId: 'char_sammy_oracle',
    chapterIds: ['ch5_summit_2035'],
    tags: ['ai', 'foreign', 'tech'],
    prompt:
      '«На Саммите 2035 предлагают подписать Пакт о торможении сверхинтеллекта. Подпишем или рванём в отрыв?»',
    weight: 60,
    left: {
      label: 'Гонка без тормозов!',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 14, economy: 6, security: -12 } }]
    },
    right: {
      label: 'Подписать глобальный пакт',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { security: 10, public: 8, tech: -10 } }]
    }
  },
  {
    id: 'card_ch5_reserve_basket',
    kind: 'standard',
    characterId: 'char_elvira_key',
    chapterIds: ['ch5_summit_2035'],
    tags: ['economy', 'foreign'],
    prompt:
      '«Новая мировая валютная корзина: держать 50% в золоте или рискнуть и зайти в энерго-токены?»',
    weight: 55,
    left: {
      label: 'Старое доброе золото',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { economy: 10, security: 6, tech: -6 } }]
    },
    right: {
      label: 'Вложиться в энерго-токены',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 12, economy: 6, public: -8 } }]
    }
  },
  {
    id: 'card_ch5_mars_charter',
    kind: 'standard',
    characterId: 'char_marcus_x',
    chapterIds: ['ch5_summit_2035'],
    tags: ['tech', 'foreign'],
    prompt:
      '«Первая колония на Марсе просит признать её независимой республикой без налогов и полиции!»',
    weight: 50,
    left: {
      label: 'Марс — наш регион!',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { security: 10, economy: 4, tech: -8 } }]
    },
    right: {
      label: 'Признать Свободный Марс',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 12, public: 6, security: -10 } }]
    }
  },
  {
    id: 'card_summit_2035_finale',
    kind: 'character_climax',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['election'],
    oncePerRun: true,
    prompt:
      '«Ты пережил целый срок — 4 года штормов, мемов и кризисов! Войти в историю победителем или пойти на второй срок?»',
    weight: 100,
    left: {
      label: 'Уйти легендой (Победа!)',
      emotion: 'approve',
      effects: [{ type: 'endRun', endingId: 'victory_summit', isVictory: true }]
    },
    right: {
      label: 'Остаться на 2-й срок!',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 6, economy: 4, security: 4, tech: 4 }, ignoreScaling: true },
        { type: 'newsTicker', headline: 'ЛЕГЕНДА: лидер отказался от пенсии и пошёл на второй срок!', tone: 'meme' }
      ]
    }
  },

  // === НОВЫЙ КРИЗИС 4: ВОЙНА ДИПФЕЙКОВ ===
  {
    id: 'card_crisis_df_1',
    kind: 'crisis',
    crisisId: 'crisis_deepfake_coup',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['*'],
    tags: ['deepfake', 'scandal', 'media'],
    prompt:
      '«ТРЕВОГА! По всем каналам одновременно крутят три твоих разных двойника с противоположными указами!»',
    weight: 10,
    left: {
      label: 'Отключить эфир на час',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -8 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ]
    },
    right: {
      label: 'Выйти с табличкой даты!',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { public: 4, tech: -4 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ]
    }
  },
  {
    id: 'card_crisis_df_2',
    kind: 'crisis',
    crisisId: 'crisis_deepfake_coup',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    tags: ['deepfake', 'tech'],
    prompt:
      '«Я могу мгновенно разослать крипто-ключ подлинности всем гражданам, но серверы задымятся!»',
    weight: 10,
    left: {
      label: 'Подождать расследования',
      emotion: 'neutral',
      effects: [{ type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }]
    },
    right: {
      label: 'Разослать криптоподпись!',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 8, economy: -6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ]
    }
  },
  {
    id: 'card_crisis_df_3',
    kind: 'crisis',
    crisisId: 'crisis_deepfake_coup',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['deepfake', 'ai'],
    prompt:
      '«Финальная волна подделок! Наш анти-дипфейк фильтр готов отсеять клонов — включаем на полную?»',
    weight: 10,
    left: {
      label: 'Рискнуть и выждать',
      emotion: 'neutral',
      effects: [{ type: 'resolveCrisis', outcome: 'fail' }]
    },
    right: {
      label: 'Включить фильтр немедленно!',
      emotion: 'approve',
      effects: [{ type: 'resolveCrisis', outcome: 'success' }]
    }
  },

  // === НОВЫЙ КРИЗИС 5: ЛЕДЯНОЙ БЛЭКАУТ ===
  {
    id: 'card_crisis_win_1',
    kind: 'crisis',
    crisisId: 'crisis_energy_winter',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['economy', 'street'],
    prompt:
      '«Шеф, ударило -35°C! Трубы трещат, батареи остывают, а люди греются включёнными духовками!»',
    weight: 10,
    left: {
      label: 'Включить резервные генераторы',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: -8, public: 6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ]
    },
    right: {
      label: 'Посоветовать всем свитера',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: -10 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ]
    }
  },
  {
    id: 'card_crisis_win_2',
    kind: 'crisis',
    crisisId: 'crisis_energy_winter',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['security', 'economy'],
    prompt:
      '«Можно перебросить тепло с военных складов и торговых центров прямо в жилые кварталы!»',
    weight: 10,
    left: {
      label: 'Торговые центры не трогать',
      emotion: 'reject',
      effects: [{ type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }]
    },
    right: {
      label: 'Всё тепло — людям!',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ]
    }
  },
  {
    id: 'card_crisis_win_3',
    kind: 'crisis',
    crisisId: 'crisis_energy_winter',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['economy'],
    prompt:
      '«Решающая ночь морозов! Срочный транш на ремонт подстанций спасёт город от полного обледенения!»',
    weight: 10,
    left: {
      label: 'Экономить резервы',
      emotion: 'reject',
      effects: [{ type: 'resolveCrisis', outcome: 'fail' }]
    },
    right: {
      label: 'Открыть резервный транш!',
      emotion: 'approve',
      effects: [{ type: 'resolveCrisis', outcome: 'success' }]
    }
  }
];
