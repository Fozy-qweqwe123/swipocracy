import type { VoicePitch } from '../audio/soundEngine';

export type MeterKey = 'public' | 'economy' | 'security' | 'tech';
export type MeterState = Record<MeterKey, number>;
export type MeterDelta = Partial<Record<MeterKey, number>>;

export type FogMode = 'none' | 'magnitude_hidden' | 'full_fog' | 'sign_revealed';
export type SwipeDirection = 'left' | 'right';
export type ComparisonOp = 'lt' | 'lte' | 'eq' | 'gte' | 'gt' | 'neq';
export type Expression = 'neutral' | 'approve' | 'reject' | 'shock' | 'smug';
export type FactionId = 'tech' | 'finance' | 'military' | 'media' | 'street' | 'foreign';

export type GameMode = 'nation' | 'hero';
export type NeighborStatus = 'ally' | 'trade' | 'neutral' | 'tense' | 'war';
export type NationEmblem = 'crown' | 'horse' | 'anchor' | 'mountain' | 'dragon' | 'eagle';
export type ReputationTraitId = 'hawk' | 'peacemaker' | 'oligarch' | 'technocrat' | 'tribune';
export type CabinetActionId =
  | 'summon_advisor'
  | 'diplomatic_envoy'
  | 'snap_drills'
  | 'secret_audit';
export type MapActionId = 'trade_pact' | 'defense_pact' | 'spy_network' | 'ultimatum';
export type MegaprojectId =
  | 'mp_bridge'
  | 'mp_dome'
  | 'mp_cryptohub'
  | 'mp_canal'
  | 'mp_citadel'
  | 'mp_megaport';
export type RunModifierMode = 'normal' | 'hardcore' | 'chaos';
export type DeckBackStyle = 'classic' | 'gold';
export type RunRank = 'S' | 'A' | 'B' | 'C' | 'D';

export interface RunScoreBreakdown {
  rank: RunRank;
  totalPoints: number;
  items: { label: string; points: number }[];
}

export interface MegaprojectDef {
  id: MegaprojectId;
  name: string;
  shortName: string;
  description: string;
  bonusText: string;
  mapPos: { x: number; y: number };
  accentHex: string;
  icon: string;
}

export interface NeighborPactEvent {
  id: string;
  a: string;
  b: string;
  kind: 'trade' | 'defense' | 'feud';
  turn: number;
  label: string;
}

export interface NationConfig {
  id: string;
  name: string;
  shortName: string;
  motto: string;
  capitalName: string;
  regionLabel: string;
  territoryName?: string;
  accentHex: string;
  secondaryHex: string;
  emblemIcon: NationEmblem;
  crestUrl?: string;
  defaultLeaderId: string;
  doctrineName: string;
  doctrineDescription: string;
  selectionBuffModifierId: string;
  startingTrumpId: string;
  startingMeters: MeterState;
  initialDiplomacy: Record<string, number>;
  mapPos: { x: number; y: number };
}

export interface NeighborRelationState {
  nationId: string;
  name: string;
  shortName: string;
  score: number;
  status: NeighborStatus;
}

export interface WarTheaterState {
  enemyNationId: string;
  enemyName: string;
  frontline: number; // -3 .. +3
  warExhaustion: number; // 0 .. 100
  startedTurn: number;
  battleLog: string[];
}

export interface ReputationTraitDef {
  id: ReputationTraitId;
  name: string;
  badge: string;
  accentHex: string;
  description: string;
}

export interface YearlyReport {
  year: number;
  headline: string;
  highlights: string[];
  territoriesCount: number;
  warsActive: boolean;
  traits: ReputationTraitId[];
  bonusText: string;
}

export interface WorldLegacySnapshot {
  lastLeaderName: string;
  lastNationName?: string;
  lastEndingTitle: string;
  capitalName: string;
  controlledTerritories: string[];
  worldTags: { tag: string; label: string }[];
  neighborScores: Record<string, number>;
  yearEnded: number;
}

export type Condition =
  | { type: 'meter'; meter: MeterKey; op: ComparisonOp; value: number }
  | { type: 'flag'; flag: string; expected: boolean | string | number }
  | { type: 'loyalty'; characterId: string; op: ComparisonOp; value: number }
  | { type: 'hasModifier'; modifierId: string; expected: boolean }
  | { type: 'turn'; op: ComparisonOp; value: number }
  | { type: 'term'; op: ComparisonOp; value: number }
  | { type: 'chapter'; chapterId: string }
  | { type: 'leader'; leaderId: string }
  | { type: 'nation'; nationId: string }
  | { type: 'and'; conditions: Condition[] }
  | { type: 'or'; conditions: Condition[] }
  | { type: 'not'; condition: Condition };

export type Effect =
  | { type: 'meter'; deltas: MeterDelta; ignoreScaling?: boolean }
  | { type: 'setFlag'; flag: string; value: boolean | string | number }
  | { type: 'loyalty'; characterId: string; delta: number }
  | { type: 'addModifier'; modifierId: string; durationOverride?: number }
  | { type: 'removeModifier'; modifierId: string }
  | {
      type: 'scheduleEvent';
      eventId: string;
      delayTurns: number;
      priority?: number;
      tags?: string[];
      tickerStages: string[];
      payloadCardId?: string;
      instantEffects?: Effect[];
    }
  | { type: 'cancelEvent'; byEventId?: string; byTag?: string }
  | { type: 'newsTicker'; headline: string; tone?: 'neutral' | 'alert' | 'meme' }
  | { type: 'startCrisis'; crisisId: string }
  | { type: 'advanceCrisis'; escalationDelta: number; progressDelta?: number }
  | { type: 'resolveCrisis'; outcome: 'success' | 'fail' }
  | { type: 'setCapitalName'; name: string }
  | { type: 'addWorldTag'; tag: string; label: string }
  | { type: 'unlockMeta'; kind: 'ending' | 'chapter' | 'leader' | 'cardPack'; id: string }
  | { type: 'endRun'; endingId: string; isVictory?: boolean };

export interface Choice {
  label: string;
  tone?: 'populist' | 'hawk' | 'tech' | 'cynical' | 'diplomatic';
  emotion?: Expression;
  effects: Effect[];
  nextCardId?: string;
  showEchoHint?: boolean;
  outcomeTicker?: string;
}

export type CardKind =
  | 'standard'
  | 'story'
  | 'delayed_payoff'
  | 'crisis'
  | 'election'
  | 'character_climax'
  | 'deepfake'
  | 'death'
  | 'evergreen';

export type DeepfakeArtifact = 'extra_finger' | 'eye_mismatch' | 'accessory_glitch';

export interface Card {
  id: string;
  kind: CardKind;
  characterId: string;
  chapterIds: string[];
  tags: string[];
  prompt: string;
  left: Choice;
  right: Choice;
  conditions?: Condition[];
  weight: number;
  cooldownTurns?: number;
  minTurn?: number;
  maxTurn?: number;
  oncePerRun?: boolean;
  onceEver?: boolean;
  urgent?: boolean;
  crisisId?: string;
  fogOverride?: FogMode;
  deepfakeArtifact?: DeepfakeArtifact;
  deepfakeHintText?: string;
  substituteCharacterId?: string;
  allowSelfDeepfake?: boolean;
  isDeepfakeTrapSide?: SwipeDirection;
  consequenceOf?: string;
  isOpening?: boolean;
  openingForLeaderIds?: string[];
}

export type RunObjectiveKind =
  | 'reach_chapter'
  | 'catch_deepfake'
  | 'ally_count'
  | 'use_trump'
  | 'survive_crisis'
  | 'enact_policies'
  | 'comfort_streak'
  | 'meter_high'
  | 'survive_turns'
  | 'reach_election';

export interface RunObjectiveTemplate {
  id: string;
  title: string;
  description: string;
  kind: RunObjectiveKind;
  target: number;
  meter?: MeterKey;
  chapterId?: string;
  rewardPoints: number;
}

export interface RunObjective extends RunObjectiveTemplate {
  progress: number;
  completed: boolean;
}

export interface Character {
  id: string;
  name: string;
  shortName: string;
  role: string;
  bio: string;
  faction: FactionId;
  portraitUrl: string;
  primaryMeter: MeterKey;
  accentHex: string;
  voicePitch: VoicePitch;
  initialLoyalty: number;
  deepfakePortraitUrl?: string;
  allySaveConfig?: {
    triggerMeter: MeterKey;
    triggerEdge: 'low' | 'high' | 'both';
    restoreTo: number;
    costEffects: Effect[];
    headline: string;
  };
  betrayalCardId?: string;
  allyCardId?: string;
}

export interface ThresholdTrigger {
  meter: MeterKey;
  op: ComparisonOp;
  value: number;
  consumeOnTrigger: boolean;
  effects: Effect[];
  headline: string;
}

export interface Modifier {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  kind: 'policy' | 'debuff' | 'crisis_effect' | 'leader_buff';
  icon: string;
  accentHex: string;
  durationTurns: number | null;
  tags?: string[];
  perTurnEffects?: Effect[];
  deltaMultipliers?: Partial<Record<`${MeterKey}Positive` | `${MeterKey}Negative`, number>>;
  onThresholdTriggers?: ThresholdTrigger[];
  fogOverride?: FogMode;
  crisisEscalationBonus?: number;
  policyDurationBonus?: number;
  trumpCooldownDelta?: number;
  revealMeterSign?: MeterKey;
  electionAdminThresholdOverride?: number;
  deepfakeRewardMultiplier?: number;
  // Специфические флаги баффов 10 героев
  tradeNoPublicLoss?: boolean;
  mediaScandalPublicReduce?: number; // напр. 0.30 = -30%
  protestScandalDeepfakeReduce?: number; // напр. 0.40 = -40%
  immuneToFog?: boolean;
  memeFlipEveryTurns?: number; // Хайп: 10
  aiPolicyEconomyBonus?: number; // Оракул: +3
  highlightSafeChoiceOnDanger?: boolean; // Оракул
  streetStabilizeRange?: [number, number]; // Норд: [45, 75]
  ecoBonus?: boolean; // Норд
  alwaysShowTelemetry?: boolean; // Линк / Цензор
  autoTechShieldOnce?: boolean; // Линк / Цензор
  foreignCrisisReduce?: number;
  cultureMediaBoost?: number;
  // Специфические флаги государственных доктрин
  per3TurnEconomy?: number;
  per4TurnTech?: number;
  warDefenseBonus?: number;
  cabinetCooldownDelta?: number;
  techPositiveBonus?: number;
}

export interface TrumpCard {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  cooldownTurns: number;
  actionType:
    | 'direct_line'
    | 'ice_bath'
    | 'express_design'
    | 'fifty_mil_donate'
    | 'red_folder_veto'
    | 'mega_tariff'
    | 'shitpost_cancel'
    | 'long_plan'
    | 'key_rate_tranche'
    | 'ban_agenda'
    | 'patch_vnext'
    | 'global_strike'
    | 'state_council'
    | 'state_caravan'
    | 'state_embargo'
    | 'state_bastion'
    | 'state_megaplan'
    | 'state_sanctions';
}

export interface CrisisDefinition {
  id: string;
  name: string;
  chapterIds: string[];
  escalationMax: number;
  requiredSteps: number;
  startCardId: string;
  stepCardIds: string[];
  successEffects: Effect[];
  failEffects: Effect[];
  successHeadline: string;
  failHeadline: string;
}

export interface Chapter {
  id: string;
  order: number;
  eraLabel: string;
  name: string;
  description: string;
  minTurn: number;
  maxTurn: number;
  baseVolatilityMultiplier: number;
  themeAccentHex: string;
  deepfakeChance?: number;
}

export interface LeaderUnlockRule {
  kind:
    | 'default'
    | 'terms_survived'
    | 'ending_id'
    | 'unique_endings'
    | 'reach_chapter'
    | 'deepfakes_caught'
    | 'any_of';
  value?: number | string;
  rules?: LeaderUnlockRule[];
}

export interface PlayableLeaderConfig {
  id: string;
  characterId: string;
  title: string;
  unlockedByDefault: boolean;
  unlockHint: string;
  unlockRule: LeaderUnlockRule;
  startingMeters: MeterState;
  selectionBuffModifierId: string;
  startingTrumpId: string;
  initialLoyaltyOverrides: Record<string, number>;
  playstyle: string;
}

export interface EndingDefinition {
  id: string;
  title: string;
  stamp: string;
  meter?: MeterKey;
  edge?: 'low' | 'high';
  isVictory?: boolean;
  isSecret?: boolean;
  epitaph: string;
  accentHex: string;
  artUrl?: string;
}

export interface DelayedEvent {
  id: string;
  sourceCardId: string;
  createdTurn: number;
  triggerTurn: number;
  priority: number;
  tags: string[];
  tickerStages: string[];
  payloadCardId?: string;
  instantEffects?: Effect[];
}

export interface NewsItem {
  id: string;
  turn: number;
  headline: string;
  tone: 'neutral' | 'alert' | 'meme';
}

export interface ActiveModifierInstance {
  modifierId: string;
  remainingTurns: number | null;
  appliedTurn: number;
}

export interface ActiveCrisisState {
  crisisId: string;
  escalation: number;
  progress: number;
  usedStepCardIds: string[];
}

export interface GameState {
  runId: string;
  seed: number;
  prngState: number;
  status: 'playing' | 'dying' | 'ended';
  endingId: string | null;

  turn: number;
  term: number;
  chapterId: string;
  leaderId: string;
  mode: GameMode;
  nationId: string | null;

  meters: MeterState;
  diplomacy: Record<string, NeighborRelationState>;
  straitController: 'player' | 'enemy' | 'neutral';
  warTheater: WarTheaterState | null;
  controlledTerritories: string[];
  cabinetActionCooldown: number;
  megaprojects: Record<string, { stage: number; completed: boolean }>;
  mapActionCooldown: number;
  megaprojectCooldown: number;
  neighborPacts: NeighborPactEvent[];
  runModifier: RunModifierMode;
  lastAllySave: { characterId: string; headline: string; id: number } | null;
  reputationScores: Record<ReputationTraitId, number>;
  activeTraits: ReputationTraitId[];
  pendingYearReport: YearlyReport | null;
  yearlyHighlights: string[];
  inheritedLegacyFrom: string | null;
  flags: Record<string, boolean | string | number>;
  loyalty: Record<string, number>;
  allySaveUsed: Record<string, boolean>;
  techShieldUsedThisTerm: boolean;
  patchSoftenNextSwipe: boolean;
  memeFlipCooldown: number;
  deepfakesCaughtThisRun: number;
  electionActive: boolean;
  consecutiveComfortTurns: number;
  trumpsUsedThisRun: number;
  policiesAppliedThisRun: string[];
  crisesSurvivedThisRun: number;
  openingCardId: string | null;
  objectives: RunObjective[];

  activeModifiers: ActiveModifierInstance[];
  activeTrump: {
    trumpId: string;
    cooldownRemaining: number;
  };

  delayedEvents: DelayedEvent[];
  newsFeed: NewsItem[];
  activeCrisis: ActiveCrisisState | null;
  completedCrisisIds: string[];
  turnsSinceLastCrisis: number;
  stagnationStreak: number;

  forcedQueue: string[];
  currentCardId: string | null;
  lastCharacterId: string | null;
  lastSeenTurn: Record<string, number>;
  playedCardIdsThisRun: string[];
  keyHighlights: string[];
  capitalName: string;
  worldTags: { tag: string; label: string }[];
  lastDeltas: MeterDelta;
  lastShiftId: number;
  goldenBalanceStreak?: number;
  goldenBalancePointsEarned?: number;
  runScoreBreakdown?: RunScoreBreakdown | null;
}

export interface MetaState {
  legacyPoints: number;
  unlockedLeaderIds: string[];
  discoveredEndingIds: string[];
  seenCardIds: string[];
  seenCharacterIds: string[];
  reachedChapterIds: string[];
  deepfakesCaught: number;
  termsSurvived: number;
  bestTurnRecord: number;
  totalRuns: number;
  recentOpeningCardIds: string[];
  recentCardIds: string[];
  completedObjectiveIds: string[];
  worldLegacy: WorldLegacySnapshot | null;
  unlockedMetaItems: string[];
  selectedDeckBack: DeckBackStyle;
  selectedRunModifier: RunModifierMode;
  equippedRelicIds?: string[];
}

export interface RunHistoryEntry {
  id: string;
  leaderId: string;
  endingId: string;
  titleLabel: string;
  turns: number;
  term: number;
  dateIso: string;
}

export interface MeterPreviewDot {
  size: 'none' | 'small' | 'large' | 'critical' | 'hidden';
  danger: boolean;
  sign?: 'up' | 'down';
}

export interface SwipePreview {
  dots: Record<MeterKey, MeterPreviewDot>;
  showEchoHint: boolean;
  loyaltyDelta: number;
  safeHint: boolean;
  isLethal: boolean;
}

export interface ContentDatabase {
  chapters: Chapter[];
  characters: Record<string, Character>;
  leaders: PlayableLeaderConfig[];
  nations: NationConfig[];
  megaprojects: MegaprojectDef[];
  modifiers: Record<string, Modifier>;
  trumps: Record<string, TrumpCard>;
  crises: Record<string, CrisisDefinition>;
  endings: Record<string, EndingDefinition>;
  cards: Card[];
  cardsById: Record<string, Card>;
  evergreenCardIds: string[];
  deathCardIdsByEnding: Record<string, string>;
}

export interface SwipeResult {
  nextState: GameState;
  nextMeta: MetaState;
  newlyUnlockedLeaders: string[];
  events: {
    didSave?: string;
    didTriggerCrisis?: string;
    didResolveCrisis?: 'success' | 'fail';
    didAdvanceChapter?: string;
    didCompleteTerm?: number;
    didCatchDeepfake?: boolean;
    didFailDeepfake?: boolean;
    mediaStorm?: boolean;
    didMemeFlip?: boolean;
    bigShift?: boolean;
    didEnd?: boolean;
    didCompleteObjectives?: string[];
    didFrontlineShift?: number;
    didClaimTerritory?: string;
    didEarnTrait?: ReputationTraitId;
    didReachNewYear?: number;
    didSaveCharacterId?: string;
    didNeighborPact?: string;
  };
}
