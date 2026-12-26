import type { NationConfig, NeighborStatus } from '../engine/types';
import { assetUrl } from '../utils/assetUrl';

export const SOUTH_STRAIT_META = {
  id: 'nation_south_strait',
  name: 'Южный Пролив',
  shortName: 'Юж. Пролив',
  mapPos: { x: 158, y: 208 }
};

export function scoreToNeighborStatus(score: number, isWar = false): NeighborStatus {
  if (isWar) return 'war';
  if (score >= 2) return 'ally';
  if (score === 1) return 'trade';
  if (score === 0) return 'neutral';
  return 'tense';
}

export const NATIONS: NationConfig[] = [
  {
    id: 'nation_mediana',
    name: 'Республика Медиана',
    shortName: 'Медиана',
    motto: 'Баланс на лезвии мема и приказа',
    capitalName: 'Медиана',
    regionLabel: 'Центральный пояс',
    territoryName: 'Центральный округ',
    accentHex: '#E6B85C',
    secondaryHex: '#E5536A',
    emblemIcon: 'crown',
    crestUrl: assetUrl('sprites/nations/nation_mediana.jpg'),
    defaultLeaderId: 'char_vladimir_derzhavin',
    doctrineName: 'Вертикаль власти',
    doctrineDescription: '-30% штрафов от внешних конфликтов, торговли и кризисов.',
    selectionBuffModifierId: 'mod_buff_derzhavin',
    startingTrumpId: 'trump_direct_line',
    startingMeters: { public: 50, economy: 50, security: 50, tech: 50 },
    initialDiplomacy: {
      nation_steppe: 1,
      nation_portonord: 0,
      nation_mountain: 1,
      nation_east_dragon: 1,
      nation_west_bloc: -1,
      nation_south_strait: -1
    },
    mapPos: { x: 160, y: 118 }
  },
  {
    id: 'nation_steppe',
    name: 'Степной Союз (Алатау)',
    shortName: 'Алатау',
    motto: 'Транзит, сырьё и длинные горизонты',
    capitalName: 'Алатау',
    regionLabel: 'Восточная степь',
    territoryName: 'Степной транзит',
    accentHex: '#E6B85C',
    secondaryHex: '#3EC98A',
    emblemIcon: 'horse',
    crestUrl: assetUrl('sprites/nations/nation_steppe.jpg'),
    defaultLeaderId: 'char_elvira_key',
    doctrineName: 'Сигнал брошкой',
    doctrineDescription: 'Всегда видит ↑/↓ для Казны; падения Казны ослаблены на 25%.',
    selectionBuffModifierId: 'mod_buff_key',
    startingTrumpId: 'trump_key_rate_tranche',
    startingMeters: { public: 50, economy: 65, security: 45, tech: 40 },
    initialDiplomacy: {
      nation_mediana: 1,
      nation_portonord: 0,
      nation_mountain: 1,
      nation_east_dragon: 2,
      nation_west_bloc: 0,
      nation_south_strait: 0
    },
    mapPos: { x: 255, y: 145 }
  },
  {
    id: 'nation_portonord',
    name: 'Порто-Норд',
    shortName: 'Порто-Норд',
    motto: 'Северные гавани и свободный шифр',
    capitalName: 'Норд-Гавань',
    regionLabel: 'Северное море',
    territoryName: 'Гавань Порто-Норда',
    accentHex: '#4BBFE0',
    secondaryHex: '#3EC98A',
    emblemIcon: 'anchor',
    crestUrl: assetUrl('sprites/nations/nation_portonord.jpg'),
    defaultLeaderId: 'char_pavel_cipher',
    doctrineName: 'Сквозное шифрование',
    doctrineDescription: 'Иммунитет к Туману Медиа; доп. подсказка и ×2 бонус за дипфейки.',
    selectionBuffModifierId: 'mod_buff_cipher',
    startingTrumpId: 'trump_ice_bath',
    startingMeters: { public: 55, economy: 60, security: 40, tech: 45 },
    initialDiplomacy: {
      nation_mediana: 0,
      nation_steppe: 0,
      nation_mountain: 1,
      nation_east_dragon: 0,
      nation_west_bloc: 2,
      nation_south_strait: -1
    },
    mapPos: { x: 75, y: 55 }
  },
  {
    id: 'nation_mountain',
    name: 'Горная Республика',
    shortName: 'Кавказия',
    motto: 'Неприступные перевалы и твёрдое слово',
    capitalName: 'Каменный Перевал',
    regionLabel: 'Северный хребет',
    territoryName: 'Каменный Перевал',
    accentHex: '#E5536A',
    secondaryHex: '#E6B85C',
    emblemIcon: 'mountain',
    crestUrl: assetUrl('sprites/nations/nation_mountain.jpg'),
    defaultLeaderId: 'char_general_gromov',
    doctrineName: 'Режим тишины',
    doctrineDescription: 'Штрафы от бунтов, утечек и дипфейков -40%; силовой порог Выборов 55.',
    selectionBuffModifierId: 'mod_buff_gromov',
    startingTrumpId: 'trump_red_folder_veto',
    startingMeters: { public: 45, economy: 40, security: 70, tech: 45 },
    initialDiplomacy: {
      nation_mediana: 1,
      nation_steppe: 1,
      nation_portonord: 0,
      nation_east_dragon: 0,
      nation_west_bloc: -1,
      nation_south_strait: -2
    },
    mapPos: { x: 245, y: 60 }
  },
  {
    id: 'nation_east_dragon',
    name: 'Восточный Техно-Дракон',
    shortName: 'Техно-Дракон',
    motto: 'Стратегия на сто лет и быстрые порты',
    capitalName: 'Нефрит-Сити',
    regionLabel: 'Дальний Восток',
    territoryName: 'Нефритовый причал',
    accentHex: '#E88D5C',
    secondaryHex: '#E6B85C',
    emblemIcon: 'dragon',
    crestUrl: assetUrl('sprites/nations/nation_east_dragon.jpg'),
    defaultLeaderId: 'char_chairman_wei',
    doctrineName: 'Стратегия на 100 лет',
    doctrineDescription: 'Все Указы действуют на +3 хода дольше; Кризисы выдерживают 4 эскалации.',
    selectionBuffModifierId: 'mod_buff_wei',
    startingTrumpId: 'trump_long_plan',
    startingMeters: { public: 40, economy: 60, security: 45, tech: 55 },
    initialDiplomacy: {
      nation_mediana: 1,
      nation_steppe: 2,
      nation_portonord: 0,
      nation_mountain: 0,
      nation_west_bloc: -1,
      nation_south_strait: 1
    },
    mapPos: { x: 270, y: 205 }
  },
  {
    id: 'nation_west_bloc',
    name: 'Западный Блок',
    shortName: 'Западный Блок',
    motto: 'Пошлины, шоу и искусство сделки',
    capitalName: 'Голд-Харбор',
    regionLabel: 'Западный берег',
    territoryName: 'Западный шельф',
    accentHex: '#4BBFE0',
    secondaryHex: '#E6B85C',
    emblemIcon: 'eagle',
    crestUrl: assetUrl('sprites/nations/nation_west_bloc.jpg'),
    defaultLeaderId: 'char_ronald_gold',
    doctrineName: 'Искусство Сделки',
    doctrineDescription: '+25% к плюсам Казны; торговые конфликты не бьют по Народу при выборе.',
    selectionBuffModifierId: 'mod_buff_gold',
    startingTrumpId: 'trump_mega_tariff',
    startingMeters: { public: 45, economy: 65, security: 35, tech: 55 },
    initialDiplomacy: {
      nation_mediana: -1,
      nation_steppe: 0,
      nation_portonord: 2,
      nation_mountain: -1,
      nation_east_dragon: -1,
      nation_south_strait: 1
    },
    mapPos: { x: 52, y: 155 }
  }
];
