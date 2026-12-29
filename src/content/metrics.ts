import type { MeterKey } from '../engine/types';

export interface MeterMeta {
  key: MeterKey;
  label: string;
  shortLabel: string;
  color: string;
  description: string;
}

export const METERS: MeterMeta[] = [
  {
    key: 'public',
    label: 'Народ',
    shortLabel: 'НАР',
    color: '#1E8A58',
    description: 'Рейтинг, хайп, соцсети, улица и доверие граждан'
  },
  {
    key: 'economy',
    label: 'Казна',
    shortLabel: 'КАЗ',
    color: '#C68B1B',
    description: 'Бюджет, рынок, валюта, акции и корпорации'
  },
  {
    key: 'security',
    label: 'Сила',
    shortLabel: 'СИЛ',
    color: '#B02A34',
    description: 'Армия, спецслужбы, полиция, границы и порядок'
  },
  {
    key: 'tech',
    label: 'Техно',
    shortLabel: 'ТЕХ',
    color: '#1E6FA8',
    description: 'ИИ, облака, связь, алгоритмы и дата-центры'
  }
];

export const METERS_BY_KEY: Record<MeterKey, MeterMeta> = METERS.reduce(
  (acc, m) => {
    acc[m.key] = m;
    return acc;
  },
  {} as Record<MeterKey, MeterMeta>
);
