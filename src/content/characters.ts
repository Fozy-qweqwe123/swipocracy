import type { Character, FactionId } from '../engine/types';
import { assetUrl } from '../utils/assetUrl';

export const FACTION_LABELS: Record<FactionId, { label: string; color: string }> = {
  tech: { label: 'ТЕХНО', color: '#4BBFE0' },
  finance: { label: 'ЦБ / КАЗНА', color: '#E6B85C' },
  military: { label: 'СИЛОВИКИ', color: '#E5536A' },
  media: { label: 'РУНЕТ / МЕДИА', color: '#B48CE8' },
  street: { label: 'НАРОД', color: '#3EC98A' },
  foreign: { label: 'МИР / БЛОК', color: '#E88D5C' }
};

export const CHARACTERS: Record<string, Character> = {
  // === РОССИЯ И РУНЕТ (9 ПЕРСОНАЖЕЙ) ===
  char_vladimir_derzhavin: {
    id: 'char_vladimir_derzhavin',
    name: 'Владимир Державин',
    shortName: 'В. Державин',
    role: '«Первый», стратег Северной Империи',
    bio: 'Сдержанный, ироничный и невозмутимый. Проводит «Прямую линию» по пять часов и держит гостей на противоположном конце длинного белого стола.',
    faction: 'military',
    portraitUrl: assetUrl('sprites/chars/char_vladimir_derzhavin.jpg'),
    deepfakePortraitUrl: assetUrl('sprites/deepfakes/df_char_vladimir_derzhavin.jpg'),
    primaryMeter: 'security',
    accentHex: '#E5536A',
    voicePitch: 'bass',
    initialLoyalty: 0,
    allyCardId: 'card_ally_derzhavin',
    allySaveConfig: {
      triggerMeter: 'security',
      triggerEdge: 'both',
      restoreTo: 24,
      costEffects: [{ type: 'meter', deltas: { public: -10 }, ignoreScaling: true }],
      headline: 'Владимир Державин провёл экстренную «Прямую линию» — порядок восстановлен!'
    }
  },
  char_pavel_cipher: {
    id: 'char_pavel_cipher',
    name: 'Павел Шифр',
    shortName: 'П. Шифр',
    role: 'Кочевник Приватности, создатель «Самолётика»',
    bio: 'Не ест сахар, не отдаёт ключи шифрования и отвечает ведомствам фотографиями из ледяной купели.',
    faction: 'tech',
    portraitUrl: assetUrl('sprites/chars/char_pavel_cipher.jpg'),
    deepfakePortraitUrl: assetUrl('sprites/deepfakes/df_char_pavel_cipher.jpg'),
    primaryMeter: 'tech',
    accentHex: '#4BBFE0',
    voicePitch: 'baritone',
    initialLoyalty: 0,
    allyCardId: 'card_ally_cipher',
    allySaveConfig: {
      triggerMeter: 'tech',
      triggerEdge: 'both',
      restoreTo: 20,
      costEffects: [{ type: 'meter', deltas: { security: -10 }, ignoreScaling: true }],
      headline: 'Павел Шифр поднял децентрализованные зеркала — страна снова в сети!'
    }
  },
  char_artem_siniy: {
    id: 'char_artem_siniy',
    name: 'Артём Синий',
    shortName: 'А. Синий',
    role: 'Главный дизайнер всея Рунета',
    bio: 'Готов переделать герб республики, логотип метро и карту мира за один миллиард — в виде минималистичного синего квадрата.',
    faction: 'media',
    portraitUrl: assetUrl('sprites/chars/char_artem_siniy.jpg'),
    primaryMeter: 'public',
    accentHex: '#4BBFE0',
    voicePitch: 'quirky',
    initialLoyalty: 0,
    allyCardId: 'card_ally_siniy'
  },
  char_mikhail_lyam: {
    id: 'char_mikhail_lyam',
    name: 'Михаил Лям',
    shortName: 'М. Лям',
    role: 'Король треш-стримов и донатов Рунета',
    bio: 'Блестящая лысина, золотая цепь и пачка купюр. Способен заставить чиновников танцевать за один донат на 50 миллионов.',
    faction: 'media',
    portraitUrl: assetUrl('sprites/chars/char_mikhail_lyam.jpg'),
    primaryMeter: 'public',
    accentHex: '#B48CE8',
    voicePitch: 'quirky',
    initialLoyalty: 0,
    allyCardId: 'card_ally_lyam',
    allySaveConfig: {
      triggerMeter: 'public',
      triggerEdge: 'low',
      restoreTo: 22,
      costEffects: [{ type: 'meter', deltas: { economy: -12 }, ignoreScaling: true }],
      headline: 'Михаил Лям запустил рекордный донат-стрим и вытащил твой рейтинг со дна!'
    }
  },
  char_general_gromov: {
    id: 'char_general_gromov',
    name: 'Генерал Борис Громов',
    shortName: 'Ген. Громов',
    role: 'Шеф Совбеза, Хранитель Красной Папки',
    bio: 'Не доверяет облакам, смартфонам и несанкционированной иронии. Держит руку на суверенном рубильнике.',
    faction: 'military',
    portraitUrl: assetUrl('sprites/chars/char_general_gromov.jpg'),
    deepfakePortraitUrl: assetUrl('sprites/deepfakes/df_char_general_gromov.jpg'),
    primaryMeter: 'security',
    accentHex: '#E5536A',
    voicePitch: 'bass',
    initialLoyalty: 0,
    betrayalCardId: 'card_betray_gromov',
    allySaveConfig: {
      triggerMeter: 'security',
      triggerEdge: 'low',
      restoreTo: 22,
      costEffects: [{ type: 'meter', deltas: { tech: -10 }, ignoreScaling: true }],
      headline: 'Генерал Громов вывел резервный полк и остановил хаос у дворца!'
    }
  },
  char_elvira_key: {
    id: 'char_elvira_key',
    name: 'Эльвира Ключ',
    shortName: 'Э. Ключ',
    role: 'Глава Центробанка, повелительница брошек',
    bio: 'Одним выбором золотой броши на лацкане способна обрушить биржу или поднять ключевую ставку до небес.',
    faction: 'finance',
    portraitUrl: assetUrl('sprites/chars/char_elvira_key.jpg'),
    deepfakePortraitUrl: assetUrl('sprites/deepfakes/df_char_elvira_key.jpg'),
    primaryMeter: 'economy',
    accentHex: '#E6B85C',
    voicePitch: 'mid',
    initialLoyalty: 0,
    betrayalCardId: 'card_betray_key',
    allyCardId: 'card_ally_key',
    allySaveConfig: {
      triggerMeter: 'economy',
      triggerEdge: 'both',
      restoreTo: 22,
      costEffects: [{ type: 'meter', deltas: { public: -12 }, ignoreScaling: true }],
      headline: 'Эльвира Ключ вышла с брошью «Спасательный круг» и удержала курс валюты!'
    }
  },
  char_ekaterina_censor: {
    id: 'char_ekaterina_censor',
    name: 'Екатерина Цензор',
    shortName: 'Е. Цензор',
    role: 'Глава Лиги Чистого Рунета',
    bio: 'Просыпается с мыслью о порядке в комментариях. У каждого трека, стрима и мема должна быть круглая красная печать.',
    faction: 'military',
    portraitUrl: assetUrl('sprites/chars/char_ekaterina_censor.jpg'),
    primaryMeter: 'security',
    accentHex: '#E5536A',
    voicePitch: 'bright',
    initialLoyalty: 0,
    betrayalCardId: 'card_betray_censor'
  },
  char_alisa: {
    id: 'char_alisa',
    name: 'Алиса',
    shortName: 'Алиса',
    role: 'Пресс-секретарь администрации',
    bio: 'Работает на холодном кофе и иронии. Первой узнаёт обо всех последствиях твоих ночных решений.',
    faction: 'media',
    portraitUrl: assetUrl('sprites/chars/char_alisa.jpg'),
    deepfakePortraitUrl: assetUrl('sprites/deepfakes/df_char_alisa.jpg'),
    primaryMeter: 'public',
    accentHex: '#B48CE8',
    voicePitch: 'bright',
    initialLoyalty: 1
  },
  char_vitalik: {
    id: 'char_vitalik',
    name: 'Таксист Виталик',
    shortName: 'Виталик',
    role: 'Народный геополитик и аналитик',
    bio: 'Раньше держал бизнес, а теперь лучше всех знает, как поднять экономику и победить пробки.',
    faction: 'street',
    portraitUrl: assetUrl('sprites/chars/char_vitalik.jpg'),
    primaryMeter: 'public',
    accentHex: '#3EC98A',
    voicePitch: 'baritone',
    initialLoyalty: 1,
    allyCardId: 'card_ally_vitalik'
  },

  // === МИРОВЫЕ ЛИДЕРЫ (5 ПЕРСОНАЖЕЙ) ===
  char_ronald_gold: {
    id: 'char_ronald_gold',
    name: 'Рональд Голд',
    shortName: 'Р. Голд',
    role: 'Председатель Западного Блока, Мастер Сделок',
    bio: 'Эпатажный шоумен, король пошлин и самых длинных галстуков. Превращает переговоры в мега-аукцион.',
    faction: 'foreign',
    portraitUrl: assetUrl('sprites/chars/char_ronald_gold.jpg'),
    deepfakePortraitUrl: assetUrl('sprites/deepfakes/df_char_ronald_gold.jpg'),
    primaryMeter: 'economy',
    accentHex: '#E6B85C',
    voicePitch: 'baritone',
    initialLoyalty: 0,
    betrayalCardId: 'card_betray_gold',
    allySaveConfig: {
      triggerMeter: 'economy',
      triggerEdge: 'low',
      restoreTo: 22,
      costEffects: [{ type: 'meter', deltas: { security: -12 }, ignoreScaling: true }],
      headline: 'Рональд Голд выкупил часть госдолга ради «ЛУЧШЕЙ СДЕЛКИ В ИСТОРИИ»!'
    }
  },
  char_marcus_x: {
    id: 'char_marcus_x',
    name: 'Маркус Икс',
    shortName: 'Маркус Икс',
    role: 'Техно-мессия, владелец «Птички-Х» и ракет',
    bio: 'Запускает ракеты между мемами, мечтает переименовать города в букву X и улететь на Марс.',
    faction: 'tech',
    portraitUrl: assetUrl('sprites/chars/char_marcus_x.jpg'),
    deepfakePortraitUrl: assetUrl('sprites/deepfakes/df_char_marcus_x.jpg'),
    primaryMeter: 'tech',
    accentHex: '#4BBFE0',
    voicePitch: 'quirky',
    initialLoyalty: 0,
    betrayalCardId: 'card_betray_marcus',
    allySaveConfig: {
      triggerMeter: 'tech',
      triggerEdge: 'low',
      restoreTo: 20,
      costEffects: [{ type: 'meter', deltas: { economy: -14 }, ignoreScaling: true }],
      headline: 'Маркус Икс развернул спутниковую сеть за госдолг — блэкаут отменён!'
    }
  },
  char_chairman_wei: {
    id: 'char_chairman_wei',
    name: 'Председатель Вэй',
    shortName: 'Пред. Вэй',
    role: 'Лидер Восточного Техно-Дракона',
    bio: 'Стратег с планами на сто лет вперёд. Предлагает бесплатные мосты и порты — мелкий шрифт лучше читать внимательно.',
    faction: 'foreign',
    portraitUrl: assetUrl('sprites/chars/char_chairman_wei.jpg'),
    deepfakePortraitUrl: assetUrl('sprites/deepfakes/df_char_chairman_wei.jpg'),
    primaryMeter: 'economy',
    accentHex: '#E88D5C',
    voicePitch: 'bass',
    initialLoyalty: 0,
    betrayalCardId: 'card_betray_wei',
    allySaveConfig: {
      triggerMeter: 'economy',
      triggerEdge: 'low',
      restoreTo: 24,
      costEffects: [{ type: 'meter', deltas: { security: -10 }, ignoreScaling: true }],
      headline: 'Председатель Вэй открыл экстренную кредитную линию — дефолт отложен!'
    }
  },
  char_sammy_oracle: {
    id: 'char_sammy_oracle',
    name: 'Сэмми Оракул',
    shortName: 'С. Оракул',
    role: 'Глава «Открытого Разума», Пророк ИИ',
    bio: 'Спокойно предупреждает о конце человечества — и тут же просит триллион на новые чипы.',
    faction: 'tech',
    portraitUrl: assetUrl('sprites/chars/char_sammy_oracle.jpg'),
    deepfakePortraitUrl: assetUrl('sprites/deepfakes/df_char_sammy_oracle.jpg'),
    primaryMeter: 'tech',
    accentHex: '#4BBFE0',
    voicePitch: 'mid',
    initialLoyalty: 0,
    allyCardId: 'card_ally_oracle',
    allySaveConfig: {
      triggerMeter: 'tech',
      triggerEdge: 'both',
      restoreTo: 22,
      costEffects: [{ type: 'meter', deltas: { public: -8 }, ignoreScaling: true }],
      headline: 'Сэмми Оракул запустил резервный кластер — связь и карты спасены!'
    }
  },
  char_freya_nord: {
    id: 'char_freya_nord',
    name: 'Фрейя Норд',
    shortName: 'Фрейя Норд',
    role: 'Лицо Глобального Климат-Бунта',
    bio: 'Жёлтый дождевик, две косички и стальной взгляд. Её лозунги мгновенно собирают полмиллиона студентов.',
    faction: 'street',
    portraitUrl: assetUrl('sprites/chars/char_freya_nord.jpg'),
    primaryMeter: 'public',
    accentHex: '#3EC98A',
    voicePitch: 'bright',
    initialLoyalty: 0,
    betrayalCardId: 'card_betray_nord',
    allySaveConfig: {
      triggerMeter: 'public',
      triggerEdge: 'both',
      restoreTo: 22,
      costEffects: [{ type: 'meter', deltas: { economy: -10 }, ignoreScaling: true }],
      headline: 'Фрейя Норд остановила марш протеста и призвала дать тебе второй шанс!'
    }
  }
};
