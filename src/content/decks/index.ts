import { CHAPTERS } from '../chapters';
import { CHARACTERS } from '../characters';
import { CRISES } from '../crises';
import { ENDINGS } from '../endings';
import { PLAYABLE_LEADERS } from '../leaders';
import { MEGAPROJECTS } from '../megaprojects';
import { MODIFIERS, TRUMPS } from '../modifiers';
import { NATIONS } from '../nations';
import type { Card, ContentDatabase } from '../../engine/types';
import { ARC_AND_SPECIAL_CARDS } from './arcsAndSpecials';
import { CHAPTER_STORY_CARDS } from './chapterStories';
import { CHARACTER_CLIMAX_CARDS } from './characterClimaxes';
import { CONSEQUENCE_CARDS } from './consequences';
import { CORE_CARDS } from './core';
import { DOMESTIC_STORY_CARDS } from './domesticStories';
import { NEIGHBORS_CARDS } from './neighborsAndDiplomacy';
import { ONBOARDING_CARDS } from './onboarding';
import { SECRET_OPS_CARDS } from './secretOpsAndEvents';
import { WARFARE_CARDS } from './warfareAndMilitary';
import { DRAGON_CAMPAIGN_CARDS } from './nations/dragonCampaign';
import { MEDIANA_CAMPAIGN_CARDS } from './nations/medianaCampaign';
import { MOUNTAIN_CAMPAIGN_CARDS } from './nations/mountainCampaign';
import { PORTONORD_CAMPAIGN_CARDS } from './nations/portonordCampaign';
import { STEPPE_CAMPAIGN_CARDS } from './nations/steppeCampaign';
import { WEST_CAMPAIGN_CARDS } from './nations/westCampaign';

const ALL_CARDS: Card[] = [
  ...ONBOARDING_CARDS,
  ...CONSEQUENCE_CARDS,
  ...CORE_CARDS,
  ...CHAPTER_STORY_CARDS,
  ...CHARACTER_CLIMAX_CARDS,
  ...ARC_AND_SPECIAL_CARDS,
  ...WARFARE_CARDS,
  ...NEIGHBORS_CARDS,
  ...DOMESTIC_STORY_CARDS,
  ...SECRET_OPS_CARDS,
  ...MEDIANA_CAMPAIGN_CARDS,
  ...STEPPE_CAMPAIGN_CARDS,
  ...PORTONORD_CAMPAIGN_CARDS,
  ...MOUNTAIN_CAMPAIGN_CARDS,
  ...DRAGON_CAMPAIGN_CARDS,
  ...WEST_CAMPAIGN_CARDS
];

const cardsById: Record<string, Card> = {};
for (const card of ALL_CARDS) {
  cardsById[card.id] = card;
}

export const CONTENT_DB: ContentDatabase = {
  chapters: CHAPTERS,
  characters: CHARACTERS,
  leaders: PLAYABLE_LEADERS,
  nations: NATIONS,
  megaprojects: MEGAPROJECTS,
  modifiers: MODIFIERS,
  trumps: TRUMPS,
  crises: CRISES,
  endings: ENDINGS,
  cards: ALL_CARDS,
  cardsById,
  evergreenCardIds: ALL_CARDS.filter((c) => c.kind === 'evergreen').map((c) => c.id),
  deathCardIdsByEnding: {
    public_min: 'card_death_public_min',
    public_max: 'card_death_public_max',
    economy_min: 'card_death_economy_min',
    economy_max: 'card_death_economy_max',
    security_min: 'card_death_security_min',
    security_max: 'card_death_security_max',
    tech_min: 'card_death_tech_min',
    tech_max: 'card_death_tech_max'
  }
};

export function validateContentDb(db: ContentDatabase): string[] {
  const errors: string[] = [];
  const seenCardIds = new Set<string>();

  for (const card of db.cards) {
    if (seenCardIds.has(card.id)) errors.push(`Duplicate card id: ${card.id}`);
    seenCardIds.add(card.id);

    if (!db.characters[card.characterId]) {
      errors.push(`Card ${card.id} references unknown character ${card.characterId}`);
    }
    if (card.substituteCharacterId && !db.characters[card.substituteCharacterId]) {
      errors.push(`Card ${card.id} unknown substituteCharacterId ${card.substituteCharacterId}`);
    }
    for (const choice of [card.left, card.right]) {
      if (choice.nextCardId && !db.cardsById[choice.nextCardId]) {
        errors.push(`Card ${card.id} nextCardId missing: ${choice.nextCardId}`);
      }
      for (const eff of choice.effects) {
        if (eff.type === 'addModifier' && !db.modifiers[eff.modifierId]) {
          errors.push(`Card ${card.id} modifier missing: ${eff.modifierId}`);
        }
        if (eff.type === 'scheduleEvent' && eff.payloadCardId && !db.cardsById[eff.payloadCardId]) {
          errors.push(`Card ${card.id} payloadCardId missing: ${eff.payloadCardId}`);
        }
        if (eff.type === 'endRun' && !db.endings[eff.endingId]) {
          errors.push(`Card ${card.id} ending missing: ${eff.endingId}`);
        }
      }
    }
  }

  for (const char of Object.values(db.characters)) {
    if (char.betrayalCardId && !db.cardsById[char.betrayalCardId]) {
      errors.push(`Character ${char.id} missing betrayalCardId: ${char.betrayalCardId}`);
    }
    if (char.allyCardId && !db.cardsById[char.allyCardId]) {
      errors.push(`Character ${char.id} missing allyCardId: ${char.allyCardId}`);
    }
  }

  if (db.leaders.length !== 12) {
    errors.push(`Expected 12 playable leaders, got ${db.leaders.length}`);
  }
  for (const leader of db.leaders) {
    const sum =
      leader.startingMeters.public +
      leader.startingMeters.economy +
      leader.startingMeters.security +
      leader.startingMeters.tech;
    if (sum !== 200) {
      errors.push(`Leader ${leader.id} starting meters sum to ${sum}, expected 200`);
    }
    if (!db.characters[leader.characterId]) {
      errors.push(`Leader ${leader.id} references missing character`);
    }
    if (!db.modifiers[leader.selectionBuffModifierId]) {
      errors.push(`Leader ${leader.id} missing buff modifier ${leader.selectionBuffModifierId}`);
    }
    if (!db.trumps[leader.startingTrumpId]) {
      errors.push(`Leader ${leader.id} missing trump ${leader.startingTrumpId}`);
    }
  }

  for (const crisis of Object.values(db.crises)) {
    if (!db.cardsById[crisis.startCardId]) {
      errors.push(`Crisis ${crisis.id} startCardId missing: ${crisis.startCardId}`);
    }
    for (const sid of crisis.stepCardIds) {
      if (!db.cardsById[sid]) errors.push(`Crisis ${crisis.id} stepCardId missing: ${sid}`);
    }
  }

  for (const nation of db.nations) {
    const sum =
      nation.startingMeters.public +
      nation.startingMeters.economy +
      nation.startingMeters.security +
      nation.startingMeters.tech;
    if (sum !== 200) {
      errors.push(`Nation ${nation.id} starting meters sum to ${sum}, expected 200`);
    }
    if (!db.characters[nation.defaultLeaderId]) {
      errors.push(`Nation ${nation.id} missing defaultLeaderId ${nation.defaultLeaderId}`);
    }
    if (!db.modifiers[nation.selectionBuffModifierId]) {
      errors.push(`Nation ${nation.id} missing buff modifier ${nation.selectionBuffModifierId}`);
    }
    if (!db.trumps[nation.startingTrumpId]) {
      errors.push(`Nation ${nation.id} missing trump ${nation.startingTrumpId}`);
    }
  }

  return errors;
}
