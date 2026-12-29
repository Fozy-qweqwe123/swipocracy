import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { soundEngine } from '../audio/soundEngine';
import { CONTENT_DB } from '../content/decks';
import { generateEpochTitle } from '../content/endings';
import {
  activateTrump,
  advanceMegaproject,
  createInitialMetaState,
  declareWarOnNation,
  dismissYearReport,
  performCabinetAction,
  performMapAction,
  purchaseMetaUnlock,
  resolveSwipe,
  resolveWarOffer,
  startRun
} from '../engine/gameReducer';
import type {
  CabinetActionId,
  DeckBackStyle,
  GameMode,
  GameState,
  MapActionId,
  MegaprojectId,
  MetaState,
  RunHistoryEntry,
  RunModifierMode,
  SwipeDirection,
  SwipeResult
} from '../engine/types';
import { REPUTATION_TRAITS, createEmptyReputationScores } from '../content/reputation';
import { haptics } from '../platform/haptics';
import { assetUrl } from '../utils/assetUrl';
import type { CutscenePayload } from '../ui/screens/CutsceneModal';

export type AppScreen = 'title' | 'leader_select' | 'playing' | 'legacy';

export type CutsceneKey =
  | 'intro'
  | 'xcity_rebellion'
  | 'long_table_line'
  | 'runet_block'
  | 'ch3_deepfake_era'
  | 'ch4_energy_divide'
  | 'ch5_summit_2035'
  | 'ending_swan_lake'
  | 'ending_patch_v2'
  | 'secret_mars_escape'
  | 'ending_cancelled'
  | 'ending_default'
  | 'ending_pmc_chaos'
  | 'ending_blackout'
  | 'ending_ai_avatar'
  | 'ending_summit_victory'
  | 'ending_public_max'
  | 'ending_economy_max'
  | 'ending_war_victory'
  | 'ending_war_defeat'
  | 'ending_union_federation'
  | 'trump_mega_tariff'
  | 'trump_donate_stream'
  | 'event_coat_redesign'
  | 'trump_long_plan'
  | 'trump_key_rate';

export const AVAILABLE_CUTSCENES: Record<CutsceneKey, CutscenePayload> = {
  // === Сюжет и Главы ===
  intro: {
    id: 'intro',
    subtitle: 'Начало срока',
    title: 'Красная папка',
    src: assetUrl('cutscenes/01_intro_cards.mp4')
  },
  xcity_rebellion: {
    id: 'xcity_rebellion',
    subtitle: 'Последствие решения',
    title: 'Бунт в Икс-Сити',
    src: assetUrl('cutscenes/02_xcity_rebellion.mp4')
  },
  runet_block: {
    id: 'runet_block',
    subtitle: 'Последствие решения',
    title: 'Цифровой барьер',
    src: assetUrl('cutscenes/04_runet_block.mp4')
  },
  ch3_deepfake_era: {
    id: 'ch3_deepfake_era',
    subtitle: 'Глава III · 2029–2031',
    title: 'Эра дипфейков',
    src: assetUrl('cutscenes/05_ch3_deepfake_era.mp4')
  },
  ch4_energy_divide: {
    id: 'ch4_energy_divide',
    subtitle: 'Глава IV · 2032–2033',
    title: 'Холодный передел',
    src: assetUrl('cutscenes/06_ch4_energy_divide.mp4')
  },
  ch5_summit_2035: {
    id: 'ch5_summit_2035',
    subtitle: 'Глава V · 2034–2035+',
    title: 'Мировой Саммит 2035',
    src: assetUrl('cutscenes/07_ch5_summit_2035.mp4')
  },

  // === Концовки ===
  ending_swan_lake: {
    id: 'ending_swan_lake',
    subtitle: 'Свержение · Сила 100%',
    title: 'Лебединое озеро в 4K',
    src: assetUrl('cutscenes/08_ending_swan_lake.mp4')
  },
  ending_patch_v2: {
    id: 'ending_patch_v2',
    subtitle: 'Свержение · Техно 100%',
    title: 'Замещён патчем v2.0',
    src: assetUrl('cutscenes/09_ending_patch_v2.mp4')
  },
  secret_mars_escape: {
    id: 'secret_mars_escape',
    subtitle: 'Секретная победа',
    title: 'Побег на Марс',
    src: assetUrl('cutscenes/10_secret_mars_escape.mp4')
  },
  ending_cancelled: {
    id: 'ending_cancelled',
    subtitle: 'Свержение · Народ 0%',
    title: 'Отмена в прямом эфире',
    src: assetUrl('cutscenes/11_ending_cancelled.mp4')
  },
  ending_default: {
    id: 'ending_default',
    subtitle: 'Свержение · Казна 0%',
    title: 'С молотка за $1',
    src: assetUrl('cutscenes/12_ending_default.mp4')
  },
  ending_pmc_chaos: {
    id: 'ending_pmc_chaos',
    subtitle: 'Свержение · Сила 0%',
    title: 'Республика ЧВК',
    src: assetUrl('cutscenes/13_ending_pmc_chaos.mp4')
  },
  ending_blackout: {
    id: 'ending_blackout',
    subtitle: 'Свержение · Техно 0%',
    title: 'Великий Блэкаут',
    src: assetUrl('cutscenes/14_ending_blackout.mp4')
  },
  ending_ai_avatar: {
    id: 'ending_ai_avatar',
    subtitle: 'Секретная победа',
    title: 'Вечный цифровой аватар',
    src: assetUrl('cutscenes/15_ending_ai_avatar.mp4')
  },
  ending_summit_victory: {
    id: 'ending_summit_victory',
    subtitle: 'Главная победа',
    title: 'Триумф Саммита 2035',
    src: assetUrl('cutscenes/16_ending_summit_victory.mp4')
  },
  ending_public_max: {
    id: 'ending_public_max',
    subtitle: 'Свержение · Народ 100%',
    title: 'Залюблен до мавзолея',
    src: assetUrl('cutscenes/22_ending_public_max.mp4')
  },
  ending_economy_max: {
    id: 'ending_economy_max',
    subtitle: 'Свержение · Казна 100%',
    title: 'Золотой парашют',
    src: assetUrl('cutscenes/23_ending_economy_max.mp4')
  },
  ending_war_victory: {
    id: 'ending_war_victory',
    subtitle: 'Военная победа',
    title: 'Триумфатор пролива',
    src: assetUrl('cutscenes/24_ending_war_victory.mp4')
  },
  ending_war_defeat: {
    id: 'ending_war_defeat',
    subtitle: 'Военное поражение',
    title: 'Мир под диктовку',
    src: assetUrl('cutscenes/25_ending_war_defeat.mp4')
  },
  ending_union_federation: {
    id: 'ending_union_federation',
    subtitle: 'Дипломатическая победа',
    title: 'Архитектор Большого Союза',
    src: assetUrl('cutscenes/26_ending_union_federation.mp4')
  },

  // === Козыри и События ===
  long_table_line: {
    id: 'long_table_line',
    subtitle: 'Козырь Державина',
    title: 'Прямая линия',
    src: assetUrl('cutscenes/03_long_table_line.mp4')
  },
  trump_mega_tariff: {
    id: 'trump_mega_tariff',
    subtitle: 'Козырь Рональда Голда',
    title: 'Мега-тариф',
    src: assetUrl('cutscenes/17_trump_mega_tariff.mp4')
  },
  trump_donate_stream: {
    id: 'trump_donate_stream',
    subtitle: 'Козырь Михаила Ляма',
    title: 'Занос 50 млн',
    src: assetUrl('cutscenes/18_trump_donate_stream.mp4')
  },
  event_coat_redesign: {
    id: 'event_coat_redesign',
    subtitle: 'Артём Синий',
    title: 'Редизайн за миллиард',
    src: assetUrl('cutscenes/19_event_coat_redesign.mp4')
  },
  trump_long_plan: {
    id: 'trump_long_plan',
    subtitle: 'Козырь Председателя Вэя',
    title: 'Долгий план',
    src: assetUrl('cutscenes/20_trump_long_plan.mp4')
  },
  trump_key_rate: {
    id: 'trump_key_rate',
    subtitle: 'Козырь Эльвиры Ключ',
    title: 'Экстренная ставка',
    src: assetUrl('cutscenes/21_trump_key_rate.mp4')
  }
};

export const CUTSCENE_GROUPS: { title: string; keys: CutsceneKey[] }[] = [
  {
    title: 'Сюжет и Главы',
    keys: [
      'intro',
      'xcity_rebellion',
      'runet_block',
      'ch3_deepfake_era',
      'ch4_energy_divide',
      'ch5_summit_2035'
    ]
  },
  {
    title: 'Концовки',
    keys: [
      'ending_swan_lake',
      'ending_patch_v2',
      'ending_cancelled',
      'ending_default',
      'ending_pmc_chaos',
      'ending_blackout',
      'secret_mars_escape',
      'ending_ai_avatar',
      'ending_summit_victory',
      'ending_public_max',
      'ending_economy_max',
      'ending_war_victory',
      'ending_war_defeat',
      'ending_union_federation'
    ]
  },
  {
    title: 'Козыри и События',
    keys: [
      'long_table_line',
      'trump_mega_tariff',
      'trump_donate_stream',
      'event_coat_redesign',
      'trump_long_plan',
      'trump_key_rate'
    ]
  }
];

export const ENDING_CUTSCENES: Partial<Record<string, CutsceneKey>> = {
  security_max: 'ending_swan_lake',
  tech_max: 'ending_patch_v2',
  secret_mars_escape: 'secret_mars_escape',
  public_min: 'ending_cancelled',
  economy_min: 'ending_default',
  security_min: 'ending_pmc_chaos',
  tech_min: 'ending_blackout',
  secret_ai_avatar: 'ending_ai_avatar',
  victory_summit: 'ending_summit_victory',
  public_max: 'ending_public_max',
  economy_max: 'ending_economy_max',
  war_victory: 'ending_war_victory',
  war_defeat: 'ending_war_defeat',
  union_federation: 'ending_union_federation'
};

const CHAPTER_CUTSCENES: Partial<Record<string, CutsceneKey>> = {
  ch3_algorithms: 'ch3_deepfake_era',
  ch4_cold_divide: 'ch4_energy_divide',
  ch5_summit_2035: 'ch5_summit_2035'
};

const CARD_CUTSCENES: Partial<Record<string, CutsceneKey>> = {
  card_xcity_rebellion: 'xcity_rebellion',
  card_vpn_chaos: 'runet_block',
  card_redesign_outrage: 'event_coat_redesign'
};

const TRUMP_CUTSCENES: Partial<Record<string, CutsceneKey>> = {
  trump_direct_line: 'long_table_line',
  trump_mega_tariff: 'trump_mega_tariff',
  trump_fifty_mil_donate: 'trump_donate_stream',
  trump_express_design: 'event_coat_redesign',
  trump_long_plan: 'trump_long_plan',
  trump_key_rate_tranche: 'trump_key_rate'
};

interface StoreState {
  screen: AppScreen;
  selectedMode: GameMode;
  selectedNationId: string;
  selectedLeaderId: string;
  inheritWorld: boolean;
  gameState: GameState | null;
  metaState: MetaState;
  history: RunHistoryEntry[];
  newlyUnlockedLeaders: string[];
  lastToast: string | null;
  archiveOpen: boolean;
  worldMapOpen: boolean;
  cabinetOpen: boolean;
  preselectedNationId: string | null;
  activeCutscene: CutscenePayload | null;
  shakeKey: number;
  settings: {
    muted: boolean;
    crtEnabled: boolean;
    autoCutscenes: boolean;
    musicEnabled: boolean;
    yearNewspaperEnabled: boolean;
  };

  setScreen: (screen: AppScreen) => void;
  setSelectedMode: (mode: GameMode) => void;
  setSelectedNationId: (id: string) => void;
  setSelectedLeaderId: (id: string) => void;
  setInheritWorld: (inherit: boolean) => void;
  setArchiveOpen: (open: boolean) => void;
  setWorldMapOpen: (open: boolean) => void;
  setCabinetOpen: (open: boolean) => void;
  openCabinetForNation: (nationId?: string) => void;
  declareWar: (enemyNationId: string) => boolean;
  playCutscene: (cutscene: CutscenePayload) => void;
  closeCutscene: () => void;
  clearToast: () => void;
  toggleMute: () => void;
  toggleCrt: () => void;
  toggleAutoCutscenes: () => void;
  toggleMusic: () => void;
  toggleYearNewspaper: () => void;

  beginNewRun: (leaderOrNationId?: string) => void;
  continueSavedRun: () => void;
  swipe: (direction: SwipeDirection) => SwipeResult | null;
  useTrump: () => boolean;
  runCabinetAction: (action: CabinetActionId, targetId?: string) => boolean;
  runMapAction: (action: MapActionId, targetNationId: string) => boolean;
  runMegaproject: (projectId: MegaprojectId) => boolean;
  buyMetaUnlock: (itemId: string) => boolean;
  toggleMetaRelic: (itemId: string) => void;
  setDeckBack: (style: DeckBackStyle) => void;
  setRunModifier: (mode: RunModifierMode) => void;
  clearAllySave: () => void;
  runWarOffer: (action: 'claim_strait' | 'sign_peace' | 'victory_end') => boolean;
  closeYearReport: () => void;
  resetAllProgress: () => void;
}

const initialMeta = createInitialMetaState(CONTENT_DB.leaders);

export const useGameStore = create<StoreState>()(
  persist(
    (set, get) => ({
      screen: 'title',
      selectedMode: 'nation',
      selectedNationId: CONTENT_DB.nations[0].id,
      selectedLeaderId: CONTENT_DB.leaders[0].id,
      inheritWorld: false,
      gameState: null,
      metaState: initialMeta,
      history: [],
      newlyUnlockedLeaders: [],
      lastToast: null,
      archiveOpen: false,
      worldMapOpen: false,
      cabinetOpen: false,
      preselectedNationId: null,
      activeCutscene: null,
      shakeKey: 0,
      settings: {
        muted: false,
        crtEnabled: true,
        autoCutscenes: true,
        musicEnabled: true,
        yearNewspaperEnabled: true
      },

      setScreen: (screen) => {
        soundEngine.unlock();
        soundEngine.cardPick();
        set({ screen });
      },

      setSelectedMode: (mode) => {
        soundEngine.unlock();
        soundEngine.thresholdTick();
        set({ selectedMode: mode });
      },

      setSelectedNationId: (id) => {
        soundEngine.unlock();
        soundEngine.thresholdTick();
        set({ selectedNationId: id });
      },

      setSelectedLeaderId: (id) => {
        soundEngine.unlock();
        soundEngine.thresholdTick();
        set({ selectedLeaderId: id });
      },

      setInheritWorld: (inherit) => {
        soundEngine.unlock();
        soundEngine.thresholdTick();
        set({ inheritWorld: inherit });
      },

      setArchiveOpen: (open) => {
        soundEngine.unlock();
        soundEngine.cardPick();
        set({ archiveOpen: open });
      },

      setWorldMapOpen: (open) => {
        soundEngine.unlock();
        soundEngine.cardPick();
        set({ worldMapOpen: open, cabinetOpen: false });
      },

      setCabinetOpen: (open) => {
        soundEngine.unlock();
        soundEngine.cardPick();
        set((s) => ({
          cabinetOpen: open,
          worldMapOpen: false,
          preselectedNationId: open ? s.preselectedNationId : null
        }));
      },

      openCabinetForNation: (nationId) => {
        soundEngine.unlock();
        soundEngine.cardPick();
        set({
          cabinetOpen: true,
          worldMapOpen: false,
          preselectedNationId: nationId ?? null
        });
      },

      declareWar: (enemyNationId) => {
        const { gameState, metaState } = get();
        if (!gameState || gameState.status !== 'playing') return false;
        soundEngine.unlock();
        const res = declareWarOnNation(gameState, enemyNationId, CONTENT_DB, metaState);
        if (!res.executed) {
          set({ lastToast: res.message });
          return false;
        }
        soundEngine.breakingNews();
        haptics.warning();
        set((s) => ({
          gameState: res.nextState,
          metaState: res.nextMeta,
          worldMapOpen: false,
          lastToast: res.message,
          shakeKey: s.shakeKey + 1
        }));
        return true;
      },

      playCutscene: (cutscene) => {
        soundEngine.unlock();
        set({ activeCutscene: cutscene, archiveOpen: false });
      },

      closeCutscene: () => {
        set({ activeCutscene: null });
      },

      clearToast: () => set({ lastToast: null }),

      toggleMute: () => {
        const next = !get().settings.muted;
        soundEngine.setMuted(next);
        if (!next) {
          soundEngine.unlock();
          soundEngine.thresholdTick();
        }
        set((s) => ({ settings: { ...s.settings, muted: next } }));
      },

      toggleCrt: () => {
        soundEngine.unlock();
        soundEngine.cardPick();
        set((s) => ({ settings: { ...s.settings, crtEnabled: !s.settings.crtEnabled } }));
      },

      toggleAutoCutscenes: () => {
        soundEngine.unlock();
        soundEngine.cardPick();
        set((s) => ({
          settings: { ...s.settings, autoCutscenes: !s.settings.autoCutscenes }
        }));
      },

      toggleMusic: () => {
        const next = !get().settings.musicEnabled;
        soundEngine.setMusicEnabled(next);
        if (next) soundEngine.unlock();
        set((s) => ({
          settings: { ...s.settings, musicEnabled: next }
        }));
      },

      toggleYearNewspaper: () => {
        soundEngine.unlock();
        soundEngine.cardPick();
        set((s) => ({
          settings: { ...s.settings, yearNewspaperEnabled: !s.settings.yearNewspaperEnabled }
        }));
      },

      beginNewRun: (leaderOrNationId) => {
        soundEngine.unlock();
        const state = get();
        const mode = state.selectedMode;
        let targetLeaderId = state.selectedLeaderId;
        let targetNationId: string | null = null;

        if (mode === 'nation') {
          const nid =
            leaderOrNationId && CONTENT_DB.nations.some((n) => n.id === leaderOrNationId)
              ? leaderOrNationId
              : state.selectedNationId;
          const nation = CONTENT_DB.nations.find((n) => n.id === nid) ?? CONTENT_DB.nations[0];
          targetNationId = nation.id;
          targetLeaderId = nation.defaultLeaderId;
        } else {
          targetLeaderId = leaderOrNationId ?? state.selectedLeaderId;
          if (!state.metaState.unlockedLeaderIds.includes(targetLeaderId)) return;
        }

        const isFirstRun = state.metaState.totalRuns === 0;
        const playIntro = isFirstRun && state.settings.autoCutscenes;
        const { state: newGame, nextMeta } = startRun(
          targetLeaderId,
          CONTENT_DB,
          state.metaState,
          undefined,
          {
            mode,
            nationId: targetNationId,
            inheritWorld: Boolean(state.inheritWorld && state.metaState.worldLegacy),
            runModifier: state.metaState.selectedRunModifier ?? 'normal'
          }
        );
        if (!playIntro) soundEngine.milestoneFanfare();
        haptics.medium();
        set({
          selectedLeaderId: targetLeaderId,
          selectedNationId: targetNationId ?? state.selectedNationId,
          gameState: newGame,
          metaState: nextMeta,
          newlyUnlockedLeaders: [],
          lastToast: null,
          worldMapOpen: false,
          cabinetOpen: false,
          activeCutscene: playIntro ? AVAILABLE_CUTSCENES.intro : null,
          screen: 'playing'
        });
      },

      continueSavedRun: () => {
        const gs = get().gameState;
        if (gs && gs.status !== 'ended') {
          soundEngine.unlock();
          soundEngine.cardPick();
          set({ screen: 'playing' });
        }
      },

      swipe: (direction) => {
        const { gameState, metaState, history, newlyUnlockedLeaders } = get();
        if (!gameState || gameState.status === 'ended') return null;

        soundEngine.unlock();
        soundEngine.cardSwipe(direction);
        haptics.light();

        const res = resolveSwipe(gameState, direction, CONTENT_DB, metaState);
        const { nextState, nextMeta, events } = res;

        const endingCutsceneKey =
          nextState.status === 'ended' && nextState.endingId
            ? ENDING_CUTSCENES[nextState.endingId]
            : undefined;
        const chapterCutsceneKey = events.didAdvanceChapter
          ? CHAPTER_CUTSCENES[events.didAdvanceChapter]
          : undefined;
        const cardCutsceneKey =
          nextState.currentCardId && nextState.currentCardId !== gameState.currentCardId
            ? CARD_CUTSCENES[nextState.currentCardId]
            : undefined;

        const triggeredKey = endingCutsceneKey ?? chapterCutsceneKey ?? cardCutsceneKey;
        const triggeredCutscene =
          get().settings.autoCutscenes && triggeredKey
            ? AVAILABLE_CUTSCENES[triggeredKey]
            : null;

        let toast: string | null = null;
        let nextShake = get().shakeKey;

        if (events.didSave) {
          toast = events.didSave;
          if (!triggeredCutscene) soundEngine.milestoneFanfare();
          haptics.warning();
          nextShake += 1;
        } else if (events.didCompleteObjectives && events.didCompleteObjectives.length > 0) {
          toast = `Задача выполнена: «${events.didCompleteObjectives[0]}»`;
          if (!triggeredCutscene) soundEngine.milestoneFanfare();
          haptics.medium();
        } else if (events.didCatchDeepfake) {
          toast = 'ДИПФЕЙК РАСКРЫТ!';
          if (!triggeredCutscene) soundEngine.milestoneFanfare();
          haptics.medium();
        } else if (events.didFailDeepfake) {
          toast = 'ЛОВУШКА! Это был дипфейк!';
          if (!triggeredCutscene) soundEngine.gameOverMarch(false);
          haptics.error();
          nextShake += 1;
        } else if (events.didCompleteTerm) {
          toast = `ПОБЕДА! Начался срок ${nextState.term}!`;
          if (!triggeredCutscene) soundEngine.milestoneFanfare();
          haptics.warning();
        } else if (events.didTriggerCrisis) {
          toast = `КРИЗИС: ${events.didTriggerCrisis}`;
          if (!triggeredCutscene) soundEngine.breakingNews();
          haptics.warning();
          nextShake += 1;
        } else if (events.didAdvanceChapter) {
          const ch = CONTENT_DB.chapters.find((c) => c.id === events.didAdvanceChapter);
          if (ch) toast = `ГЛАВА ${ch.order}: ${ch.name}`;
          if (!triggeredCutscene) soundEngine.breakingNews();
          haptics.warning();
        } else if (events.didEarnTrait) {
          toast = `Новая черта: «${REPUTATION_TRAITS[events.didEarnTrait].name}»`;
          if (!triggeredCutscene) soundEngine.milestoneFanfare();
          haptics.medium();
        } else if (events.didMemeFlip) {
          toast = 'ВИРУСНЫЙ МЕМ: штраф превращён в +5 Народ!';
          if (!triggeredCutscene) soundEngine.statShift(true, true);
        } else if (events.bigShift) {
          if (!triggeredCutscene) soundEngine.statShift(false, true);
          haptics.warning();
          nextShake += 1;
        } else if (!triggeredCutscene) {
          const sumDelta = Object.values(nextState.lastDeltas).reduce<number>(
            (acc, v) => acc + (v ?? 0),
            0
          );
          soundEngine.statShift(sumDelta >= 0, false);
        }

        const mergedUnlocks = Array.from(
          new Set([...newlyUnlockedLeaders, ...res.newlyUnlockedLeaders])
        );

        let nextHistory = history;
        let nextScreen: AppScreen = 'playing';

        if (nextState.status === 'ended') {
          const ending = nextState.endingId ? CONTENT_DB.endings[nextState.endingId] : null;
          if (!triggeredCutscene) soundEngine.gameOverMarch(Boolean(ending?.isVictory));
          haptics.error();
          nextScreen = 'legacy';
          const entry: RunHistoryEntry = {
            id: nextState.runId,
            leaderId: nextState.leaderId,
            endingId: nextState.endingId ?? 'public_min',
            titleLabel: generateEpochTitle(nextState.turn, nextState.meters),
            turns: nextState.turn,
            term: nextState.term,
            dateIso: new Date().toLocaleDateString('ru-RU')
          };
          nextHistory = [entry, ...history].slice(0, 15);
        } else if (!triggeredCutscene) {
          const nextCard = nextState.currentCardId
            ? CONTENT_DB.cardsById[nextState.currentCardId]
            : null;
          const nextChar = nextCard ? CONTENT_DB.characters[nextCard.characterId] : null;
          soundEngine.cardFlip(nextChar?.voicePitch ?? 'mid');
        }

        set({
          gameState: nextState,
          metaState: nextMeta,
          history: nextHistory,
          newlyUnlockedLeaders: mergedUnlocks,
          lastToast: toast,
          activeCutscene: triggeredCutscene,
          shakeKey: nextShake,
          screen: nextScreen
        });

        return res;
      },

      useTrump: () => {
        const { gameState, metaState } = get();
        if (!gameState || gameState.status !== 'playing') return false;
        soundEngine.unlock();
        const res = activateTrump(gameState, CONTENT_DB, metaState);
        if (!res.activated) {
          set({ lastToast: res.message });
          return false;
        }
        const trumpCutsceneKey = TRUMP_CUTSCENES[gameState.activeTrump.trumpId];
        const trumpCutscene =
          get().settings.autoCutscenes && trumpCutsceneKey
            ? AVAILABLE_CUTSCENES[trumpCutsceneKey]
            : null;
        if (!trumpCutscene) soundEngine.trumpActivate();
        haptics.medium();
        set((s) => ({
          gameState: res.nextState,
          metaState: res.nextMeta,
          lastToast: res.message,
          activeCutscene: trumpCutscene ?? s.activeCutscene,
          shakeKey: s.shakeKey + 1
        }));
        return true;
      },

      runCabinetAction: (action, targetId) => {
        const { gameState, metaState } = get();
        if (!gameState || gameState.status !== 'playing') return false;
        soundEngine.unlock();
        const res = performCabinetAction(gameState, action, targetId, CONTENT_DB, metaState);
        if (!res.executed) {
          set({ lastToast: res.message });
          return false;
        }
        soundEngine.trumpActivate();
        haptics.medium();
        set((s) => ({
          gameState: res.nextState,
          metaState: res.nextMeta,
          cabinetOpen: false,
          preselectedNationId: null,
          lastToast: res.message,
          shakeKey: s.shakeKey + 1
        }));
        return true;
      },

      runMapAction: (action, targetNationId) => {
        const { gameState, metaState } = get();
        if (!gameState || gameState.status !== 'playing') return false;
        soundEngine.unlock();
        const res = performMapAction(gameState, action, targetNationId, CONTENT_DB, metaState);
        if (!res.executed) {
          set({ lastToast: res.message });
          return false;
        }
        if (action === 'ultimatum' || action === 'spy_network') {
          soundEngine.breakingNews();
          haptics.warning();
        } else {
          soundEngine.milestoneFanfare();
          haptics.medium();
        }
        set((s) => ({
          gameState: res.nextState,
          metaState: res.nextMeta,
          lastToast: res.message,
          shakeKey: s.shakeKey + 1
        }));
        return true;
      },

      runMegaproject: (projectId) => {
        const { gameState, metaState } = get();
        if (!gameState || gameState.status !== 'playing') return false;
        soundEngine.unlock();
        const res = advanceMegaproject(gameState, projectId, CONTENT_DB, metaState);
        if (!res.executed) {
          set({ lastToast: res.message });
          return false;
        }
        soundEngine.milestoneFanfare();
        haptics.medium();
        set((s) => ({
          gameState: res.nextState,
          metaState: res.nextMeta,
          lastToast: res.message,
          shakeKey: s.shakeKey + 1
        }));
        return true;
      },

      buyMetaUnlock: (itemId) => {
        const { metaState } = get();
        soundEngine.unlock();
        const res = purchaseMetaUnlock(metaState, itemId);
        if (!res.purchased) {
          set({ lastToast: res.message });
          return false;
        }
        soundEngine.milestoneFanfare();
        haptics.medium();
        set({
          metaState: res.nextMeta,
          lastToast: res.message
        });
        return true;
      },

      toggleMetaRelic: (itemId) => {
        const { metaState } = get();
        if (!metaState.unlockedMetaItems?.includes(itemId)) return;
        soundEngine.unlock();
        soundEngine.thresholdTick();
        const equipped = metaState.equippedRelicIds ?? [];
        const nextEquipped = equipped.includes(itemId)
          ? equipped.filter((id) => id !== itemId)
          : [...equipped, itemId];
        set({
          metaState: {
            ...metaState,
            equippedRelicIds: nextEquipped
          }
        });
      },

      setDeckBack: (style) => {
        soundEngine.unlock();
        soundEngine.thresholdTick();
        set((s) => ({
          metaState: {
            ...s.metaState,
            selectedDeckBack: style
          }
        }));
      },

      setRunModifier: (mode) => {
        soundEngine.unlock();
        soundEngine.thresholdTick();
        set((s) => ({
          metaState: {
            ...s.metaState,
            selectedRunModifier: mode
          }
        }));
      },

      clearAllySave: () => {
        set((s) => {
          if (!s.gameState || !s.gameState.lastAllySave) return s;
          return {
            gameState: {
              ...s.gameState,
              lastAllySave: null
            }
          };
        });
      },

      runWarOffer: (action) => {
        const { gameState, metaState, history, newlyUnlockedLeaders } = get();
        if (!gameState || gameState.status !== 'playing') return false;
        soundEngine.unlock();
        const res = resolveWarOffer(gameState, action, CONTENT_DB, metaState);
        if (!res.executed) {
          set({ lastToast: res.message });
          return false;
        }
        const { nextState, nextMeta } = res;
        const endingCs =
          nextState.status === 'ended' && nextState.endingId
            ? ENDING_CUTSCENES[nextState.endingId]
            : undefined;
        const triggeredCutscene =
          get().settings.autoCutscenes && endingCs ? AVAILABLE_CUTSCENES[endingCs] : null;

        let nextHistory = history;
        let nextUnlocks = newlyUnlockedLeaders;

        if (nextState.status === 'ended') {
          const ending = nextState.endingId ? CONTENT_DB.endings[nextState.endingId] : null;
          if (!triggeredCutscene) soundEngine.gameOverMarch(Boolean(ending?.isVictory));
          const entry: RunHistoryEntry = {
            id: nextState.runId,
            leaderId: nextState.leaderId,
            endingId: nextState.endingId ?? 'war_victory',
            titleLabel: generateEpochTitle(nextState.turn, nextState.meters),
            turns: nextState.turn,
            term: nextState.term,
            dateIso: new Date().toLocaleDateString('ru-RU')
          };
          nextHistory = [entry, ...history].slice(0, 15);
          const unlocked =
            (res as { newlyUnlockedLeaders?: string[] }).newlyUnlockedLeaders ?? [];
          if (unlocked.length > 0) {
            nextUnlocks = Array.from(new Set([...newlyUnlockedLeaders, ...unlocked]));
          }
        } else if (!triggeredCutscene) {
          soundEngine.milestoneFanfare();
        }

        haptics.warning();
        set((s) => ({
          gameState: nextState,
          metaState: nextMeta,
          history: nextHistory,
          newlyUnlockedLeaders: nextUnlocks,
          lastToast: res.message,
          activeCutscene: triggeredCutscene ?? s.activeCutscene,
          screen: nextState.status === 'ended' ? 'legacy' : s.screen,
          shakeKey: s.shakeKey + 1
        }));
        return true;
      },

      closeYearReport: () => {
        const gs = get().gameState;
        if (!gs) return;
        soundEngine.cardPick();
        set({ gameState: dismissYearReport(gs) });
      },

      resetAllProgress: () => {
        soundEngine.unlock();
        soundEngine.gameOverMarch(false);
        set({
          screen: 'title',
          gameState: null,
          metaState: createInitialMetaState(CONTENT_DB.leaders),
          history: [],
          newlyUnlockedLeaders: [],
          lastToast: 'Архив очищен',
          archiveOpen: false
        });
      }
    }),
    {
      name: 'swipocracy-save-v2',
      partialize: (state) => ({
        screen: state.screen,
        selectedMode: state.selectedMode,
        selectedNationId: state.selectedNationId,
        selectedLeaderId: state.selectedLeaderId,
        inheritWorld: state.inheritWorld,
        gameState: state.gameState,
        metaState: state.metaState,
        history: state.history,
        newlyUnlockedLeaders: state.newlyUnlockedLeaders,
        settings: state.settings
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          soundEngine.setMuted(state.settings.muted);
          // Обратная совместимость со старыми сохранениями на телефоне
          if (!state.selectedMode) state.selectedMode = 'nation';
          if (!state.selectedNationId) state.selectedNationId = CONTENT_DB.nations[0].id;
          if (state.inheritWorld === undefined) state.inheritWorld = false;
          if (state.settings.autoCutscenes === undefined) {
            state.settings.autoCutscenes = true;
          }
          if (state.settings.musicEnabled === undefined) {
            state.settings.musicEnabled = true;
          }
          if (state.settings.yearNewspaperEnabled === undefined) {
            state.settings.yearNewspaperEnabled = true;
          }
          soundEngine.setMusicEnabled(state.settings.musicEnabled);
          if (!state.metaState.recentOpeningCardIds) {
            state.metaState.recentOpeningCardIds = [];
          }
          if (!state.metaState.recentCardIds) {
            state.metaState.recentCardIds = [];
          }
          if (!state.metaState.completedObjectiveIds) {
            state.metaState.completedObjectiveIds = [];
          }
          if (state.metaState.worldLegacy === undefined) {
            state.metaState.worldLegacy = null;
          }
          if (!state.metaState.unlockedMetaItems) {
            state.metaState.unlockedMetaItems = [];
          }
          if (!state.metaState.selectedDeckBack) {
            state.metaState.selectedDeckBack = 'classic';
          }
          if (!state.metaState.selectedRunModifier) {
            state.metaState.selectedRunModifier = 'normal';
          }
          if (!state.metaState.equippedRelicIds) {
            state.metaState.equippedRelicIds = [];
          }
          if (state.gameState) {
            if (!state.gameState.objectives) state.gameState.objectives = [];
            if (state.gameState.consecutiveComfortTurns === undefined)
              state.gameState.consecutiveComfortTurns = 0;
            if (state.gameState.trumpsUsedThisRun === undefined)
              state.gameState.trumpsUsedThisRun = 0;
            if (!state.gameState.policiesAppliedThisRun)
              state.gameState.policiesAppliedThisRun = [];
            if (state.gameState.crisesSurvivedThisRun === undefined)
              state.gameState.crisesSurvivedThisRun = 0;
            if (state.gameState.openingCardId === undefined)
              state.gameState.openingCardId = null;
            if (!state.gameState.mode) state.gameState.mode = 'hero';
            if (state.gameState.nationId === undefined) state.gameState.nationId = null;
            if (!state.gameState.diplomacy) state.gameState.diplomacy = {};
            if (!state.gameState.straitController) state.gameState.straitController = 'enemy';
            if (state.gameState.warTheater === undefined) state.gameState.warTheater = null;
            if (!state.gameState.controlledTerritories) state.gameState.controlledTerritories = [];
            if (state.gameState.cabinetActionCooldown === undefined)
              state.gameState.cabinetActionCooldown = 0;
            if (!state.gameState.megaprojects) state.gameState.megaprojects = {};
            if (state.gameState.mapActionCooldown === undefined)
              state.gameState.mapActionCooldown = 0;
            if (state.gameState.megaprojectCooldown === undefined)
              state.gameState.megaprojectCooldown = 0;
            if (!state.gameState.neighborPacts) state.gameState.neighborPacts = [];
            if (!state.gameState.runModifier) state.gameState.runModifier = 'normal';
            if (state.gameState.lastAllySave === undefined) state.gameState.lastAllySave = null;
            if (!state.gameState.reputationScores)
              state.gameState.reputationScores = createEmptyReputationScores();
            if (!state.gameState.activeTraits) state.gameState.activeTraits = [];
            if (state.gameState.pendingYearReport === undefined)
              state.gameState.pendingYearReport = null;
            if (!state.gameState.yearlyHighlights) state.gameState.yearlyHighlights = [];
            if (state.gameState.inheritedLegacyFrom === undefined)
              state.gameState.inheritedLegacyFrom = null;
            if (state.gameState.goldenBalanceStreak === undefined)
              state.gameState.goldenBalanceStreak = 0;
            if (state.gameState.goldenBalancePointsEarned === undefined)
              state.gameState.goldenBalancePointsEarned = 0;
            if (state.gameState.runScoreBreakdown === undefined)
              state.gameState.runScoreBreakdown = null;
          }
        }
      }
    }
  )
);
