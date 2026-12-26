import type { ReputationTraitDef, ReputationTraitId } from '../engine/types';

export const REPUTATION_TRAITS: Record<ReputationTraitId, ReputationTraitDef> = {
  hawk: {
    id: 'hawk',
    name: 'Ястреб',
    badge: 'ЯСТРЕБ',
    accentHex: '#E5536A',
    description: '+15% к плюсам Силы и военным решениям.'
  },
  peacemaker: {
    id: 'peacemaker',
    name: 'Миротворец',
    badge: 'МИРОТВОРЕЦ',
    accentHex: '#3EC98A',
    description: '-15% к штрафам на внешних, соседских и кризисных картах.'
  },
  oligarch: {
    id: 'oligarch',
    name: 'Олигарх',
    badge: 'ОЛИГАРХ',
    accentHex: '#E6B85C',
    description: '+15% к плюсам Казны.'
  },
  technocrat: {
    id: 'technocrat',
    name: 'Технократ',
    badge: 'ТЕХНОКРАТ',
    accentHex: '#4BBFE0',
    description: '+15% к плюсам Техно.'
  },
  tribune: {
    id: 'tribune',
    name: 'Народный трибун',
    badge: 'ТРИБУН',
    accentHex: '#B48CE8',
    description: '+15% к плюсам Народа.'
  }
};

export function createEmptyReputationScores(): Record<ReputationTraitId, number> {
  return {
    hawk: 0,
    peacemaker: 0,
    oligarch: 0,
    technocrat: 0,
    tribune: 0
  };
}
