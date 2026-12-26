import type { CrisisDefinition } from '../engine/types';

export const CRISES: Record<string, CrisisDefinition> = {
  crisis_chat_leak: {
    id: 'crisis_chat_leak',
    name: 'Слив закрытого чата кабинета',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs'],
    escalationMax: 3,
    requiredSteps: 2,
    startCardId: 'card_crisis_chat_1',
    stepCardIds: ['card_crisis_chat_2', 'card_crisis_chat_3'],
    successEffects: [
      { type: 'meter', deltas: { public: 10, security: 6 }, ignoreScaling: true },
      { type: 'addModifier', modifierId: 'mod_bot_farm', durationOverride: 5 }
    ],
    failEffects: [{ type: 'meter', deltas: { public: -16, security: -10 }, ignoreScaling: true }],
    successHeadline: 'Скандал с чатом затух — ты вышел из шторма героем мемов!',
    failHeadline: 'Провал кризиса: скриншоты переписки обсуждает весь Рунет!'
  },
  crisis_black_monday: {
    id: 'crisis_black_monday',
    name: 'Чёрный понедельник',
    chapterIds: ['ch2_tariffs', 'ch4_cold_divide'],
    escalationMax: 3,
    requiredSteps: 2,
    startCardId: 'card_crisis_bank_1',
    stepCardIds: ['card_crisis_bank_2', 'card_crisis_bank_3'],
    successEffects: [
      { type: 'meter', deltas: { economy: 12, public: 4 }, ignoreScaling: true },
      { type: 'addModifier', modifierId: 'mod_offshore_cushion', durationOverride: 10 }
    ],
    failEffects: [{ type: 'meter', deltas: { economy: -18, public: -10 }, ignoreScaling: true }],
    successHeadline: 'Рынки успокоились: Эльвира удержала курс!',
    failHeadline: 'Биржа легла: мемкоины теперь стабильнее госбюджета!'
  },
  crisis_cloud_crash: {
    id: 'crisis_cloud_crash',
    name: 'Великий сбой облаков',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    escalationMax: 3,
    requiredSteps: 2,
    startCardId: 'card_crisis_cloud_1',
    stepCardIds: ['card_crisis_cloud_2', 'card_crisis_cloud_3'],
    successEffects: [{ type: 'meter', deltas: { tech: 12, security: 6 }, ignoreScaling: true }],
    failEffects: [{ type: 'meter', deltas: { tech: -18, economy: -10 }, ignoreScaling: true }],
    successHeadline: 'Облака перезагружены — сервисы снова в строю!',
    failHeadline: 'Кассовые терминалы зависли: страна вспоминает бумажные квитанции!'
  },
  crisis_deepfake_coup: {
    id: 'crisis_deepfake_coup',
    name: 'Война дипфейков',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    escalationMax: 3,
    requiredSteps: 2,
    startCardId: 'card_crisis_df_1',
    stepCardIds: ['card_crisis_df_2', 'card_crisis_df_3'],
    successEffects: [
      { type: 'meter', deltas: { tech: 10, public: 8, security: 6 }, ignoreScaling: true }
    ],
    failEffects: [
      { type: 'meter', deltas: { public: -16, security: -12 }, ignoreScaling: true }
    ],
    successHeadline: 'Криптоподписи в эфире остановили волну фальшивых обращений!',
    failHeadline: 'Граждане больше не верят даже прогнозу погоды по телевизору!'
  },
  crisis_energy_winter: {
    id: 'crisis_energy_winter',
    name: 'Ледяной блэкаут',
    chapterIds: ['ch2_tariffs', 'ch4_cold_divide'],
    escalationMax: 3,
    requiredSteps: 2,
    startCardId: 'card_crisis_win_1',
    stepCardIds: ['card_crisis_win_2', 'card_crisis_win_3'],
    successEffects: [
      { type: 'meter', deltas: { economy: 10, public: 10 }, ignoreScaling: true }
    ],
    failEffects: [
      { type: 'meter', deltas: { public: -16, economy: -14 }, ignoreScaling: true }
    ],
    successHeadline: 'Резервные подстанции выдержали мороз — город согрет!',
    failHeadline: 'Энергокризис: тарифы на тепло взлетели, улицы кипят!'
  },
  crisis_border_clash: {
    id: 'crisis_border_clash',
    name: 'Приграничный инцидент',
    chapterIds: ['ch1_honeymoon', 'ch2_tariffs', 'ch4_cold_divide'],
    escalationMax: 3,
    requiredSteps: 2,
    startCardId: 'card_crisis_border_1',
    stepCardIds: ['card_crisis_border_2', 'card_crisis_border_3'],
    successEffects: [
      { type: 'meter', deltas: { security: 10, public: 6 }, ignoreScaling: true },
      { type: 'newsTicker', headline: 'Граница стабилизирована: патрули отошли на исходные!', tone: 'neutral' }
    ],
    failEffects: [
      { type: 'meter', deltas: { security: -14, economy: -10, public: -8 }, ignoreScaling: true }
    ],
    successHeadline: 'Конфликт на заставе удалось погасить до большой войны!',
    failHeadline: 'Провал переговоров: граница вспыхнула, логистика парализована!'
  },
  crisis_war_campaign: {
    id: 'crisis_war_campaign',
    name: 'Военная кампания за Пролив',
    chapterIds: ['ch2_tariffs', 'ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    escalationMax: 3,
    requiredSteps: 2,
    startCardId: 'card_crisis_war_1',
    stepCardIds: ['card_crisis_war_2', 'card_crisis_war_3'],
    successEffects: [
      { type: 'setFlag', flag: 'WAR_MOMENTUM', value: 'win' },
      { type: 'meter', deltas: { security: 12, public: 8, economy: 4 }, ignoreScaling: true }
    ],
    failEffects: [
      { type: 'setFlag', flag: 'WAR_MOMENTUM', value: 'loss' },
      { type: 'meter', deltas: { security: -14, public: -12, economy: -12 }, ignoreScaling: true }
    ],
    successHeadline: 'Наступление удалось: инициатива на Проливе в наших руках!',
    failHeadline: 'Прорыв обороны: фронт трещит, казна тает на глазах!'
  },
  crisis_drone_swarm: {
    id: 'crisis_drone_swarm',
    name: 'Налёт роя дронов',
    chapterIds: ['ch3_algorithms', 'ch4_cold_divide', 'ch5_summit_2035'],
    escalationMax: 3,
    requiredSteps: 2,
    startCardId: 'card_crisis_drone_1',
    stepCardIds: ['card_crisis_drone_2', 'card_crisis_drone_3'],
    successEffects: [
      { type: 'meter', deltas: { security: 10, tech: 10 }, ignoreScaling: true }
    ],
    failEffects: [
      { type: 'meter', deltas: { security: -12, economy: -14, tech: -8 }, ignoreScaling: true }
    ],
    successHeadline: 'РЭБ и ПВО посадили рой дронов — склады и подстанции целы!',
    failHeadline: 'Налёт прорвал купол: порты и нефтебазы в дыму!'
  },
  crisis_trade_blockade: {
    id: 'crisis_trade_blockade',
    name: 'Морская и торговая блокада',
    chapterIds: ['ch2_tariffs', 'ch4_cold_divide', 'ch5_summit_2035'],
    escalationMax: 3,
    requiredSteps: 2,
    startCardId: 'card_crisis_blockade_1',
    stepCardIds: ['card_crisis_blockade_2', 'card_crisis_blockade_3'],
    successEffects: [
      { type: 'meter', deltas: { economy: 12, public: 6 }, ignoreScaling: true }
    ],
    failEffects: [
      { type: 'meter', deltas: { economy: -16, public: -10 }, ignoreScaling: true }
    ],
    successHeadline: 'Блокада прорвана: конвои и транзит снова идут в порт!',
    failHeadline: 'Корабли развернулись: на полках дефицит и двойные ценники!'
  }
};
