import type { MegaprojectDef } from '../engine/types';

export const MEGAPROJECTS: MegaprojectDef[] = [
  {
    id: 'mp_bridge',
    name: 'Северный мост',
    shortName: 'Сев. мост',
    description: 'Вантовый мост через северный пролив ускоряет торговлю.',
    bonusText: '+1 Казна каждые 2 хода',
    mapPos: { x: 116, y: 86 },
    accentHex: '#4BBFE0',
    icon: 'bridge'
  },
  {
    id: 'mp_dome',
    name: 'Орбитальный купол',
    shortName: 'Купол ПВО',
    description: 'Единая сеть радаров и спутников прикрывает небо державы.',
    bonusText: '−15% штрафов кризисов и войны',
    mapPos: { x: 196, y: 88 },
    accentHex: '#E5536A',
    icon: 'dome'
  },
  {
    id: 'mp_cryptohub',
    name: 'Крипто-хаб',
    shortName: 'Крипто-хаб',
    description: 'Суверенный дата-центр на холодном северном ветре.',
    bonusText: '+1 Техно каждые 2 хода',
    mapPos: { x: 122, y: 146 },
    accentHex: '#B48CE8',
    icon: 'chip'
  },
  {
    id: 'mp_canal',
    name: 'Транзитный канал',
    shortName: 'Канал',
    description: 'Степной коридор и шлюзы связывают порты с глубинкой.',
    bonusText: '+1 Казна и +1 Народ каждые 3 хода',
    mapPos: { x: 208, y: 166 },
    accentHex: '#3EC98A',
    icon: 'canal'
  },
  {
    id: 'mp_citadel',
    name: 'Горная цитадель',
    shortName: 'Цитадель',
    description: 'Укреплённый командный комплекс на каменном перевале.',
    bonusText: '−15% усталости войны в тылу',
    mapPos: { x: 228, y: 92 },
    accentHex: '#E6B85C',
    icon: 'mountain'
  },
  {
    id: 'mp_megaport',
    name: 'Нефритовый мегапорт',
    shortName: 'Мегапорт',
    description: 'Роботизированный глубоководный терминал на южном побережье.',
    bonusText: '+2 Казна каждые 3 хода',
    mapPos: { x: 215, y: 198 },
    accentHex: '#E88D5C',
    icon: 'anchor'
  }
];

export interface MetaShopItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  kind: 'cosmetic' | 'archive' | 'difficulty' | 'relic';
  accentHex: string;
}

export const META_SHOP_ITEMS: MetaShopItem[] = [
  {
    id: 'meta_gold_back',
    name: 'Золотая рубашка Таро',
    description: 'Переключаемая металлическая рубашка с филигранью для колоды.',
    cost: 25,
    kind: 'cosmetic',
    accentHex: '#E6B85C'
  },
  {
    id: 'meta_encyclopedia',
    name: 'Энциклопедия карт',
    description: 'Показывает прогресс открытых карт по всем колодам и державам.',
    cost: 35,
    kind: 'archive',
    accentHex: '#4BBFE0'
  },
  {
    id: 'meta_hardcore',
    name: 'Режим «Хардкор»',
    description: 'Негативные сдвиги ×1.25, но награда очков наследия ×1.5.',
    cost: 40,
    kind: 'difficulty',
    accentHex: '#E5536A'
  },
  {
    id: 'meta_chaos',
    name: 'Режим «Хаос»',
    description: 'Быстрее кризисы и дипфейки, волатильность ×1.15, очки ×1.5.',
    cost: 60,
    kind: 'difficulty',
    accentHex: '#B48CE8'
  },
  {
    id: 'meta_royal_seal',
    name: 'Сургучная печать',
    description: 'На старте +1 лояльности двум советникам и +1 ★ к каждому бонусу «Золотого баланса».',
    cost: 50,
    kind: 'relic',
    accentHex: '#9E2A2B'
  },
  {
    id: 'meta_crisis_dossier',
    name: 'Архивное досье',
    description: 'Совет при правителе откатывается на 1 мес. быстрее.',
    cost: 75,
    kind: 'relic',
    accentHex: '#1E6FA8'
  }
];
