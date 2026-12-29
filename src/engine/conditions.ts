import type { ComparisonOp, Condition, GameState } from './types';

export function compareNumbers(actual: number, op: ComparisonOp, target: number): boolean {
  switch (op) {
    case 'lt':
      return actual < target;
    case 'lte':
      return actual <= target;
    case 'eq':
      return actual === target;
    case 'gte':
      return actual >= target;
    case 'gt':
      return actual > target;
    case 'neq':
      return actual !== target;
  }
}

export function evaluateCondition(condition: Condition, state: GameState): boolean {
  switch (condition.type) {
    case 'meter':
      return compareNumbers(state.meters[condition.meter], condition.op, condition.value);
    case 'flag':
      return state.flags[condition.flag] === condition.expected;
    case 'loyalty':
      return compareNumbers(state.loyalty[condition.characterId] ?? 0, condition.op, condition.value);
    case 'hasModifier': {
      const has = state.activeModifiers.some((m) => m.modifierId === condition.modifierId);
      return has === condition.expected;
    }
    case 'turn':
      return compareNumbers(state.turn, condition.op, condition.value);
    case 'term':
      return compareNumbers(state.term, condition.op, condition.value);
    case 'chapter':
      return state.chapterId === condition.chapterId;
    case 'leader':
      return state.leaderId === condition.leaderId;
    case 'nation':
      return state.mode === 'nation' && state.nationId === condition.nationId;
    case 'and':
      return condition.conditions.every((c) => evaluateCondition(c, state));
    case 'or':
      return condition.conditions.some((c) => evaluateCondition(c, state));
    case 'not':
      return !evaluateCondition(condition.condition, state);
  }
}

export function evaluateAllConditions(conditions: Condition[] | undefined, state: GameState): boolean {
  if (!conditions || conditions.length === 0) return true;
  return conditions.every((c) => evaluateCondition(c, state));
}
