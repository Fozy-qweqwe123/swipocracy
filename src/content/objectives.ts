import { nextRandom } from '../engine/prng';
import type { RunObjective, RunObjectiveTemplate } from '../engine/types';

export const OBJECTIVE_TEMPLATES: RunObjectiveTemplate[] = [
  {
    id: 'obj_reach_ch2',
    title: 'Пережить хайп',
    description: 'Доживи до Главы II (месяц 11)',
    kind: 'reach_chapter',
    chapterId: 'ch2_tariffs',
    target: 11,
    rewardPoints: 15
  },
  {
    id: 'obj_survive_20',
    title: 'Два года у руля',
    description: 'Продержись 20 месяцев в кресле',
    kind: 'survive_turns',
    target: 20,
    rewardPoints: 20
  },
  {
    id: 'obj_survive_36',
    title: 'Триумф стабильности',
    description: 'Продержись 36 месяцев подряд',
    kind: 'survive_turns',
    target: 36,
    rewardPoints: 30
  },
  {
    id: 'obj_reach_election',
    title: 'Дойти до урны',
    description: 'Дойди до предвыборной гонки (мес. 45)',
    kind: 'reach_election',
    target: 45,
    rewardPoints: 35
  },
  {
    id: 'obj_two_trumps',
    title: 'Картёжник власти',
    description: 'Активируй Козырь 2 раза за срок',
    kind: 'use_trump',
    target: 2,
    rewardPoints: 15
  },
  {
    id: 'obj_two_policies',
    title: 'Мастер указов',
    description: 'Введи 2 разных Указа за срок',
    kind: 'enact_policies',
    target: 2,
    rewardPoints: 15
  },
  {
    id: 'obj_two_allies',
    title: 'Свой круг',
    description: 'Завоюй доверие 2 героев (+2 лояльности)',
    kind: 'ally_count',
    target: 2,
    rewardPoints: 20
  },
  {
    id: 'obj_survive_crisis',
    title: 'Холодная голова',
    description: 'Успешно переживи любой Кризис',
    kind: 'survive_crisis',
    target: 1,
    rewardPoints: 25
  },
  {
    id: 'obj_catch_deepfake',
    title: 'Детектор лжи',
    description: 'Разоблачи хотя бы 1 дипфейк',
    kind: 'catch_deepfake',
    target: 1,
    rewardPoints: 25
  },
  {
    id: 'obj_comfort_streak',
    title: 'Золотая середина',
    description: 'Удержи все шкалы в 30–70 четыре хода подряд',
    kind: 'comfort_streak',
    target: 4,
    rewardPoints: 20
  },
  {
    id: 'obj_public_75',
    title: 'Любимец Рунета',
    description: 'Подними Народ до 75+',
    kind: 'meter_high',
    meter: 'public',
    target: 75,
    rewardPoints: 15
  },
  {
    id: 'obj_economy_75',
    title: 'Полная казна',
    description: 'Подними Казну до 75+',
    kind: 'meter_high',
    meter: 'economy',
    target: 75,
    rewardPoints: 15
  },
  {
    id: 'obj_security_75',
    title: 'Железный порядок',
    description: 'Подними Силу до 75+',
    kind: 'meter_high',
    meter: 'security',
    target: 75,
    rewardPoints: 15
  },
  {
    id: 'obj_tech_75',
    title: 'Цифровой рывок',
    description: 'Подними Техно до 75+',
    kind: 'meter_high',
    meter: 'tech',
    target: 75,
    rewardPoints: 15
  },
  {
    id: 'obj_two_crises',
    title: 'Железный нерв',
    description: 'Успешно переживи 2 кризиса за срок',
    kind: 'survive_crisis',
    target: 2,
    rewardPoints: 35
  },
  {
    id: 'obj_three_policies',
    title: 'Государственный архитектор',
    description: 'Введи 3 разных Указа за срок',
    kind: 'enact_policies',
    target: 3,
    rewardPoints: 25
  },
  {
    id: 'obj_three_allies',
    title: 'Коалиция силы',
    description: 'Завоюй доверие 3 героев (+2 лояльности)',
    kind: 'ally_count',
    target: 3,
    rewardPoints: 30
  },
  {
    id: 'obj_security_80',
    title: 'Неприступная крепость',
    description: 'Подними Силу до 80+',
    kind: 'meter_high',
    meter: 'security',
    target: 80,
    rewardPoints: 20
  }
];

export function pickRunObjectives(
  prngState: number,
  count = 3
): { objectives: RunObjective[]; nextPrngState: number } {
  let prng = prngState;
  // Группируем по категориям, чтобы задачи в забеге не дублировали друг друга
  const earlyPool = OBJECTIVE_TEMPLATES.filter((t) =>
    ['obj_reach_ch2', 'obj_two_trumps', 'obj_two_policies', 'obj_three_policies', 'obj_comfort_streak'].includes(t.id)
  );
  const meterPool = OBJECTIVE_TEMPLATES.filter((t) => t.kind === 'meter_high');
  const midPool = OBJECTIVE_TEMPLATES.filter((t) =>
    ['obj_two_allies', 'obj_three_allies', 'obj_survive_20', 'obj_survive_crisis', 'obj_two_crises', 'obj_survive_36', 'obj_reach_election', 'obj_catch_deepfake'].includes(t.id)
  );

  const chosen: RunObjective[] = [];
  for (const pool of [earlyPool, meterPool, midPool]) {
    if (chosen.length >= count || pool.length === 0) break;
    const roll = nextRandom(prng);
    prng = roll.nextState;
    const tpl = pool[Math.floor(roll.value * pool.length)];
    chosen.push({ ...tpl, progress: 0, completed: false });
  }

  return { objectives: chosen, nextPrngState: prng };
}
