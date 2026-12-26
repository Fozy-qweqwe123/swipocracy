import { CONTENT_DB } from '../../content/decks';
import { computeSwipePreview, getEffectiveCrisisEscalationMax } from '../../engine/rules';
import type { Card, GameState } from '../../engine/types';

export { computeSwipePreview };

export function getCardStageBadge(
  card: Card,
  gameState: GameState
): { label: string; color: string; isConsequence?: boolean } | null {
  if (card.kind === 'death') return { label: 'КОНЕЦ ПРАВЛЕНИЯ', color: '#E5536A' };
  if (card.consequenceOf) {
    return {
      label: `↺ ПОСЛЕДСТВИЕ: ${card.consequenceOf}`,
      color: '#E6B85C',
      isConsequence: true
    };
  }
  if (card.kind === 'election') return { label: 'ПРЕДВЫБОРНАЯ ГОНКА', color: '#E6B85C' };
  if (card.kind === 'crisis' || gameState.activeCrisis) {
    const crId = gameState.activeCrisis?.crisisId ?? card.crisisId;
    const baseMax = (crId && CONTENT_DB.crises[crId]?.escalationMax) || 3;
    const maxEsc = getEffectiveCrisisEscalationMax(baseMax, gameState, CONTENT_DB);
    const esc = gameState.activeCrisis?.escalation ?? 0;
    return { label: `КРИЗИС • ЭСКАЛАЦИЯ ${esc}/${maxEsc}`, color: '#E5536A' };
  }
  if (card.kind === 'character_climax') return { label: 'СУДЬБОНОСНОЕ РЕШЕНИЕ', color: '#B48CE8' };
  if (card.isOpening && gameState.turn === 1) {
    return { label: 'ПЕРВЫЙ ДЕНЬ В КРЕСЛЕ', color: '#E6B85C' };
  }
  if (card.tags.includes('war') || card.tags.includes('military')) {
    return { label: '⚔ ВОЕННЫЙ СОВЕТ', color: '#E5536A' };
  }
  if (card.tags.includes('neighbors')) {
    return { label: '⚑ СОСЕДНИЕ СТРАНЫ', color: '#3EC98A' };
  }
  if (card.tags.includes('intrigue')) {
    return { label: '★ СЮЖЕТНАЯ ИНТРИГА', color: '#B48CE8' };
  }
  return null;
}
