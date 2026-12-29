import { useEffect, useRef, useState } from 'react';
import { CONTENT_DB } from '../../content/decks';
import { METERS } from '../../content/metrics';
import { SOUTH_STRAIT_META } from '../../content/nations';
import type { NationEmblem, RunModifierMode } from '../../engine/types';
import { MeterIcon, SmallPixelIcon } from '../../pixel-art/icons';
import { PortraitView } from '../../pixel-art/PortraitView';
import { useGameStore } from '../../store/useGameStore';

type DifficultyStoreSlice = {
  setRunModifier?: (mode: RunModifierMode) => void;
};

function NationCrest({
  emblem,
  accentHex,
  secondaryHex,
  compact = false,
  uid = 'main'
}: {
  emblem: NationEmblem;
  accentHex: string;
  secondaryHex: string;
  compact?: boolean;
  uid?: string;
}) {
  const gradId = `crest-grad-${uid}-${emblem}-${accentHex.replace('#', '')}`;
  const glowId = `crest-glow-${uid}-${emblem}-${secondaryHex.replace('#', '')}`;

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center p-1.5 select-none"
      style={{
        background: `radial-gradient(circle at 50% 42%, ${accentHex}2E 0%, #1F2F28 60%, #12211B 100%)`
      }}
    >
      <div
        className="absolute inset-1.5 rounded-[10px] border pointer-events-none"
        style={{ borderColor: `${accentHex}66` }}
      />
      {!compact && (
        <div
          className="absolute inset-2.5 rounded-[8px] border border-dashed pointer-events-none"
          style={{ borderColor: `${secondaryHex}40` }}
        />
      )}

      <svg
        viewBox="0 0 120 120"
        className={`${compact ? 'w-[76%] h-[76%]' : 'w-[74%] h-[74%] max-w-[104px] max-h-[104px]'} drop-shadow-[0_6px_14px_rgba(0,0,0,0.48)]`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentHex} />
            <stop offset="100%" stopColor={secondaryHex} />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.34" />
            <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="60" cy="60" r="46" fill={`url(#${glowId})`} />
        <circle
          cx="60"
          cy="60"
          r="41"
          fill="rgba(16,32,26,0.72)"
          stroke={`url(#${gradId})`}
          strokeWidth="2.4"
        />
        <circle cx="60" cy="60" r="35" fill="none" stroke={`${accentHex}4D`} strokeWidth="1" />

        {emblem === 'crown' && (
          <g fill={`url(#${gradId})`} stroke="#F8F0DF" strokeWidth="1" strokeLinejoin="round">
            <path d="M29 74 L25 46 L42 56 L60 34 L78 56 L95 46 L91 74 Z" />
            <rect x="31" y="78" width="58" height="7" rx="3" />
            <circle cx="60" cy="30" r="4" fill="#F8F0DF" stroke="none" />
            <circle cx="25" cy="43" r="3" fill={secondaryHex} stroke="none" />
            <circle cx="95" cy="43" r="3" fill={secondaryHex} stroke="none" />
            <circle cx="60" cy="63" r="4.5" fill={secondaryHex} stroke="#F8F0DF" strokeWidth="1" />
            <circle cx="44" cy="65" r="2.8" fill="#141218" stroke="none" />
            <circle cx="76" cy="65" r="2.8" fill="#141218" stroke="none" />
          </g>
        )}

        {emblem === 'horse' && (
          <g fill={`url(#${gradId})`} stroke="#F8F0DF" strokeWidth="1" strokeLinejoin="round">
            <path d="M36 84 C36 69 40 58 49 50 C46 47 45 43 47 40 L44 33 L53 38 C58 36 65 36 72 39 L84 52 C86 55 84 60 80 61 L71 60 C68 65 66 72 72 84 Z" />
            <path
              d="M47 50 C40 52 35 58 34 66 C39 63 43 63 46 65"
              fill={secondaryHex}
              stroke="none"
            />
            <path
              d="M48 41 C43 42 38 46 37 51"
              fill="none"
              stroke={accentHex}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="67" cy="46" r="2.2" fill="#141218" stroke="none" />
            <rect x="33" y="84" width="44" height="5" rx="2.5" fill={accentHex} stroke="none" />
          </g>
        )}

        {emblem === 'anchor' && (
          <g
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="60" cy="36" r="6.5" stroke={accentHex} strokeWidth="3.5" />
            <line x1="60" y1="43" x2="60" y2="83" />
            <line x1="45" y1="53" x2="75" y2="53" stroke={secondaryHex} strokeWidth="4" />
            <path d="M34 66 C36 80 47 86 60 86 C73 86 84 80 86 66" />
            <path d="M34 66 L29 73 L39 73 Z" fill={accentHex} stroke="none" />
            <path d="M86 66 L81 73 L91 73 Z" fill={accentHex} stroke="none" />
            <circle cx="60" cy="86" r="3.5" fill="#F8F0DF" stroke="none" />
          </g>
        )}

        {emblem === 'mountain' && (
          <g strokeLinejoin="round">
            <polygon points="24,82 48,46 64,66 78,42 96,82" fill={secondaryHex} opacity="0.82" />
            <polygon
              points="32,82 60,33 88,82"
              fill={`url(#${gradId})`}
              stroke="#F8F0DF"
              strokeWidth="1.2"
            />
            <polygon
              points="60,33 49,52 56,50 60,56 64,50 71,52"
              fill="#F8F0DF"
              opacity="0.92"
            />
            <rect x="24" y="82" width="72" height="5" rx="2.5" fill={accentHex} />
            <circle cx="60" cy="24" r="3" fill={accentHex} />
          </g>
        )}

        {emblem === 'dragon' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M36 78 C30 66 34 48 48 40 C58 34 73 36 82 46 L72 48 C65 44 55 45 50 51 C44 58 47 68 56 71 C65 74 74 69 78 60 L87 64 C82 77 69 85 55 83 C47 82 40 80 36 78 Z"
              fill={`url(#${gradId})`}
              stroke="#F8F0DF"
              strokeWidth="1"
            />
            <path d="M49 39 L44 29 L55 35 Z" fill={secondaryHex} />
            <path d="M62 35 L64 25 L70 36 Z" fill={accentHex} />
            <path d="M82 46 L93 43 L85 52 Z" fill="#F8F0DF" />
            <circle cx="69" cy="46" r="2.2" fill="#141218" />
            <circle cx="62" cy="59" r="5" fill={secondaryHex} stroke="#F8F0DF" strokeWidth="1" />
          </g>
        )}

        {emblem === 'eagle' && (
          <g fill={`url(#${gradId})`} stroke="#F8F0DF" strokeWidth="1" strokeLinejoin="round">
            <path d="M60 44 C50 38 37 36 25 40 L33 49 L27 54 L39 58 L35 65 L52 63 L55 77 L60 85 L65 77 L68 63 L85 65 L81 58 L93 54 L87 49 L95 40 C83 36 70 38 60 44 Z" />
            <polygon points="60,30 55,44 65,44" fill="#F8F0DF" stroke="none" />
            <path d="M60 33 L68 37 L61 39 Z" fill={secondaryHex} stroke="none" />
            <polygon
              points="60,51 67,59 60,72 53,59"
              fill="#141218"
              stroke={secondaryHex}
              strokeWidth="1.2"
            />
            <circle cx="60" cy="60" r="2.6" fill={accentHex} stroke="none" />
          </g>
        )}
      </svg>

      {!compact && (
        <div
          className="mt-0.5 font-ui text-[8.5px] font-bold tracking-[0.2em] uppercase opacity-95"
          style={{ color: accentHex }}
        >
          Герб державы
        </div>
      )}
    </div>
  );
}

function getNationShortName(nationId: string): string {
  if (nationId === SOUTH_STRAIT_META.id) return SOUTH_STRAIT_META.shortName;
  return CONTENT_DB.nations.find((n) => n.id === nationId)?.shortName ?? nationId;
}

export function LeaderSelectScreen() {
  const store = useGameStore();
  const {
    selectedMode,
    selectedNationId,
    selectedLeaderId,
    inheritWorld,
    metaState,
    setSelectedMode,
    setSelectedNationId,
    setSelectedLeaderId,
    setInheritWorld,
    setScreen,
    beginNewRun
  } = store;
  const { setRunModifier } = store as typeof store & DifficultyStoreSlice;

  const unlockedMetaItems = metaState.unlockedMetaItems ?? [];
  const hasHardcore = unlockedMetaItems.includes('meta_hardcore');
  const hasChaos = unlockedMetaItems.includes('meta_chaos');
  const showDifficultyStrip = hasHardcore || hasChaos;
  const selectedModifier: RunModifierMode = metaState.selectedRunModifier ?? 'normal';

  const nations = CONTENT_DB.nations;
  const nationIdx = Math.max(
    0,
    nations.findIndex((n) => n.id === selectedNationId)
  );
  const nation = nations[nationIdx];
  const prevNation = nations[(nationIdx - 1 + nations.length) % nations.length];
  const nextNation = nations[(nationIdx + 1) % nations.length];
  const nationBuff = CONTENT_DB.modifiers[nation.selectionBuffModifierId];
  const nationTrump = CONTENT_DB.trumps[nation.startingTrumpId];

  const leaders = CONTENT_DB.leaders;
  const leaderIdx = Math.max(
    0,
    leaders.findIndex((l) => l.id === selectedLeaderId)
  );
  const leader = leaders[leaderIdx];
  const prevLeader = leaders[(leaderIdx - 1 + leaders.length) % leaders.length];
  const nextLeader = leaders[(leaderIdx + 1) % leaders.length];
  const char = CONTENT_DB.characters[leader.characterId];
  const prevChar = CONTENT_DB.characters[prevLeader.characterId];
  const nextChar = CONTENT_DB.characters[nextLeader.characterId];
  const buff = CONTENT_DB.modifiers[leader.selectionBuffModifierId];
  const trump = CONTENT_DB.trumps[leader.startingTrumpId];
  const isUnlocked = metaState.unlockedLeaderIds.includes(leader.id);
  const isPrevLeaderUnlocked = metaState.unlockedLeaderIds.includes(prevLeader.id);
  const isNextLeaderUnlocked = metaState.unlockedLeaderIds.includes(nextLeader.id);

  const dragStartRef = useRef<number | null>(null);
  const [failedCrestIds, setFailedCrestIds] = useState<Record<string, boolean>>({});
  const [slideState, setSlideState] = useState<{ dir: 'left' | 'right' | null; key: number }>({
    dir: null,
    key: 0
  });

  const nationCrestUrl = (nation as typeof nation & { crestUrl?: string }).crestUrl;
  const prevCrestUrl = (prevNation as typeof prevNation & { crestUrl?: string }).crestUrl;
  const nextCrestUrl = (nextNation as typeof nextNation & { crestUrl?: string }).crestUrl;
  const showCrestImage = Boolean(nationCrestUrl && !failedCrestIds[nation.id]);
  const showPrevCrestImage = Boolean(prevCrestUrl && !failedCrestIds[prevNation.id]);
  const showNextCrestImage = Boolean(nextCrestUrl && !failedCrestIds[nextNation.id]);

  const markSlide = (delta: number) => {
    setSlideState((prev) => ({
      dir: delta > 0 ? 'right' : 'left',
      key: prev.key + 1
    }));
  };

  const goNation = (delta: number) => {
    const nextIdx = (nationIdx + delta + nations.length) % nations.length;
    markSlide(delta);
    setSelectedNationId(nations[nextIdx].id);
  };

  const goLeader = (delta: number) => {
    const nextIdx = (leaderIdx + delta + leaders.length) % leaders.length;
    markSlide(delta);
    setSelectedLeaderId(leaders[nextIdx].id);
  };

  const go = (delta: number) => {
    if (selectedMode === 'nation') goNation(delta);
    else goLeader(delta);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'Enter') {
        if (selectedMode === 'nation') beginNewRun(nation.id);
        else if (isUnlocked) beginNewRun(leader.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const nationAllies = Object.entries(nation.initialDiplomacy).filter(([, v]) => v > 0);
  const nationRivals = Object.entries(nation.initialDiplomacy).filter(([, v]) => v < 0);

  const allies = Object.entries(leader.initialLoyaltyOverrides).filter(([, v]) => v > 0);
  const rivals = Object.entries(leader.initialLoyaltyOverrides).filter(([, v]) => v < 0);

  const worldLegacy = metaState.worldLegacy;
  const legacyTrophies = worldLegacy?.controlledTerritories.length ?? 0;

  const extraTopStrips = (worldLegacy ? 1 : 0) + (showDifficultyStrip ? 1 : 0);
  const mainCardHeightClass =
    extraTopStrips >= 2
      ? 'h-[clamp(124px,19.5dvh,178px)]'
      : extraTopStrips === 1
        ? 'h-[clamp(136px,21.5dvh,194px)]'
        : 'h-[clamp(146px,23.5dvh,206px)]';
  const peekCardHeightClass =
    extraTopStrips >= 2
      ? 'h-[clamp(96px,15dvh,136px)]'
      : 'h-[clamp(108px,17dvh,150px)]';

  const slideAnimClass =
    slideState.dir === 'right'
      ? 'carousel-slide-right'
      : slideState.dir === 'left'
        ? 'carousel-slide-left'
        : '';

  return (
    <div className="baize-felt bg-[#143B2D] relative z-10 flex-1 flex flex-col justify-between p-2.5 [@media(min-height:740px)]:p-3.5 min-h-0 overflow-hidden">
      {/* Мягкий верхний свет лампы */}
      <div
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[300px] h-[160px] rounded-full blur-3xl opacity-22"
        style={{ background: 'radial-gradient(circle, #F5D991 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      {/* Верхний блок: ореховая шапка + переключатель режима + доп. полоски */}
      <div className="relative z-10 flex flex-col gap-1.5 shrink-0">
        {/* Ореховая шапка */}
        <div
          className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-2xl border border-[#B58B42]/55 shadow-[0_6px_16px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(232,196,114,0.22)]"
          style={{ background: 'linear-gradient(180deg, #3A2518 0%, #24160E 100%)' }}
        >
          <button
            type="button"
            onClick={() => setScreen('title')}
            className="px-2.5 py-1 rounded-full bg-[#24160E] border border-[#B58B42]/65 font-ui text-[10.5px] font-semibold text-[#F8F0DF] hover:text-[#E8C472] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            ← Меню
          </button>
          <div className="font-serif-title text-[16px] font-bold text-[#F8F0DF] truncate">
            {selectedMode === 'nation' ? 'Выбор державы' : 'Выбор героя'}
          </div>
          <span className="font-ui text-[10.5px] font-bold text-[#E8C472] text-right whitespace-nowrap shrink-0 tabular-nums pr-1">
            {selectedMode === 'nation'
              ? `${nationIdx + 1}/${nations.length}`
              : `${leaderIdx + 1}/${leaders.length} (${metaState.unlockedLeaderIds.length})`}
          </span>
        </div>

        {/* Переключатель режима: Державы / Герои */}
        <div className="grid grid-cols-2 gap-1 p-0.5 rounded-full bg-[#24160E] border border-[#B58B42]/45 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
          <button
            type="button"
            onClick={() => {
              setSlideState((prev) => ({ dir: null, key: prev.key + 1 }));
              setSelectedMode('nation');
            }}
            className={`py-1.5 rounded-full font-ui text-[10.5px] font-bold tracking-wide transition-all cursor-pointer ${
              selectedMode === 'nation'
                ? 'bg-[#D8AD52] text-[#241911] shadow-[0_2px_8px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,244,209,0.75)]'
                : 'text-[#C8D8CE] hover:text-[#F8F0DF]'
            }`}
          >
            Державы ({nations.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setSlideState((prev) => ({ dir: null, key: prev.key + 1 }));
              setSelectedMode('hero');
            }}
            className={`py-1.5 rounded-full font-ui text-[10.5px] font-bold tracking-wide transition-all cursor-pointer ${
              selectedMode === 'hero'
                ? 'bg-[#D8AD52] text-[#241911] shadow-[0_2px_8px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,244,209,0.75)]'
                : 'text-[#C8D8CE] hover:text-[#F8F0DF]'
            }`}
          >
            Герои ({leaders.length})
          </button>
        </div>

        {/* Плашка «Мир помнит (+5 лет)» */}
        {worldLegacy && (
          <button
            type="button"
            onClick={() => setInheritWorld(!inheritWorld)}
            className={`w-full px-2.5 py-1 rounded-xl border flex items-center justify-between gap-2 transition-all cursor-pointer ${
              inheritWorld
                ? 'parchment-panel bg-[#F5EBD4] border-[#B58B42] shadow-[0_4px_12px_rgba(0,0,0,0.28)]'
                : 'bg-[#24160E]/85 border-[#B58B42]/40'
            }`}
            style={
              inheritWorld
                ? { background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }
                : undefined
            }
          >
            <div className="min-w-0 text-left flex items-center gap-2">
              <span
                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                  inheritWorld
                    ? 'bg-[#186E48] border-[#186E48] text-[#F8F0DF]'
                    : 'border-[#C8D8CE]/50'
                }`}
              >
                {inheritWorld && <SmallPixelIcon name="check" color="#F8F0DF" size={10} />}
              </span>
              <div className="min-w-0">
                <div
                  className={`font-ui text-[9.5px] font-bold leading-none truncate ${
                    inheritWorld ? 'text-[#8E631D]' : 'text-[#E8C472]'
                  }`}
                >
                  Мир помнит (+5 лет)
                </div>
                <div
                  className={`font-body text-[9px] leading-tight mt-0.5 truncate ${
                    inheritWorld ? 'text-[#5E4B39]' : 'text-[#C8D8CE]'
                  }`}
                >
                  Столица: {worldLegacy.capitalName}
                  {legacyTrophies > 0 ? ` · Трофеи: ${legacyTrophies}` : ''}
                </div>
              </div>
            </div>
            <span
              className={`font-ui text-[8.5px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 border ${
                inheritWorld
                  ? 'bg-[#186E48]/14 text-[#186E48] border-[#186E48]/40'
                  : 'bg-[#342116] text-[#C8D8CE] border-[#B58B42]/30'
              }`}
            >
              {inheritWorld ? 'вкл' : 'выкл'}
            </span>
          </button>
        )}

        {/* Выбор сложности */}
        {showDifficultyStrip && (
          <div className="grid grid-cols-3 gap-1 p-0.5 rounded-full bg-[#24160E] border border-[#B58B42]/40">
            {(
              [
                {
                  mode: 'normal',
                  label: 'Обычный',
                  unlocked: true,
                  accent: '#D8AD52',
                  ink: '#241911'
                },
                {
                  mode: 'hardcore',
                  label: 'Хардкор',
                  unlocked: hasHardcore,
                  accent: '#9E2A2B',
                  ink: '#F8F0DF'
                },
                {
                  mode: 'chaos',
                  label: 'Хаос',
                  unlocked: hasChaos,
                  accent: '#7D53A8',
                  ink: '#F8F0DF'
                }
              ] as {
                mode: RunModifierMode;
                label: string;
                unlocked: boolean;
                accent: string;
                ink: string;
              }[]
            ).map((opt) => {
              const active = selectedModifier === opt.mode && opt.unlocked;
              return (
                <button
                  key={opt.mode}
                  type="button"
                  disabled={!opt.unlocked}
                  onClick={() => opt.unlocked && setRunModifier?.(opt.mode)}
                  className={`py-1 px-1 rounded-full font-ui text-[9.5px] font-bold tracking-tight transition-all flex items-center justify-center gap-1 whitespace-nowrap ${
                    active
                      ? 'shadow-[0_2px_8px_rgba(0,0,0,0.35)] cursor-pointer'
                      : opt.unlocked
                        ? 'text-[#C8D8CE] hover:text-[#F8F0DF] cursor-pointer'
                        : 'text-[#C8D8CE]/40 cursor-not-allowed'
                  }`}
                  style={active ? { backgroundColor: opt.accent, color: opt.ink } : undefined}
                >
                  {!opt.unlocked && <SmallPixelIcon name="lock" color="#C8D8CE" size={9} />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Центральная зона: карусель с соседними peek-картами + пергаментные карточки */}
      <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-evenly gap-1.5 my-1">
        {/* Карусель */}
        <div
          className="relative flex flex-col items-center shrink-0 touch-pan-y select-none"
          onPointerDown={(e) => {
            dragStartRef.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStartRef.current === null) return;
            const dx = e.clientX - dragStartRef.current;
            dragStartRef.current = null;
            if (dx < -36) go(1);
            else if (dx > 36) go(-1);
          }}
        >
          <div className="relative w-full flex items-center justify-center px-1">
            {/* Стрелка влево */}
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={selectedMode === 'nation' ? 'Предыдущая держава' : 'Предыдущий герой'}
              className="z-30 w-7 h-7 [@media(min-height:740px)]:w-8 [@media(min-height:740px)]:h-8 rounded-full bg-[#2B1B12] border border-[#B58B42]/65 text-[#E8C472] text-lg leading-none flex items-center justify-center cursor-pointer shrink-0 shadow-[0_4px_12px_rgba(0,0,0,0.42)] hover:brightness-115 mr-auto"
            >
              ‹
            </button>

            {/* Левая peek-карта */}
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => go(-1)}
              className={`absolute left-1/2 -translate-x-[126%] [@media(min-height:740px)]:-translate-x-[122%] ${peekCardHeightClass} aspect-[3.7/4.1] -rotate-[8deg] rounded-[13px] bg-[#EFE2C6] p-1 border border-[#B58B42]/75 opacity-60 hover:opacity-80 transition-opacity cursor-pointer shadow-[0_8px_18px_rgba(0,0,0,0.45)] overflow-hidden z-0`}
            >
              <div className="w-full h-full rounded-[9px] overflow-hidden border border-[#B58B42]/50 bg-[#1B2B24] relative">
                {selectedMode === 'nation' ? (
                  showPrevCrestImage ? (
                    <img
                      src={prevCrestUrl}
                      alt=""
                      draggable={false}
                      onError={() =>
                        setFailedCrestIds((prev) =>
                          prev[prevNation.id] ? prev : { ...prev, [prevNation.id]: true }
                        )
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <NationCrest
                      emblem={prevNation.emblemIcon}
                      accentHex={prevNation.accentHex}
                      secondaryHex={prevNation.secondaryHex}
                      compact
                      uid="prev"
                    />
                  )
                ) : (
                  <PortraitView
                    src={prevChar.portraitUrl}
                    alt=""
                    silhouette={!isPrevLeaderUnlocked}
                    accentHex={prevChar.accentHex}
                    isAnimated={false}
                  />
                )}
                <div className="absolute inset-0 bg-[#143B2D]/28 pointer-events-none" />
              </div>
            </button>

            {/* Центральная активная карта в толстой ivory-рамке */}
            <div
              key={`${selectedMode}-${slideState.key}`}
              className={`relative z-20 ${slideAnimClass} ${mainCardHeightClass} aspect-[3.8/4.2] rounded-[18px] bg-[#FAF3E2] p-1.5 border-2 border-[#B58B42] shadow-[0_16px_34px_rgba(5,18,13,0.62),inset_0_1px_0_#FFFFFF]`}
            >
              <div className="relative w-full h-full rounded-[12px] overflow-hidden border border-[#B58B42]/80 bg-[#172821]">
                {selectedMode === 'nation' ? (
                  showCrestImage ? (
                    <>
                      <img
                        src={nationCrestUrl}
                        alt={nation.name}
                        draggable={false}
                        onError={() =>
                          setFailedCrestIds((prev) =>
                            prev[nation.id] ? prev : { ...prev, [nation.id]: true }
                          )
                        }
                        className="w-full h-full object-cover select-none"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(20,59,45,0.12) 0%, transparent 25%, transparent 72%, rgba(20,16,12,0.28) 100%)'
                        }}
                      />
                      <div
                        className="absolute inset-1 rounded-[9px] border pointer-events-none"
                        style={{ borderColor: `${nation.accentHex}88` }}
                      />
                    </>
                  ) : (
                    <NationCrest
                      emblem={nation.emblemIcon}
                      accentHex={nation.accentHex}
                      secondaryHex={nation.secondaryHex}
                    />
                  )
                ) : (
                  <PortraitView
                    src={char.portraitUrl}
                    alt={char.name}
                    silhouette={!isUnlocked}
                    accentHex={char.accentHex}
                  />
                )}
              </div>
              {/* Угловые латунные гвоздики рамки */}
              <span
                className="pointer-events-none absolute top-1 left-1 w-1 h-1 rounded-full bg-[#B58B42]"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute top-1 right-1 w-1 h-1 rounded-full bg-[#B58B42]"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-1 left-1 w-1 h-1 rounded-full bg-[#B58B42]"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-1 right-1 w-1 h-1 rounded-full bg-[#B58B42]"
                aria-hidden="true"
              />
            </div>

            {/* Правая peek-карта */}
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => go(1)}
              className={`absolute right-1/2 translate-x-[126%] [@media(min-height:740px)]:translate-x-[122%] ${peekCardHeightClass} aspect-[3.7/4.1] rotate-[8deg] rounded-[13px] bg-[#EFE2C6] p-1 border border-[#B58B42]/75 opacity-60 hover:opacity-80 transition-opacity cursor-pointer shadow-[0_8px_18px_rgba(0,0,0,0.45)] overflow-hidden z-0`}
            >
              <div className="w-full h-full rounded-[9px] overflow-hidden border border-[#B58B42]/50 bg-[#1B2B24] relative">
                {selectedMode === 'nation' ? (
                  showNextCrestImage ? (
                    <img
                      src={nextCrestUrl}
                      alt=""
                      draggable={false}
                      onError={() =>
                        setFailedCrestIds((prev) =>
                          prev[nextNation.id] ? prev : { ...prev, [nextNation.id]: true }
                        )
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <NationCrest
                      emblem={nextNation.emblemIcon}
                      accentHex={nextNation.accentHex}
                      secondaryHex={nextNation.secondaryHex}
                      compact
                      uid="next"
                    />
                  )
                ) : (
                  <PortraitView
                    src={nextChar.portraitUrl}
                    alt=""
                    silhouette={!isNextLeaderUnlocked}
                    accentHex={nextChar.accentHex}
                    isAnimated={false}
                  />
                )}
                <div className="absolute inset-0 bg-[#143B2D]/28 pointer-events-none" />
              </div>
            </button>

            {/* Стрелка вправо */}
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={selectedMode === 'nation' ? 'Следующая держава' : 'Следующий герой'}
              className="z-30 w-7 h-7 [@media(min-height:740px)]:w-8 [@media(min-height:740px)]:h-8 rounded-full bg-[#2B1B12] border border-[#B58B42]/65 text-[#E8C472] text-lg leading-none flex items-center justify-center cursor-pointer shrink-0 shadow-[0_4px_12px_rgba(0,0,0,0.42)] hover:brightness-115 ml-auto"
            >
              ›
            </button>
          </div>

          {/* Точки-индикаторы */}
          <div className="flex items-center gap-0.5 mt-1">
            {selectedMode === 'nation'
              ? nations.map((n, i) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      if (i !== nationIdx) markSlide(i > nationIdx ? 1 : -1);
                      setSelectedNationId(n.id);
                    }}
                    className="py-1 px-0.5 flex items-center justify-center cursor-pointer"
                    aria-label={n.name}
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all ${
                        i === nationIdx ? 'w-5 bg-[#E8C472]' : 'w-1.5 bg-[#F8F0DF]/35'
                      }`}
                    />
                  </button>
                ))
              : leaders.map((l, i) => {
                  const unl = metaState.unlockedLeaderIds.includes(l.id);
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        if (i !== leaderIdx) markSlide(i > leaderIdx ? 1 : -1);
                        setSelectedLeaderId(l.id);
                      }}
                      className="py-1 px-0.5 flex items-center justify-center cursor-pointer"
                      aria-label={CONTENT_DB.characters[l.characterId].name}
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all ${
                          i === leaderIdx
                            ? 'w-5 bg-[#E8C472]'
                            : unl
                              ? 'w-1.5 bg-[#F8F0DF]/40'
                              : 'w-1.5 bg-[#F8F0DF]/16'
                        }`}
                      />
                    </button>
                  );
                })}
          </div>
        </div>

        {/* Название + девиз */}
        <div className="text-center shrink-0 px-1">
          {selectedMode === 'nation' ? (
            <>
              <h2 className="font-serif-title text-[19px] [@media(min-height:740px)]:text-[22px] font-bold text-[#F8F0DF] leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
                {nation.name}
              </h2>
              <p className="font-ui text-[9px] font-bold text-[#E8C472] tracking-[0.16em] uppercase mt-0.5">
                {nation.regionLabel}
              </p>
              <p className="font-body text-[10.5px] [@media(min-height:740px)]:text-[11.5px] text-[#C8D8CE] italic leading-tight mt-0.5">
                «{nation.motto}»
              </p>
            </>
          ) : (
            <>
              <h2 className="font-serif-title text-[19px] [@media(min-height:740px)]:text-[22px] font-bold text-[#F8F0DF] leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
                {isUnlocked ? char.name : 'Секретный лидер'}
              </h2>
              <p className="font-ui text-[9px] font-bold text-[#E8C472] tracking-[0.16em] uppercase mt-0.5">
                {isUnlocked ? leader.title : 'Выполни условие для открытия'}
              </p>
              {isUnlocked && (
                <p className="font-body text-[10.5px] [@media(min-height:740px)]:text-[11.5px] text-[#C8D8CE] italic leading-tight mt-0.5">
                  «{leader.playstyle}»
                </p>
              )}
            </>
          )}
        </div>

        {/* Пергаментные инфо-карточки */}
        <div className="min-h-0 flex flex-col gap-1.5 [@media(min-height:740px)]:gap-2 overflow-y-auto no-scrollbar pr-0">
          {/* 4 стартовые шкалы на пергаменте */}
          <div
            className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] px-2.5 py-2 [@media(min-height:740px)]:py-2.5 grid grid-cols-4 gap-2 shadow-[0_6px_16px_rgba(5,18,13,0.34),inset_0_1px_0_rgba(255,255,255,0.75)]"
            style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
          >
            {METERS.map((m) => {
              const val =
                selectedMode === 'nation'
                  ? nation.startingMeters[m.key]
                  : leader.startingMeters[m.key];
              const showVal = selectedMode === 'nation' || isUnlocked;
              return (
                <div key={m.key} className="flex flex-col items-center">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="w-[18px] h-[18px] rounded-full bg-[#241911] border border-[#B58B42]/75 flex items-center justify-center shrink-0">
                      <MeterIcon meter={m.key} color={m.color} size={11} />
                    </span>
                    <span className="font-ui text-[10.5px] font-bold text-[#241911] tabular-nums">
                      {showVal ? val : '??'}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#DDD0B3] shadow-[inset_0_1px_2px_rgba(36,25,17,0.22)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{ width: `${showVal ? val : 0}%`, backgroundColor: m.color }}
                    />
                  </div>
                  <span className="font-ui text-[8px] font-bold text-[#5E4B39] mt-0.5 uppercase tracking-wide">
                    {m.shortLabel}
                  </span>
                </div>
              );
            })}
          </div>

          {selectedMode === 'nation' ? (
            <>
              {/* Доктрина */}
              {nationBuff && (
                <div
                  className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] px-2.5 py-2 [@media(min-height:740px)]:py-2.5 shadow-[0_6px_14px_rgba(5,18,13,0.3),inset_0_1px_0_rgba(255,255,255,0.75)]"
                  style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 border border-[#B58B42]/60"
                      style={{ backgroundColor: '#241911' }}
                    >
                      <SmallPixelIcon name="star" color="#E8C472" size={10} />
                    </span>
                    <span className="font-ui text-[9.5px] font-bold tracking-[0.08em] uppercase text-[#8E631D]">
                      Доктрина: {nation.doctrineName}
                    </span>
                  </div>
                  <p className="font-body text-[10.5px] [@media(min-height:740px)]:text-[11px] text-[#241911] leading-snug">
                    {nationBuff.description}
                  </p>
                </div>
              )}

              {/* Козырь с латунным медальоном */}
              {nationTrump && (
                <div
                  className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] px-2.5 py-2 [@media(min-height:740px)]:py-2.5 flex items-start gap-2 shadow-[0_6px_14px_rgba(5,18,13,0.3),inset_0_1px_0_rgba(255,255,255,0.75)]"
                  style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
                >
                  <div
                    className="w-7 h-7 rounded-full border border-[#7A571A] flex items-center justify-center shrink-0 mt-0.5 shadow-[inset_0_1px_0_#FFF0C2,0_2px_6px_rgba(36,25,17,0.32)]"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #F5DA90 0%, #C6963D 65%, #8E631D 100%)'
                    }}
                  >
                    <SmallPixelIcon name="bolt" color="#241911" size={14} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-ui text-[10px] font-bold text-[#8E631D] leading-snug">
                      Козырь: {nationTrump.name} · {nationTrump.cooldownTurns} мес.
                    </div>
                    <p className="font-body text-[10px] [@media(min-height:740px)]:text-[10.5px] text-[#5E4B39] leading-snug">
                      {nationTrump.description}
                    </p>
                  </div>
                </div>
              )}

              {/* Союзники / Соперники — с переносом строк, без обрезки */}
              {(nationAllies.length > 0 || nationRivals.length > 0) && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-0.5">
                  {nationAllies.map(([id]) => (
                    <span
                      key={`ally-${id}`}
                      className="px-2 py-0.5 rounded-full bg-[#E7F3EC] border border-[#186E48]/55 font-ui text-[9.5px] font-bold text-[#186E48] leading-tight whitespace-nowrap shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
                    >
                      Союз: {getNationShortName(id)}
                    </span>
                  ))}
                  {nationRivals.map(([id]) => (
                    <span
                      key={`rival-${id}`}
                      className="px-2 py-0.5 rounded-full bg-[#F8E5E5] border border-[#9E2A2B]/55 font-ui text-[9.5px] font-bold text-[#9E2A2B] leading-tight whitespace-nowrap shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
                    >
                      Враг: {getNationShortName(id)}
                    </span>
                  ))}
                </div>
              )}
            </>
          ) : isUnlocked ? (
            <>
              {/* Бафф героя */}
              {buff && (
                <div
                  className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] px-2.5 py-2 [@media(min-height:740px)]:py-2.5 shadow-[0_6px_14px_rgba(5,18,13,0.3),inset_0_1px_0_rgba(255,255,255,0.75)]"
                  style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="w-4 h-4 rounded-full bg-[#241911] border border-[#B58B42]/60 flex items-center justify-center shrink-0">
                      <SmallPixelIcon name="star" color="#E8C472" size={10} />
                    </span>
                    <span className="font-ui text-[9.5px] font-bold tracking-[0.08em] uppercase text-[#8E631D]">
                      Бафф: {buff.name}
                    </span>
                  </div>
                  <p className="font-body text-[10.5px] [@media(min-height:740px)]:text-[11px] text-[#241911] leading-snug">
                    {buff.description}
                  </p>
                </div>
              )}

              {/* Козырь героя с латунным медальоном */}
              {trump && (
                <div
                  className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] px-2.5 py-2 [@media(min-height:740px)]:py-2.5 flex items-start gap-2 shadow-[0_6px_14px_rgba(5,18,13,0.3),inset_0_1px_0_rgba(255,255,255,0.75)]"
                  style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
                >
                  <div
                    className="w-7 h-7 rounded-full border border-[#7A571A] flex items-center justify-center shrink-0 mt-0.5 shadow-[inset_0_1px_0_#FFF0C2,0_2px_6px_rgba(36,25,17,0.32)]"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #F5DA90 0%, #C6963D 65%, #8E631D 100%)'
                    }}
                  >
                    <SmallPixelIcon name="bolt" color="#241911" size={14} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-ui text-[10px] font-bold text-[#8E631D] leading-snug">
                      Козырь: {trump.name} · {trump.cooldownTurns} мес.
                    </div>
                    <p className="font-body text-[10px] [@media(min-height:740px)]:text-[10.5px] text-[#5E4B39] leading-snug">
                      {trump.description}
                    </p>
                  </div>
                </div>
              )}

              {/* Союзники / Соперники героя — без обрезки */}
              {(allies.length > 0 || rivals.length > 0) && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-0.5">
                  {allies.slice(0, 2).map(([id, v]) => (
                    <span
                      key={`h-ally-${id}`}
                      className="px-2 py-0.5 rounded-full bg-[#E7F3EC] border border-[#186E48]/55 font-ui text-[9.5px] font-bold text-[#186E48] leading-tight whitespace-nowrap shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
                    >
                      Союзник: {CONTENT_DB.characters[id]?.shortName ?? id} (+{v})
                    </span>
                  ))}
                  {rivals.slice(0, 2).map(([id, v]) => (
                    <span
                      key={`h-rival-${id}`}
                      className="px-2 py-0.5 rounded-full bg-[#F8E5E5] border border-[#9E2A2B]/55 font-ui text-[9.5px] font-bold text-[#9E2A2B] leading-tight whitespace-nowrap shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
                    >
                      Соперник: {CONTENT_DB.characters[id]?.shortName ?? id} ({v})
                    </span>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div
              className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] p-3.5 flex flex-col items-center justify-center text-center shadow-[0_6px_16px_rgba(5,18,13,0.34),inset_0_1px_0_rgba(255,255,255,0.75)]"
              style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
            >
              <div className="w-9 h-9 rounded-full bg-[#241911] border border-[#B58B42] flex items-center justify-center">
                <SmallPixelIcon name="lock" color="#E8C472" size={18} />
              </div>
              <div className="font-serif-title text-[16px] font-bold text-[#8E631D] mt-1.5">
                Как открыть героя
              </div>
              <p className="font-body text-[11.5px] text-[#241911] mt-1 leading-snug">
                {leader.unlockHint}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Старт */}
      {selectedMode === 'nation' ? (
        <button
          type="button"
          onClick={() => beginNewRun(nation.id)}
          className="reigns-btn brass-shimmer relative z-10 w-full py-3 mt-1 shrink-0 bg-[#D4A74A] text-[#241911] border border-[#7A571A] font-ui text-[13px] font-bold tracking-wider uppercase cursor-pointer shadow-[0_8px_20px_rgba(6,18,12,0.45),inset_0_1px_0_rgba(255,244,209,0.75)]"
        >
          Возглавить державу
        </button>
      ) : (
        <button
          type="button"
          disabled={!isUnlocked}
          onClick={() => beginNewRun(leader.id)}
          className={`reigns-btn relative z-10 w-full py-3 mt-1 shrink-0 font-ui text-[13px] font-bold tracking-wider uppercase cursor-pointer ${
            isUnlocked
              ? 'brass-shimmer bg-[#D4A74A] text-[#241911] border border-[#7A571A] shadow-[0_8px_20px_rgba(6,18,12,0.45),inset_0_1px_0_rgba(255,244,209,0.75)]'
              : 'bg-[#24160E] text-[#C8D8CE]/75 border border-[#B58B42]/30'
          }`}
        >
          {isUnlocked ? 'Возглавить страну' : 'Герой заблокирован'}
        </button>
      )}
    </div>
  );
}
