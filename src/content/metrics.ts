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
    color: '#3BE08A',
    description: 'Рейтинг, хайп, соцсети, улица и доверие граждан'
  },
  {
    key: 'economy',
    label: 'Казна',
    shortLabel: 'КАЗ',
    color: '#F5B82E',
    description: 'Бюджет, рынок, валюта, акции и корпорации'
  },
  {
    key: 'security',
    label: 'Сила',
    shortLabel: 'СИЛ',
    color: '#FF4D6A',
    description: 'Армия, спецслужбы, полиция, границы и порядок'
  },
  {
    key: 'tech',
    label: 'Техно',
    shortLabel: 'ТЕХ',
    color: '#42C5FF',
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
