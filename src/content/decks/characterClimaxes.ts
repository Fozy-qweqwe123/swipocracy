import type { Card } from '../../engine/types';

/**
 * Кульминации отношений:
 * -7 предательств/ультиматумов при лояльности -3
 * -7 союзных подарков при лояльности +3
 */
export const CHARACTER_CLIMAX_CARDS: Card[] = [
  // === ПРЕДАТЕЛЬСТВА И УЛЬТИМАТУМЫ (-3) ===
  {
    id: 'card_betray_gromov',
    kind: 'character_climax',
    characterId: 'char_general_gromov',
    chapterIds: ['*'],
    tags: ['security', 'polarizing'],
    oncePerRun: true,
    prompt:
      '«Терпение Совбеза лопнуло! Либо даёшь нам чрезвычайные полномочия на год, либо мы начинаем "проверку безопасности"»',
    weight: 100,
    left: {
      label: 'Отправить генерала в отставку',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: -14, public: 6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 2 }
      ]
    },
    right: {
      label: 'Уступить Совбезу часть власти',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 10, public: -14 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_general_gromov', delta: 2 }
      ]
    }
  },
  {
    id: 'card_betray_key',
    kind: 'character_climax',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['economy', 'polarizing'],
    oncePerRun: true,
    prompt:
      '«Я положила заявление на стол и сняла брошь. Либо прекращаешь популизм, либо валюта завтра в свободном падении!»',
    weight: 100,
    left: {
      label: 'Уговорить остаться ценой уступок',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 6, public: -14 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 2 }
      ]
    },
    right: {
      label: 'Принять отставку главы ЦБ',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { economy: -14, public: 6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: 2 }
      ]
    }
  },
  {
    id: 'card_betray_marcus',
    kind: 'character_climax',
    characterId: 'char_marcus_x',
    chapterIds: ['*'],
    tags: ['bigtech', 'media'],
    oncePerRun: true,
    prompt:
      '«Ты меня достал! Я включил теневой бан на все твои посты в "Птичке-Х". Извинись в эфире — или живи без охватов!»',
    weight: 100,
    left: {
      label: 'Пережить теневой бан гордо',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: -12, tech: -10, security: 8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 2 }
      ]
    },
    right: {
      label: 'Публично похвалить его ракеты',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { tech: 8, public: -10, economy: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_marcus_x', delta: 2 }
      ]
    }
  },
  {
    id: 'card_betray_wei',
    kind: 'character_climax',
    characterId: 'char_chairman_wei',
    chapterIds: ['*'],
    tags: ['foreign', 'trade'],
    oncePerRun: true,
    prompt:
      '«Дружба закончилась. Восток замораживает поставку электроники и комплектующих до вашего официального визита с поклоном»',
    weight: 100,
    left: {
      label: 'Искать других поставщиков',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { economy: -12, tech: -10, security: 8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 2 }
      ]
    },
    right: {
      label: 'Вылететь на переговоры срочно',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 6, security: -10, public: -6 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_chairman_wei', delta: 2 }
      ]
    }
  },
  {
    id: 'card_betray_nord',
    kind: 'character_climax',
    characterId: 'char_freya_nord',
    chapterIds: ['*'],
    tags: ['eco', 'protest'],
    oncePerRun: true,
    prompt:
      '«Миллион студентов перекрыл центральные мосты! Либо объявляешь эко-режим прямо сейчас, либо город стоит неделю!»',
    weight: 100,
    left: {
      label: 'Подписать зелёную хартию',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 8, economy: -14 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 2 }
      ]
    },
    right: {
      label: 'Открыть мосты силой',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { security: 8, public: -14 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_freya_nord', delta: 2 }
      ]
    }
  },
  {
    id: 'card_betray_censor',
    kind: 'character_climax',
    characterId: 'char_ekaterina_censor',
    chapterIds: ['*'],
    tags: ['media', 'security'],
    oncePerRun: true,
    prompt:
      '«По ошибке — или не совсем — твои собственные выступления попали в стоп-лист Лиги! Забираем красную печать?»',
    weight: 100,
    left: {
      label: 'Отнять печать немедленно!',
      emotion: 'reject',
      effects: [
        { type: 'meter', deltas: { public: 6, tech: 4, security: -14 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: 2 }
      ]
    },
    right: {
      label: 'Подчиниться правилам Лиги',
      emotion: 'shock',
      effects: [
        { type: 'meter', deltas: { security: 8, public: -14 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ekaterina_censor', delta: 2 }
      ]
    }
  },
  {
    id: 'card_betray_gold',
    kind: 'character_climax',
    characterId: 'char_ronald_gold',
    chapterIds: ['*'],
    tags: ['foreign', 'trade'],
    oncePerRun: true,
    prompt:
      '«УВЫ, СДЕЛКА ОТМЕНЯЕТСЯ! Западный блок вводит 200% тариф на всё, кроме твоего хорошего настроения!»',
    weight: 100,
    left: {
      label: 'Ответить жёстким мемом',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 6, economy: -14 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 2 }
      ]
    },
    right: {
      label: 'Принять жёсткий торг',
      emotion: 'neutral',
      effects: [
        { type: 'meter', deltas: { economy: 6, security: -14 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_ronald_gold', delta: 2 }
      ]
    }
  },

  // === СОЮЗНЫЕ ДАРЫ (+3) ===
  {
    id: 'card_ally_derzhavin',
    kind: 'character_climax',
    characterId: 'char_vladimir_derzhavin',
    chapterIds: ['*'],
    tags: ['foreign', 'security'],
    oncePerRun: true,
    prompt:
      '«Уважаю твою выдержку. Передам тебе закрытую дипломатическую линию — она сгладит любой международный шторм»',
    weight: 100,
    left: {
      label: 'Направить на стабильность',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { security: 10, economy: 4, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: -1 }
      ]
    },
    right: {
      label: 'Взять на народный рейтинг',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 10, security: 4, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_vladimir_derzhavin', delta: -1 }
      ]
    }
  },
  {
    id: 'card_ally_cipher',
    kind: 'character_climax',
    characterId: 'char_pavel_cipher',
    chapterIds: ['*'],
    tags: ['tech'],
    oncePerRun: true,
    prompt:
      '«Подарок для настоящего союзника: мои инженеры бесплатно собрали защищённый резервный интернет для всей страны»',
    weight: 100,
    left: {
      label: 'Укрепить технологии',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { tech: 10, public: 4, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: -1 }
      ]
    },
    right: {
      label: 'Открыть доступ ведомствам',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { security: 8, tech: 6, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_pavel_cipher', delta: -1 }
      ]
    }
  },
  {
    id: 'card_ally_siniy',
    kind: 'character_climax',
    characterId: 'char_artem_siniy',
    chapterIds: ['*'],
    tags: ['design', 'culture', 'media'],
    oncePerRun: true,
    prompt:
      '«Я впервые в жизни доволен клиентом! Бесплатно запускаю международную кампанию мерча твоей республики»',
    weight: 100,
    left: {
      label: 'Половину выручки в парки',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, economy: 4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: -1 }
      ]
    },
    right: {
      label: 'Всё в бюджет культуры',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, public: 6, tech: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_artem_siniy', delta: -1 }
      ]
    }
  },
  {
    id: 'card_ally_lyam',
    kind: 'character_climax',
    characterId: 'char_mikhail_lyam',
    chapterIds: ['*'],
    tags: ['media', 'street'],
    oncePerRun: true,
    prompt:
      '«Брат, ты лучший босс! Я провёл благотворительный марафон и собрал для республики целый мешок чистой поддержки!»',
    weight: 100,
    left: {
      label: 'Пустить всё на школы',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 12, economy: 4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: -1 }
      ]
    },
    right: {
      label: 'Положить в резервный фонд',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 8, public: 4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_mikhail_lyam', delta: -1 }
      ]
    }
  },
  {
    id: 'card_ally_key',
    kind: 'character_climax',
    characterId: 'char_elvira_key',
    chapterIds: ['*'],
    tags: ['economy'],
    oncePerRun: true,
    prompt:
      '«Сегодня я надела брошь "Золотой колос". Резервы дали неожиданный профицит — куда направим дивиденды?»',
    weight: 100,
    left: {
      label: 'Раздать гражданам кэшбэк',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 12, economy: 4, security: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: -1 }
      ]
    },
    right: {
      label: 'В золотой запас страны',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, security: 6, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_elvira_key', delta: -1 }
      ]
    }
  },
  {
    id: 'card_ally_vitalik',
    kind: 'character_climax',
    characterId: 'char_vitalik',
    chapterIds: ['*'],
    tags: ['street', 'economy'],
    oncePerRun: true,
    prompt:
      '«Шеф, я весь город объездил и всё про всех знаю! Держи честную народную сводку — все районы за тебя горой!»',
    weight: 100,
    left: {
      label: 'Объявить день открытых дверей',
      emotion: 'approve',
      effects: [
        { type: 'meter', deltas: { public: 10, security: 4, economy: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_vitalik', delta: -1 }
      ]
    },
    right: {
      label: 'Отменить один глупый штраф',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { public: 12, economy: 4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_vitalik', delta: -1 }
      ]
    }
  },
  {
    id: 'card_ally_oracle',
    kind: 'character_climax',
    characterId: 'char_sammy_oracle',
    chapterIds: ['*'],
    tags: ['ai', 'tech'],
    oncePerRun: true,
    prompt:
      '«Модель собрала для тебя бесплатный патч стабильности — он предсказывает риски на квартал вперёд!»',
    weight: 100,
    left: {
      label: 'Включить режим «Инсайдер»',
      emotion: 'approve',
      effects: [
        { type: 'addModifier', modifierId: 'mod_insider_brief', durationOverride: 4 },
        { type: 'meter', deltas: { tech: 8 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: -1 }
      ]
    },
    right: {
      label: 'Повысить КПД бюджета',
      emotion: 'smug',
      effects: [
        { type: 'meter', deltas: { economy: 10, tech: 6, public: -4 }, ignoreScaling: true },
        { type: 'loyalty', characterId: 'char_sammy_oracle', delta: -1 }
      ]
    }
  }
];
