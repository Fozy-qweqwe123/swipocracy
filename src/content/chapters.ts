import type { Chapter } from '../engine/types';

export const CHAPTERS: Chapter[] = [
  {
    id: 'ch1_honeymoon',
    order: 1,
    eraLabel: '2025–2026',
    name: 'Медовый месяц и хайп',
    description: 'Первые обещания, раздача портфелей и война за мемы.',
    minTurn: 1,
    maxTurn: 10,
    baseVolatilityMultiplier: 1.0,
    themeAccentHex: '#3BE08A'
  },
  {
    id: 'ch2_tariffs',
    order: 2,
    eraLabel: '2027–2028',
    name: 'Турбулентность и тарифы',
    description: 'Торговые войны, отложенная инфляция и ультиматумы банков.',
    minTurn: 11,
    maxTurn: 20,
    baseVolatilityMultiplier: 1.08,
    themeAccentHex: '#F5B82E'
  },
  {
    id: 'ch3_algorithms',
    order: 3,
    eraLabel: '2029–2031',
    name: 'Эра алгоритмов и дипфейков',
    description: 'Осторожно: среди звонков прячутся подделки и Self-Deepfake!',
    minTurn: 21,
    maxTurn: 32,
    baseVolatilityMultiplier: 1.12,
    themeAccentHex: '#42C5FF',
    deepfakeChance: 0.25
  },
  {
    id: 'ch4_cold_divide',
    order: 4,
    eraLabel: '2032–2033',
    name: 'Холодный передел',
    description: 'Битва за энергию, чипы, редкозёмы и союзы сверхдержав.',
    minTurn: 33,
    maxTurn: 42,
    baseVolatilityMultiplier: 1.18,
    themeAccentHex: '#FB923C'
  },
  {
    id: 'ch5_summit_2035',
    order: 5,
    eraLabel: '2034–2035+',
    name: 'Мировой Саммит 2035',
    description: 'Финальные выборы и расплата за все решения срока.',
    minTurn: 43,
    maxTurn: 9999,
    baseVolatilityMultiplier: 1.24,
    themeAccentHex: '#FF4D6A'
  }
];
