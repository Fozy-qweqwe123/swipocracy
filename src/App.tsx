import { useEffect, useRef, useState } from 'react';
import { soundEngine } from './audio/soundEngine';
import { CONTENT_DB } from './content/decks';
import { getDisplayCharacterId } from './engine/deckSelector';
import { METER_KEYS } from './engine/rules';
import type { SwipePreview } from './engine/types';
import { useGameStore } from './store/useGameStore';
import { SwipeCardStage } from './ui/card/SwipeCardStage';
import { BottomBar } from './ui/hud/BottomBar';
import { NewsTicker } from './ui/hud/NewsTicker';
import { TopMetricsBar } from './ui/hud/TopMetricsBar';
import { WarFrontBar } from './ui/hud/WarFrontBar';
import { PhoneShell } from './ui/layout/PhoneShell';
import { AllySaveOverlay } from './ui/screens/AllySaveOverlay';
import { ArchiveModal } from './ui/screens/ArchiveModal';
import { CabinetActionModal } from './ui/screens/CabinetActionModal';
import { ChapterBanner } from './ui/screens/ChapterBanner';
import { CutsceneModal } from './ui/screens/CutsceneModal';
import { LeaderSelectScreen } from './ui/screens/LeaderSelectScreen';
import { LegacyScreen } from './ui/screens/LegacyScreen';
import { TitleScreen } from './ui/screens/TitleScreen';
import { WorldMapModal } from './ui/screens/WorldMapModal';
import { YearNewspaperModal } from './ui/screens/YearNewspaperModal';

export function App() {
  const {
    screen,
    gameState,
    metaState,
    lastToast,
    shakeKey,
    activeCutscene,
    worldMapOpen,
    cabinetOpen,
    preselectedNationId,
    settings,
    swipe,
    useTrump,
    clearToast,
    clearAllySave,
    closeCutscene,
    setWorldMapOpen,
    setCabinetOpen,
    openCabinetForNation,
    declareWar,
    runCabinetAction,
    runMapAction,
    runMegaproject,
    runWarOffer,
    closeYearReport
  } = useGameStore();
  const [preview, setPreview] = useState<SwipePreview | null>(null);
  const [chapterBanner, setChapterBanner] = useState<{
    order: number;
    eraLabel: string;
    name: string;
    accentHex: string;
  } | null>(null);
  const prevChapterRef = useRef<string | null>(null);

  useEffect(() => {
    if (!lastToast) return;
    const t = window.setTimeout(() => clearToast(), 2800);
    return () => window.clearTimeout(t);
  }, [lastToast, clearToast]);

  const lastAllySaveId = gameState?.lastAllySave?.id ?? null;
  useEffect(() => {
    if (lastAllySaveId === null) return;
    const t = window.setTimeout(() => clearAllySave(), 1800);
    return () => window.clearTimeout(t);
  }, [lastAllySaveId, clearAllySave]);

  // Показываем изящный баннер главы при переходе в новую главу без кат-сцены и смерти
  useEffect(() => {
    if (screen !== 'playing' || !gameState || gameState.status !== 'playing') {
      prevChapterRef.current = null;
      setChapterBanner(null);
      return;
    }
    const curId = gameState.chapterId;
    if (prevChapterRef.current && prevChapterRef.current !== curId && !activeCutscene) {
      const ch = CONTENT_DB.chapters.find((c) => c.id === curId);
      if (ch) {
        setChapterBanner({
          order: ch.order,
          eraLabel: ch.eraLabel,
          name: ch.name,
          accentHex: ch.themeAccentHex
        });
        const t = window.setTimeout(() => setChapterBanner(null), 2450);
        prevChapterRef.current = curId;
        return () => window.clearTimeout(t);
      }
    }
    prevChapterRef.current = curId;
  }, [screen, gameState?.chapterId, gameState?.status, activeCutscene, gameState]);

  // Горячая клавиша T для Козыря
  useEffect(() => {
    if (screen !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 't' || e.key === 'T' || e.key === 'е' || e.key === 'Е') {
        useTrump();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, useTrump]);

  const currentCard =
    gameState?.currentCardId ? CONTENT_DB.cardsById[gameState.currentCardId] : null;
  const speakerId =
    gameState && currentCard ? getDisplayCharacterId(currentCard, gameState) : 'char_alisa';
  const speaker = CONTENT_DB.characters[speakerId] ?? CONTENT_DB.characters.char_alisa;
  const chapter = gameState
    ? CONTENT_DB.chapters.find((c) => c.id === gameState.chapterId)
    : undefined;
  const isCritical =
    screen === 'playing' &&
    Boolean(gameState && METER_KEYS.some((k) => gameState.meters[k] <= 15 || gameState.meters[k] >= 85));
  const isCrisis = screen === 'playing' && Boolean(gameState?.activeCrisis);
  const nationName = gameState?.nationId
    ? CONTENT_DB.nations.find((n) => n.id === gameState.nationId)?.name ?? null
    : null;

  // Синхронизация адаптивного саундтрека и ducking во время видео-катсцен
  useEffect(() => {
    soundEngine.setMusicEnabled(settings.musicEnabled);
    soundEngine.setMusicDucked(Boolean(activeCutscene));
    if (screen !== 'playing') {
      soundEngine.setMusicMood('calm');
    } else if (gameState?.warTheater) {
      soundEngine.setMusicMood('war');
    } else if (isCrisis || isCritical) {
      soundEngine.setMusicMood('tension');
    } else {
      soundEngine.setMusicMood('calm');
    }
  }, [screen, settings.musicEnabled, activeCutscene, gameState?.warTheater, isCrisis, isCritical]);

  return (
    <PhoneShell
      shakeKey={shakeKey}
      criticalVignette={isCritical}
      chapterAccentHex={screen === 'playing' ? (chapter?.themeAccentHex ?? '#E6B85C') : '#E6B85C'}
      isCrisis={isCrisis}
    >
      {screen === 'title' && <TitleScreen />}
      {screen === 'leader_select' && <LeaderSelectScreen />}
      {screen === 'playing' && gameState && currentCard && (
        <>
          <TopMetricsBar
            meters={gameState.meters}
            preview={preview}
            lastDeltas={gameState.lastDeltas}
            lastShiftId={gameState.lastShiftId}
            trophyBonus={Math.min(2, gameState.controlledTerritories.length)}
            goldenBalanceStreak={gameState.goldenBalanceStreak ?? 0}
          />
          <NewsTicker gameState={gameState} />
          {gameState.warTheater && (
            <WarFrontBar
              warTheater={gameState.warTheater}
              onOfferPeace={(act) => runWarOffer(act)}
              onOpenMap={() => setWorldMapOpen(true)}
            />
          )}
          {/* Динамическая точка крепления тоста строго под СВОДКОЙ и линией фронта — без перекрытия на 360×640 */}
          {lastToast && !activeCutscene && (
            <div className="pointer-events-none relative h-0 w-full z-50">
              <div className="absolute top-1.5 left-2.5 right-2.5 flex justify-center">
                <div
                  className="py-1.5 px-3.5 rounded-full font-ui text-[10.5px] leading-tight font-bold text-[#F8F0DF] text-center truncate max-w-[94%] border border-[#C69B4B]"
                  style={{
                    background: 'linear-gradient(180deg, #3C2618 0%, #24160D 100%)',
                    boxShadow:
                      '0 8px 20px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(240, 210, 132, 0.3)'
                  }}
                >
                  {lastToast}
                </div>
              </div>
            </div>
          )}
          <SwipeCardStage
            gameState={gameState}
            card={currentCard}
            deckBackStyle={metaState.selectedDeckBack ?? 'classic'}
            onPreviewChange={setPreview}
            onSwipeCommit={(dir) => swipe(dir)}
          />
          <BottomBar
            gameState={gameState}
            speaker={speaker}
            isSelfDeepfake={Boolean(currentCard.kind === 'deepfake' && currentCard.allowSelfDeepfake)}
          />
        </>
      )}
      {screen === 'legacy' && <LegacyScreen />}

      {chapterBanner && !activeCutscene && <ChapterBanner {...chapterBanner} />}

      <ArchiveModal />
      {gameState && (
        <>
          <WorldMapModal
            open={worldMapOpen}
            gameState={gameState}
            onClose={() => setWorldMapOpen(false)}
            onOpenCabinet={(nid) => openCabinetForNation(nid)}
            onDeclareWar={(eid) => declareWar(eid)}
            onMapAction={(act, tid) => runMapAction(act, tid)}
            onBuildMegaproject={(pid) => runMegaproject(pid)}
          />
          <CabinetActionModal
            open={cabinetOpen}
            gameState={gameState}
            initialNationId={preselectedNationId}
            onClose={() => setCabinetOpen(false)}
            onExecute={(act, tid) => runCabinetAction(act, tid)}
          />
          {settings.yearNewspaperEnabled && !activeCutscene && !worldMapOpen && !cabinetOpen && (
            <YearNewspaperModal
              report={gameState.pendingYearReport}
              capitalName={gameState.capitalName}
              nationName={nationName}
              straitController={gameState.straitController}
              onClose={closeYearReport}
            />
          )}
        </>
      )}
      <CutsceneModal
        cutscene={activeCutscene}
        defaultMuted={settings.muted}
        onClose={closeCutscene}
      />
      <AllySaveOverlay
        save={gameState?.lastAllySave ?? null}
        onDismiss={clearAllySave}
      />
    </PhoneShell>
  );
}

export default App;
