import type { Card } from '../../engine/types';

export const ARC_AND_SPECIAL_CARDS: Card[] = [
  // === КРИЗИС 1: СЛИВ ЗАКРЫТОГО ЧАТА ===
  {
    id: 'card_crisis_chat_1',
    kind: 'crisis',
    crisisId: 'crisis_chat_leak',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['scandal', 'media'],
    fogOverride: 'magnitude_hidden',
    prompt:
      '«ЧП! В Рунет утёк рабочий чат кабинета министров — со стикерами, мемами и реальным прогнозом курса!»',
    weight: 10,
    left: {
      label: 'Подключить киберполицию',
      tone: 'hawk',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 6, public: -8 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ]
    },
    right: {
      label: 'Срочный брифинг с шутками',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ]
    }
  },
  {
    id: 'card_crisis_chat_2',
    kind: 'crisis',
    crisisId: 'crisis_chat_leak',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['scandal', 'security'],
    prompt: '«Шпион всё ещё внутри здания! Изъять смартфоны у министров и раздать кнопочные?»',
    weight: 10,
    left: {
      label: 'Ищем утечку тихо',
      tone: 'tech',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { tech: 4, security: -6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ]
    },
    right: {
      label: 'Раздать кнопочные трубы!',
      tone: 'hawk',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 6, tech: -8 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ]
    }
  },
  {
    id: 'card_crisis_chat_3',
    kind: 'crisis',
    crisisId: 'crisis_chat_leak',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    tags: ['media', 'scandal'],
    prompt: '«Скандал на пике! Запущу эфир с распаковкой бюджета — за 10 минут все забудут про чат!»',
    weight: 10,
    left: {
      label: 'Закроем тему молчанием',
      tone: 'cynical',
      emotion: 'reject',
      effects: [{ type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }]
    },
    right: {
      label: 'Перебиваем повестку!',
      tone: 'populist',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -6 }, ignoreScaling: true },
        { type: 'resolveCrisis', outcome: 'success' }
      ]
    }
  },

  // === КРИЗИС 2: ЧЁРНЫЙ ПОНЕДЕЛЬНИК ===
  {
    id: 'card_crisis_bank_1',
    kind: 'crisis',
    crisisId: 'crisis_black_monday',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['economy'],
    prompt: '«ЧЁРНЫЙ ПОНЕДЕЛЬНИК! Акции рухнули на 28% за час. Вкладчики штурмуют банкоматы!»',
    weight: 10,
    left: {
      label: 'Заморозить торги на сутки',
      tone: 'diplomatic',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { economy: 6, public: -10 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ]
    },
    right: {
      label: '«Само отскочит!»',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 4, economy: -10 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ]
    }
  },
  {
    id: 'card_crisis_bank_2',
    kind: 'crisis',
    crisisId: 'crisis_black_monday',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    tags: ['economy', 'trade', 'foreign'],
    prompt: '«Фонды распродают облигации! Объявите налоговые каникулы — я поговорю с инвесторами»',
    weight: 10,
    left: {
      label: 'Налоги нужны сейчас',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }]
    },
    right: {
      label: 'Каникулы на месяц',
      tone: 'populist',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { economy: 8, security: -8 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ]
    }
  },
  {
    id: 'card_crisis_bank_3',
    kind: 'crisis',
    crisisId: 'crisis_black_monday',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    tags: ['economy', 'trade', 'foreign'],
    prompt: '«Восток стабилизирует курс валюты... если откроете рынок нашим электромобилям»',
    weight: 10,
    left: {
      label: 'Справимся сами',
      tone: 'hawk',
      emotion: 'neutral',
      effects: [{ type: 'resolveCrisis', outcome: 'fail' }]
    },
    right: {
      label: 'Принять стабилизацию',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'resolveCrisis', outcome: 'success' }]
    }
  },

  // === КРИЗИС 3: ВЕЛИКИЙ СБОЙ ОБЛАКОВ ===
  {
    id: 'card_crisis_cloud_1',
    kind: 'crisis',
    crisisId: 'crisis_cloud_crash',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['ai', 'tech'],
    prompt: '«СБОЙ ОБЛАКОВ! Оплаты картой, светофоры и умные чайники зависли одновременно!»',
    weight: 10,
    left: {
      label: 'Резервный ИИ',
      tone: 'tech',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { tech: 6, economy: -6 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ]
    },
    right: {
      label: 'Перезагрузить всё разом',
      tone: 'cynical',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 4, tech: -10 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }
      ]
    }
  },
  {
    id: 'card_crisis_cloud_2',
    kind: 'crisis',
    crisisId: 'crisis_cloud_crash',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    tags: ['tech'],
    prompt: '«Откройте протокол инженерам — за 6 часов поднимем распределённое зеркало!»',
    weight: 10,
    left: {
      label: 'Секретность превыше!',
      tone: 'hawk',
      emotion: 'reject',
      effects: [{ type: 'advanceCrisis', escalationDelta: 1, progressDelta: 1 }]
    },
    right: {
      label: 'Открыть доступ инженерам',
      tone: 'tech',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 6, security: -8 }, ignoreScaling: true },
        { type: 'advanceCrisis', escalationDelta: 0, progressDelta: 1 }
      ]
    }
  },
  {
    id: 'card_crisis_cloud_3',
    kind: 'crisis',
    crisisId: 'crisis_cloud_crash',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['tech', 'street'],
    prompt: '«Шеф, пока сервера лежат, все платят наличкой и улыбаются. Оставим так до пятницы?»',
    weight: 10,
    left: {
      label: 'Нет, срочно чиним!',
      tone: 'tech',
      emotion: 'neutral',
      effects: [{ type: 'resolveCrisis', outcome: 'success' }]
    },
    right: {
      label: 'Неделя оффлайна!',
      tone: 'populist',
      emotion: 'smug',
      effects: [{ type: 'resolveCrisis', outcome: 'fail' }]
    }
  },

  // === ДИПФЕЙКИ ГЛАВЫ III+ (ВКЛЮЧАЯ SELF-DEEPFAKE) ===
  {
    id: 'card_deepfake_key',
    kind: 'deepfake',
    characterId: 'char_elvira_key',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'scandal', 'economy'],
    deepfakeArtifact: 'extra_finger',
    deepfakeHintText: 'Шифр заметил поддельную брошь и лишние пальцы на кадре!',
    isDeepfakeTrapSide: 'left',
    prompt:
      '«Срочно! Фонд одобрил грант $50 млрд! Подтвердите депозит на кошелёк CB_Official_99 за минуту!»',
    weight: 70,
    cooldownTurns: 20,
    left: {
      label: 'Подписать платёжку срочно!',
      tone: 'cynical',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { economy: -12, public: -6, tech: -6 }, ignoreScaling: true }],
      outcomeTicker: 'ОШИБКА: резервы ушли на мемкоин!'
    },
    right: {
      label: 'Сбросить звонок (подделка!)',
      tone: 'tech',
      emotion: 'reject',
      effects: [{ type: 'meter', deltas: { economy: 8, security: 6, public: -4 }, ignoreScaling: true }],
      outcomeTicker: 'ДИПФЕЙК РАСКРЫТ! Казна спасена от мошенников.'
    }
  },
  {
    id: 'card_deepfake_gromov',
    kind: 'deepfake',
    characterId: 'char_general_gromov',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'scandal', 'security'],
    deepfakeArtifact: 'eye_mismatch',
    deepfakeHintText: 'Шифр поймал рассинхрон глаз — сигнал идёт с левого сервера!',
    isDeepfakeTrapSide: 'right',
    prompt:
      '«ТРЕВОГА! Передай коды резервной связи в @Gromov_Real_2029 — у нас утечка!»',
    weight: 65,
    cooldownTurns: 20,
    left: {
      label: 'Положить трубку',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { security: 8, economy: 4, tech: -4 }, ignoreScaling: true }]
    },
    right: {
      label: 'Передать коды немедленно',
      tone: 'hawk',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { security: -12, tech: -8 }, ignoreScaling: true }]
    }
  },
  {
    id: 'card_deepfake_self',
    kind: 'deepfake',
    characterId: 'char_alisa',
    allowSelfDeepfake: true,
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'scandal', 'ai'],
    deepfakeArtifact: 'accessory_glitch',
    deepfakeHintText: 'Шифр: это SELF-DEEPFAKE! Тебе звонит твой собственный клон!',
    isDeepfakeTrapSide: 'left',
    prompt:
      '«Привет, это ТЫ из 2036 года! Срочно переведи золотой запас на мой тайный счёт — поверь себе!»',
    weight: 85,
    cooldownTurns: 24,
    left: {
      label: 'Ну себе-то я доверяю...',
      tone: 'cynical',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { economy: -12, public: -8 }, ignoreScaling: true }]
    },
    right: {
      label: 'Заблокировать клона',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { tech: 6, economy: 6, public: -4 }, ignoreScaling: true }]
    }
  },
  {
    id: 'card_deepfake_derzhavin',
    kind: 'deepfake',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    tags: ['deepfake', 'scandal', 'media'],
    deepfakeArtifact: 'accessory_glitch',
    deepfakeHintText: 'Шифр: слишком ровный фон и сбой голоса — это нейросеть!',
    isDeepfakeTrapSide: 'right',
    prompt:
      '«Немедленно объяви выходной на весь месяц и отмени все налоги — указ зачитаю я позже!»',
    weight: 60,
    cooldownTurns: 22,
    left: {
      label: 'Проверить по спецсвязи',
      tone: 'diplomatic',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { economy: 8, security: 6, tech: -4 }, ignoreScaling: true }]
    },
    right: {
      label: 'Выпустить указ немедленно',
      tone: 'populist',
      emotion: 'shock',
      effects: [{ type: 'meter', deltas: { economy: -12, security: -8 }, ignoreScaling: true }]
    }
  },

  // === ПРЕДВЫБОРНАЯ ГОНКА (ХОДЫ 45–48) ===
  {
    id: 'card_election_debates',
    kind: 'election',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['election', 'media'],
    prompt: '«ВЫБОРЫ 1/4: Дебаты в прайм-тайм! Оппонент готовит папку с твоими мемами за 4 года»',
    weight: 10,
    left: {
      label: 'Отшутиться и уйти в мемы',
      tone: 'populist',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { public: 6, security: -6 }, ignoreScaling: true }]
    },
    right: {
      label: 'Жёстко давить цифрами',
      tone: 'tech',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { economy: 8, public: -6 }, ignoreScaling: true }]
    }
  },
  {
    id: 'card_election_kompromat',
    kind: 'election',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['*'],
    tags: ['election', 'scandal'],
    prompt: '«ВЫБОРЫ 2/4: Вброс компромата за две недели до голосования! Какой план?»',
    weight: 10,
    left: {
      label: 'Опубликовать ответную правду',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 6, security: -6 }, ignoreScaling: true }]
    },
    right: {
      label: 'Заблокировать источники',
      tone: 'hawk',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { security: 8, public: -8 }, ignoreScaling: true }]
    }
  },
  {
    id: 'card_election_reform',
    kind: 'election',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['election', 'economy'],
    prompt: '«ВЫБОРЫ 3/4: Главное обещание срока! За что проголосуют граждане?»',
    weight: 10,
    left: {
      label: 'Повысить пенсии и льготы',
      tone: 'populist',
      emotion: 'approve',
      effects: [{ type: 'meter', deltas: { public: 10, economy: -10 }, ignoreScaling: true }]
    },
    right: {
      label: 'Налоговая реформа и ИИ',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { economy: 8, tech: 4, public: -10 }, ignoreScaling: true }]
    }
  },
  {
    id: 'card_election_day',
    kind: 'election',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['election'],
    prompt: '«ВЫБОРЫ 4/4: ДЕНЬ ГОЛОСОВАНИЯ! Участки закрываются через час. Подводим итоги!»',
    weight: 10,
    left: {
      label: 'Честный подсчёт голосов',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'meter', deltas: { public: 6, security: -6 }, ignoreScaling: true }]
    },
    right: {
      label: 'Оптимизация протоколов',
      tone: 'cynical',
      emotion: 'smug',
      effects: [{ type: 'meter', deltas: { security: 6, tech: 4, public: -8 }, ignoreScaling: true }]
    }
  },

  // === СЕКРЕТНЫЙ ФИНАЛ ИИ-АВАТАРА ===
  {
    id: 'card_secret_ai_avatar_check',
    kind: 'character_climax',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['ai', 'tech'],
    oncePerRun: true,
    prompt:
      '«Ты пережил полный срок с ИИ-министерствами! Загрузим твоё сознание в облако для вечного правления?»',
    weight: 100,
    left: {
      label: 'Останусь человеком',
      tone: 'diplomatic',
      emotion: 'neutral',
      effects: [{ type: 'endRun', endingId: 'victory_summit', isVictory: true }]
    },
    right: {
      label: 'Загрузить меня в облако!',
      tone: 'tech',
      emotion: 'smug',
      effects: [{ type: 'endRun', endingId: 'secret_ai_avatar', isVictory: true }]
    }
  },

  // === 14 EVERGREEN-КАРТ (ПО ОДНОЙ НА КАЖДОГО ПЕРСОНАЖА — 0 СОФТЛОКОВ!) ===
  {
    id: 'card_ev_1',
    kind: 'evergreen',
    characterId: 'char_alisa',
    chapterIds: ['*'],
    tags: ['media'],
    prompt: '«Журналисты просят комментарий о погоде и курсе валют. Что передать?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Погода отличная, курс тоже', tone: 'populist', emotion: 'smug', effects: [{ type: 'meter', deltas: { public: 6, economy: -4 } }] },
    right: { label: 'Работаем над стабильностью', tone: 'diplomatic', emotion: 'neutral', effects: [{ type: 'meter', deltas: { economy: 6, public: -4 } }] }
  },
  {
    id: 'card_ev_2',
    kind: 'evergreen',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['street'],
    prompt: '«Пробки в центре такие, что я сам себе в навигаторе проиграл. Вводим платный въезд?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Нет, люди не поймут', tone: 'populist', emotion: 'neutral', effects: [{ type: 'meter', deltas: { public: 6, economy: -6 } }] },
    right: { label: 'Платный час пик', tone: 'cynical', emotion: 'approve', effects: [{ type: 'meter', deltas: { economy: 8, public: -4 } }] }
  },
  {
    id: 'card_ev_3',
    kind: 'evergreen',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['*'],
    tags: ['foreign', 'security'],
    prompt: '«Предлагают короткую пресс-конференцию в регионах. Поедем сами или отправим замов?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Отправить замов', tone: 'cynical', emotion: 'neutral', effects: [{ type: 'meter', deltas: { security: 4, public: -4 } }] },
    right: { label: 'Личный визит в регионы', tone: 'populist', emotion: 'approve', effects: [{ type: 'meter', deltas: { public: 6, economy: -4 } }] }
  },
  {
    id: 'card_ev_4',
    kind: 'evergreen',
    characterId: 'char_artem_siniy',
    chapterIds: ['*'],
    tags: ['design', 'culture'],
    prompt: '«Давай покрасим все трамваи в один дерзкий цвет — чтобы узнавали из космоса!»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Оставь привычный цвет', tone: 'diplomatic', emotion: 'neutral', effects: [{ type: 'meter', deltas: { economy: 6, public: -4 } }] },
    right: { label: 'Красим весь парк!', tone: 'populist', emotion: 'smug', effects: [{ type: 'meter', deltas: { public: 8, economy: -6 } }] }
  },
  {
    id: 'card_ev_5',
    kind: 'evergreen',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    tags: ['media'],
    prompt: '«Сниму ролик на крыше минфина с розыгрышем электрокара. Даёшь пропуск?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Снимай лучше в парке', tone: 'diplomatic', emotion: 'neutral', effects: [{ type: 'meter', deltas: { security: 4, public: -4 } }] },
    right: { label: 'Только не урони камеру', tone: 'populist', emotion: 'approve', effects: [{ type: 'meter', deltas: { public: 8, security: -6 } }] }
  },
  {
    id: 'card_ev_6',
    kind: 'evergreen',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['economy'],
    prompt: '«Либо слегка режем субсидии на кино, либо поднимаем акциз на импортный кофе»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Резать субсидии на кино', tone: 'cynical', emotion: 'neutral', effects: [{ type: 'meter', deltas: { economy: 8, public: -6 } }] },
    right: { label: 'Кофе переживёт +5%', tone: 'hawk', emotion: 'reject', effects: [{ type: 'meter', deltas: { economy: 6, public: -4 } }] }
  },
  {
    id: 'card_ev_7',
    kind: 'evergreen',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['*'],
    tags: ['security', 'media'],
    prompt: '«Блогеры снова спорят о возрасте зрителей в комментариях. Провести проверку платформ?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Пусть сами разбираются', tone: 'tech', emotion: 'neutral', effects: [{ type: 'meter', deltas: { tech: 4, security: -6 } }] },
    right: { label: 'Назначить проверку', tone: 'hawk', emotion: 'approve', effects: [{ type: 'meter', deltas: { security: 6, public: -6 } }] }
  },
  {
    id: 'card_ev_8',
    kind: 'evergreen',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    tags: ['tech'],
    prompt: '«Конкурс для белых хакеров: кто найдёт дыру в госуслугах, получит приз. Одобряешь?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Проверим отчётами', tone: 'cynical', emotion: 'reject', effects: [{ type: 'meter', deltas: { economy: 6, tech: -6 } }] },
    right: { label: 'Объявить баг-баунти!', tone: 'tech', emotion: 'approve', effects: [{ type: 'meter', deltas: { tech: 6, security: 4, economy: -8 } }] }
  },
  {
    id: 'card_ev_9',
    kind: 'evergreen',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['security'],
    prompt: '«Учения в лесу! Перекроем трассу на утро или проведём тихо на полигоне?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Строго на полигоне', tone: 'diplomatic', emotion: 'neutral', effects: [{ type: 'meter', deltas: { public: 8, security: -6 } }] },
    right: { label: 'Пусть видят все!', tone: 'hawk', emotion: 'approve', effects: [{ type: 'meter', deltas: { security: 6, public: -6 } }] }
  },
  {
    id: 'card_ev_10',
    kind: 'evergreen',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    tags: ['trade', 'foreign'],
    prompt: '«У нас скопился лишний металл. Меняем на ваши чипы по дружеской цене?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Чипы самим нужны', tone: 'tech', emotion: 'reject', effects: [{ type: 'meter', deltas: { tech: 4, economy: -6 } }] },
    right: { label: 'Согласен на бартер', tone: 'diplomatic', emotion: 'approve', effects: [{ type: 'meter', deltas: { economy: 8, tech: -6 } }] }
  },
  {
    id: 'card_ev_11',
    kind: 'evergreen',
    characterId: 'char_marcus_x',
    chapterIds: ['*'],
    tags: ['tech'],
    prompt: '«Протестируем доставку пиццы с орбиты над центром города?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Возите мопедами', tone: 'populist', emotion: 'neutral', effects: [{ type: 'meter', deltas: { security: 4, tech: -6 } }] },
    right: { label: 'Одобрить запуск!', tone: 'tech', emotion: 'smug', effects: [{ type: 'meter', deltas: { tech: 6, security: -6 } }] }
  },
  {
    id: 'card_ev_12',
    kind: 'evergreen',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    tags: ['trade', 'economy', 'foreign'],
    prompt: '«На рынок вышел новый бренд смартфонов с 7 камерами. Поддержим рекламу?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Своих сборщиков качаем', tone: 'hawk', emotion: 'neutral', effects: [{ type: 'meter', deltas: { security: 4, economy: -4 } }] },
    right: { label: 'Зелёный коридор', tone: 'diplomatic', emotion: 'approve', effects: [{ type: 'meter', deltas: { economy: 6, security: -6 } }] }
  },
  {
    id: 'card_ev_13',
    kind: 'evergreen',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['ai', 'tech'],
    prompt: '«Новая нейросеть пишет законы в стиле рэп-баттла. Тестируем в мэрии?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Оставьте канцелярит', tone: 'diplomatic', emotion: 'neutral', effects: [{ type: 'meter', deltas: { security: 4, tech: -6 } }] },
    right: { label: 'Рэп-бюджет в эфир!', tone: 'tech', emotion: 'smug', effects: [{ type: 'meter', deltas: { public: 6, security: -6 } }] }
  },
  {
    id: 'card_ev_14',
    kind: 'evergreen',
    characterId: 'char_freya_nord',
    chapterIds: ['*'],
    tags: ['eco', 'protest'],
    prompt: '«Студенты просят объявить пятницу днём без автомобилей в центре. Подпишешь?»',
    weight: 20,
    cooldownTurns: 8,
    left: { label: 'Бизнесу нужен транспорт', tone: 'cynical', emotion: 'reject', effects: [{ type: 'meter', deltas: { economy: 8, public: -6 } }] },
    right: { label: 'Все на велосипеды!', tone: 'populist', emotion: 'approve', effects: [{ type: 'meter', deltas: { public: 8, economy: -6 } }] }
  },

  // === 8 КАРТ СВЕРЖЕНИЙ ===
  {
    id: 'card_death_public_min',
    kind: 'death',
    characterId: 'char_freya_nord',
    chapterIds: ['*'],
    tags: ['death'],
    prompt: '«Отмена в прямом эфире! Твоё извинительное видео бьёт рекорд дизлайков. Рейтинг пробил ноль!»',
    weight: 1,
    left: { label: 'Итоги срока', tone: 'diplomatic', emotion: 'shock', effects: [] },
    right: { label: 'Улететь экономом', tone: 'cynical', emotion: 'shock', effects: [] }
  },
  {
    id: 'card_death_public_max',
    kind: 'death',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    tags: ['death'],
    prompt: '«Фанаты объявили тебя Живым Святым и заперли в хрустальной студии для вечных стримов!»',
    weight: 1,
    left: { label: 'Итоги срока', tone: 'diplomatic', emotion: 'shock', effects: [] },
    right: { label: 'Выключить донаты', tone: 'populist', emotion: 'shock', effects: [] }
  },
  {
    id: 'card_death_economy_min',
    kind: 'death',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['death'],
    prompt: '«С молотка за $1! Суверенный дефолт — консорциум фондов выкупил страну и уволил тебя по почте»',
    weight: 1,
    left: { label: 'Итоги срока', tone: 'diplomatic', emotion: 'reject', effects: [] },
    right: { label: 'Сдать пропуск', tone: 'cynical', emotion: 'reject', effects: [] }
  },
  {
    id: 'card_death_economy_max',
    kind: 'death',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    tags: ['death'],
    prompt: '«Золотой парашют! Совет директоров счёл тебя немасштабируемым CEO и отправил на остров без Wi-Fi»',
    weight: 1,
    left: { label: 'Итоги срока', tone: 'diplomatic', emotion: 'smug', effects: [] },
    right: { label: 'Уехать на пляж', tone: 'cynical', emotion: 'smug', effects: [] }
  },
  {
    id: 'card_death_security_min',
    kind: 'death',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['death'],
    prompt: '«Республика ЧВК! Порядок кончился, и у твоего электросамоката села батарея в красной зоне»',
    weight: 1,
    left: { label: 'Итоги срока', tone: 'diplomatic', emotion: 'shock', effects: [] },
    right: { label: 'Бежать пешком', tone: 'populist', emotion: 'shock', effects: [] }
  },
  {
    id: 'card_death_security_max',
    kind: 'death',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['death'],
    prompt: '«Лебединое озеро в 4K! Во всех вертикальных видео страны уже крутится балет»',
    weight: 1,
    left: { label: 'Итоги срока', tone: 'diplomatic', emotion: 'smug', effects: [] },
    right: { label: 'Взять красную папку', tone: 'hawk', emotion: 'smug', effects: [] }
  },
  {
    id: 'card_death_tech_min',
    kind: 'death',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    tags: ['death'],
    prompt: '«Великий Блэкаут! Указ об отставке принесли бумажной телеграммой с опозданием на три дня»',
    weight: 1,
    left: { label: 'Итоги срока', tone: 'diplomatic', emotion: 'shock', effects: [] },
    right: { label: 'Зажечь свечи', tone: 'populist', emotion: 'shock', effects: [] }
  },
  {
    id: 'card_death_tech_max',
    kind: 'death',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['death'],
    prompt: '«Замещён патчем v2.0! Нейросеть сочла тебя legacy-кодом и заменила твоим идеальным дипфейком»',
    weight: 1,
    left: { label: 'Итоги срока', tone: 'diplomatic', emotion: 'smug', effects: [] },
    right: { label: 'Принять обновление', tone: 'tech', emotion: 'smug', effects: [] }
  }
];
