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
  secondaryHex
}: {
  emblem: NationEmblem;
  accentHex: string;
  secondaryHex: string;
}) {
  const gradId = `crest-grad-${emblem}-${accentHex.replace('#', '')}`;
  const glowId = `crest-glow-${emblem}-${secondaryHex.replace('#', '')}`;

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center p-2 select-none"
      style={{
        background: `radial-gradient(circle at 50% 40%, ${accentHex}2B 0%, #1B1724 62%, #120F18 100%)`
      }}
    >
      {/* Таро-рамка */}
      <div
        className="absolute inset-2 rounded-[14px] border pointer-events-none"
        style={{ borderColor: `${accentHex}55` }}
      />
      <div
        className="absolute inset-3 rounded-[10px] border border-dashed pointer-events-none"
        style={{ borderColor: `${secondaryHex}35` }}
      />

      {/* Угловые звёздочки */}
      <span
        className="absolute top-3.5 left-3.5 w-1.5 h-1.5 rounded-full opacity-80"
        style={{ backgroundColor: accentHex }}
      />
      <span
        className="absolute top-3.5 right-3.5 w-1.5 h-1.5 rounded-full opacity-80"
        style={{ backgroundColor: accentHex }}
      />
      <span
        className="absolute bottom-3.5 left-3.5 w-1.5 h-1.5 rounded-full opacity-65"
        style={{ backgroundColor: secondaryHex }}
      />
      <span
        className="absolute bottom-3.5 right-3.5 w-1.5 h-1.5 rounded-full opacity-65"
        style={{ backgroundColor: secondaryHex }}
      />

      <svg viewBox="0 0 120 120" className="w-[78%] h-[78%] max-w-[104px] max-h-[104px] drop-shadow-[0_6px_18px_rgba(0,0,0,0.55)]">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentHex} />
            <stop offset="100%" stopColor={secondaryHex} />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.32" />
            <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Внутренний ореол и геральдическое кольцо */}
        <circle cx="60" cy="60" r="46" fill={`url(#${glowId})`} />
        <circle
          cx="60"
          cy="60"
          r="41"
          fill="rgba(20,18,24,0.68)"
          stroke={`url(#${gradId})`}
          strokeWidth="2.2"
        />
        <circle
          cx="60"
          cy="60"
          r="35"
          fill="none"
          stroke={`${accentHex}44`}
          strokeWidth="1"
        />

        {emblem === 'crown' && (
          <g fill={`url(#${gradId})`} stroke="#F6F2EA" strokeWidth="1" strokeLinejoin="round">
            <path d="M29 74 L25 46 L42 56 L60 34 L78 56 L95 46 L91 74 Z" />
            <rect x="31" y="78" width="58" height="7" rx="3" />
            <circle cx="60" cy="30" r="4" fill="#F6F2EA" stroke="none" />
            <circle cx="25" cy="43" r="3" fill={secondaryHex} stroke="none" />
            <circle cx="95" cy="43" r="3" fill={secondaryHex} stroke="none" />
            <circle cx="60" cy="63" r="4.5" fill={secondaryHex} stroke="#F6F2EA" strokeWidth="1" />
            <circle cx="44" cy="65" r="2.8" fill="#141218" stroke="none" />
            <circle cx="76" cy="65" r="2.8" fill="#141218" stroke="none" />
          </g>
        )}

        {emblem === 'horse' && (
          <g fill={`url(#${gradId})`} stroke="#F6F2EA" strokeWidth="1" strokeLinejoin="round">
            {/* Стилизованный конь степи */}
            <path d="M36 84 C36 69 40 58 49 50 C46 47 45 43 47 40 L44 33 L53 38 C58 36 65 36 72 39 L84 52 C86 55 84 60 80 61 L71 60 C68 65 66 72 72 84 Z" />
            <path
              d="M47 50 C40 52 35 58 34 66 C39 63 43 63 46 65"
              fill={secondaryHex}
              stroke="none"
            />
            <path d="M48 41 C43 42 38 46 37 51" fill="none" stroke={accentHex} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="67" cy="46" r="2.2" fill="#141218" stroke="none" />
            <rect x="33" y="84" width="44" height="5" rx="2.5" fill={accentHex} stroke="none" />
          </g>
        )}

        {emblem === 'anchor' && (
          <g fill="none" stroke={`url(#${gradId})`} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="60" cy="36" r="6.5" stroke={accentHex} strokeWidth="3.5" />
            <line x1="60" y1="43" x2="60" y2="83" />
            <line x1="45" y1="53" x2="75" y2="53" stroke={secondaryHex} strokeWidth="4" />
            <path d="M34 66 C36 80 47 86 60 86 C73 86 84 80 86 66" />
            <path d="M34 66 L29 73 L39 73 Z" fill={accentHex} stroke="none" />
            <path d="M86 66 L81 73 L91 73 Z" fill={accentHex} stroke="none" />
            <circle cx="60" cy="86" r="3.5" fill="#F6F2EA" stroke="none" />
          </g>
        )}

        {emblem === 'mountain' && (
          <g strokeLinejoin="round">
            <polygon
              points="24,82 48,46 64,66 78,42 96,82"
              fill={secondaryHex}
              opacity="0.82"
            />
            <polygon
              points="32,82 60,33 88,82"
              fill={`url(#${gradId})`}
              stroke="#F6F2EA"
              strokeWidth="1.2"
            />
            <polygon points="60,33 49,52 56,50 60,56 64,50 71,52" fill="#F6F2EA" opacity="0.92" />
            <rect x="24" y="82" width="72" height="5" rx="2.5" fill={accentHex} />
            <circle cx="60" cy="24" r="3" fill={accentHex} />
          </g>
        )}

        {emblem === 'dragon' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            {/* Стилизованный геральдический дракон / спираль пламени */}
            <path
              d="M36 78 C30 66 34 48 48 40 C58 34 73 36 82 46 L72 48 C65 44 55 45 50 51 C44 58 47 68 56 71 C65 74 74 69 78 60 L87 64 C82 77 69 85 55 83 C47 82 40 80 36 78 Z"
              fill={`url(#${gradId})`}
              stroke="#F6F2EA"
              strokeWidth="1"
            />
            <path d="M49 39 L44 29 L55 35 Z" fill={secondaryHex} />
            <path d="M62 35 L64 25 L70 36 Z" fill={accentHex} />
            <path d="M82 46 L93 43 L85 52 Z" fill="#F6F2EA" />
            <circle cx="69" cy="46" r="2.2" fill="#141218" />
            <circle cx="62" cy="59" r="5" fill={secondaryHex} stroke="#F6F2EA" strokeWidth="1" />
          </g>
        )}

        {emblem === 'eagle' && (
          <g fill={`url(#${gradId})`} stroke="#F6F2EA" strokeWidth="1" strokeLinejoin="round">
            {/* Расправленные крылья орла */}
            <path d="M60 44 C50 38 37 36 25 40 L33 49 L27 54 L39 58 L35 65 L52 63 L55 77 L60 85 L65 77 L68 63 L85 65 L81 58 L93 54 L87 49 L95 40 C83 36 70 38 60 44 Z" />
            <polygon points="60,30 55,44 65,44" fill="#F6F2EA" stroke="none" />
            <path d="M60 33 L68 37 L61 39 Z" fill={secondaryHex} stroke="none" />
            <polygon points="60,51 67,59 60,72 53,59" fill="#141218" stroke={secondaryHex} strokeWidth="1.2" />
            <circle cx="60" cy="60" r="2.6" fill={accentHex} stroke="none" />
          </g>
        )}
      </svg>

      <div
        className="mt-1 font-ui text-[9px] font-bold tracking-[0.22em] uppercase opacity-90"
        style={{ color: accentHex }}
      >
        Герб державы
      </div>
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
  const nationBuff = CONTENT_DB.modifiers[nation.selectionBuffModifierId];
  const nationTrump = CONTENT_DB.trumps[nation.startingTrumpId];

  const leaders = CONTENT_DB.leaders;
  const leaderIdx = Math.max(
    0,
    leaders.findIndex((l) => l.id === selectedLeaderId)
  );
  const leader = leaders[leaderIdx];
  const char = CONTENT_DB.characters[leader.characterId];
  const buff = CONTENT_DB.modifiers[leader.selectionBuffModifierId];
  const trump = CONTENT_DB.trumps[leader.startingTrumpId];
  const isUnlocked = metaState.unlockedLeaderIds.includes(leader.id);

  const dragStartRef = useRef<number | null>(null);
  const [failedCrestIds, setFailedCrestIds] = useState<Record<string, boolean>>({});
  const nationCrestUrl = (nation as typeof nation & { crestUrl?: string }).crestUrl;
  const showCrestImage = Boolean(nationCrestUrl && !failedCrestIds[nation.id]);

  const goNation = (delta: number) => {
    const nextIdx = (nationIdx + delta + nations.length) % nations.length;
    setSelectedNationId(nations[nextIdx].id);
  };

  const goLeader = (delta: number) => {
    const nextIdx = (leaderIdx + delta + leaders.length) % leaders.length;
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

  return (
    <div className="relative z-10 flex-1 flex flex-col justify-between p-3 min-h-0 overflow-hidden">
      {/* Шапка */}
      <div className="flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setScreen('title')}
          className="px-2.5 py-1.5 rounded-full bg-[#24202E] border border-[#F6F2EA]/10 font-ui text-[11px] font-medium text-[#F6F2EA] cursor-pointer whitespace-nowrap shrink-0"
        >
          ← Меню
        </button>
        <div className="font-serif-title text-[16px] font-bold text-[#F6F2EA] truncate">
          {selectedMode === 'nation' ? 'Выбор державы' : 'Выбор героя'}
        </div>
        <span className="font-ui text-[11px] font-semibold text-[#E6B85C] text-right whitespace-nowrap shrink-0 tabular-nums">
          {selectedMode === 'nation'
            ? `${nationIdx + 1}/${nations.length}`
            : `${leaderIdx + 1}/${leaders.length} (${metaState.unlockedLeaderIds.length})`}
        </span>
      </div>

      {/* Переключатель режима: Державы / Герои */}
      <div className="grid grid-cols-2 gap-1 p-1 mt-1.5 rounded-full bg-[#1D1926] border border-[#F6F2EA]/10 shrink-0">
        <button
          type="button"
          onClick={() => setSelectedMode('nation')}
          className={`py-1.5 rounded-full font-ui text-[10.5px] font-bold tracking-wide transition-all cursor-pointer ${
            selectedMode === 'nation'
              ? 'bg-[#E6B85C] text-[#141218] shadow-[0_2px_10px_rgba(230,184,92,0.3)]'
              : 'text-[#A39BAE] hover:text-[#F6F2EA]'
          }`}
        >
          Державы ({nations.length})
        </button>
        <button
          type="button"
          onClick={() => setSelectedMode('hero')}
          className={`py-1.5 rounded-full font-ui text-[10.5px] font-bold tracking-wide transition-all cursor-pointer ${
            selectedMode === 'hero'
              ? 'bg-[#E6B85C] text-[#141218] shadow-[0_2px_10px_rgba(230,184,92,0.3)]'
              : 'text-[#A39BAE] hover:text-[#F6F2EA]'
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
          className={`mt-1.5 w-full px-3 py-1 rounded-xl border flex items-center justify-between gap-2 transition-all cursor-pointer shrink-0 ${
            inheritWorld
              ? 'bg-[#E6B85C]/14 border-[#E6B85C]/65'
              : 'bg-[#1D1926] border-[#F6F2EA]/12 opacity-80'
          }`}
        >
          <div className="min-w-0 text-left flex items-center gap-2">
            <span
              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                inheritWorld
                  ? 'bg-[#E6B85C] border-[#E6B85C] text-[#141218]'
                  : 'border-[#A39BAE]/50'
              }`}
            >
              {inheritWorld && <SmallPixelIcon name="check" color="#141218" size={10} />}
            </span>
            <div className="min-w-0">
              <div className="font-ui text-[10px] font-bold text-[#E6B85C] leading-none truncate">
                Мир помнит (+5 лет)
              </div>
              <div className="font-body text-[9.5px] text-[#F6F2EA]/80 leading-tight mt-0.5 truncate">
                Столица: {worldLegacy.capitalName}
                {legacyTrophies > 0 ? ` · Трофеи: ${legacyTrophies}` : ''}
              </div>
            </div>
          </div>
          <span
            className={`font-ui text-[9px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 ${
              inheritWorld
                ? 'bg-[#3EC98A]/20 text-[#3EC98A]'
                : 'bg-[#262230] text-[#A39BAE]'
            }`}
          >
            {inheritWorld ? 'вкл' : 'выкл'}
          </span>
        </button>
      )}

      {/* Выбор сложности (после покупки в магазине «Наследие») */}
      {showDifficultyStrip && (
        <div className="grid grid-cols-3 gap-1 p-0.5 mt-1.5 rounded-full bg-[#1D1926] border border-[#F6F2EA]/10 shrink-0">
          {(
            [
              { mode: 'normal', label: 'Обычный', unlocked: true, accent: '#E6B85C' },
              { mode: 'hardcore', label: 'Хардкор', unlocked: hasHardcore, accent: '#E5536A' },
              { mode: 'chaos', label: 'Хаос', unlocked: hasChaos, accent: '#B48CE8' }
            ] as { mode: RunModifierMode; label: string; unlocked: boolean; accent: string }[]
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
                    ? 'text-[#141218] shadow-[0_2px_8px_rgba(0,0,0,0.35)] cursor-pointer'
                    : opt.unlocked
                      ? 'text-[#A39BAE] hover:text-[#F6F2EA] cursor-pointer'
                      : 'text-[#A39BAE]/40 cursor-not-allowed'
                }`}
                style={active ? { backgroundColor: opt.accent } : undefined}
              >
                {!opt.unlocked && <SmallPixelIcon name="lock" color="#A39BAE" size={9} />}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Центральная зона: карусель + описание, сбалансировано на 360×640 и 390×844 */}
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-1.5 my-1">
        {/* Карусель (Держава или Герой) */}
        <div
          className="flex items-center justify-center gap-2.5 shrink-0 touch-pan-y"
          onPointerDown={(e) => {
            dragStartRef.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStartRef.current === null) return;
            const dx = e.clientX - dragStartRef.current;
            dragStartRef.current = null;
            if (dx < -40) go(1);
            else if (dx > 40) go(-1);
          }}
        >
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={selectedMode === 'nation' ? 'Предыдущая держава' : 'Предыдущий герой'}
            className="w-8 h-8 rounded-full bg-[#24202E] border border-[#F6F2EA]/12 text-[#F6F2EA] text-lg flex items-center justify-center cursor-pointer shrink-0 hover:brightness-110"
          >
            ‹
          </button>

          <div className="flex flex-col items-center">
            {selectedMode === 'nation' ? (
              <>
                <div
                  className={`${
                    showDifficultyStrip ? 'h-[min(19.5dvh,156px)]' : 'h-[min(22dvh,164px)]'
                  } aspect-[4/4.2] rounded-[20px] overflow-hidden border bg-[#1B1822] relative shadow-[0_18px_40px_rgba(0,0,0,0.55)]`}
                  style={{ borderColor: `${nation.accentHex}99` }}
                >
                  {showCrestImage ? (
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
                      {/* Деликатная таро-рамка и угловые орнаменты поверх герба */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(20,18,24,0.16) 0%, rgba(20,18,24,0) 24%, rgba(20,18,24,0) 74%, rgba(20,18,24,0.34) 100%)'
                        }}
                      />
                      <div
                        className="absolute inset-1.5 rounded-[14px] border pointer-events-none"
                        style={{ borderColor: `${nation.accentHex}70` }}
                      />
                      <span
                        className="absolute top-2.5 left-2.5 w-1.5 h-1.5 rounded-full pointer-events-none opacity-85"
                        style={{ backgroundColor: nation.accentHex }}
                      />
                      <span
                        className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full pointer-events-none opacity-85"
                        style={{ backgroundColor: nation.accentHex }}
                      />
                      <span
                        className="absolute bottom-2.5 left-2.5 w-1.5 h-1.5 rounded-full pointer-events-none opacity-75"
                        style={{ backgroundColor: nation.secondaryHex }}
                      />
                      <span
                        className="absolute bottom-2.5 right-2.5 w-1.5 h-1.5 rounded-full pointer-events-none opacity-75"
                        style={{ backgroundColor: nation.secondaryHex }}
                      />
                    </>
                  ) : (
                    <NationCrest
                      emblem={nation.emblemIcon}
                      accentHex={nation.accentHex}
                      secondaryHex={nation.secondaryHex}
                    />
                  )}
                </div>
                <div className="flex items-center gap-0.5 mt-0.5">
                  {nations.map((n, i) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setSelectedNationId(n.id)}
                      className="py-1.5 px-0.5 flex items-center justify-center cursor-pointer"
                      aria-label={n.name}
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all ${
                          i === nationIdx ? 'w-5 bg-[#E6B85C]' : 'w-1.5 bg-[#F6F2EA]/30'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div
                  className={`${
                    showDifficultyStrip ? 'h-[min(19.5dvh,156px)]' : 'h-[min(22dvh,164px)]'
                  } aspect-[4/4.2] rounded-[20px] overflow-hidden border bg-[#1B1822] relative shadow-[0_18px_40px_rgba(0,0,0,0.55)]`}
                  style={{
                    borderColor: isUnlocked ? `${char.accentHex}99` : 'rgba(246,242,234,0.12)'
                  }}
                >
                  <PortraitView
                    src={char.portraitUrl}
                    alt={char.name}
                    silhouette={!isUnlocked}
                    accentHex={char.accentHex}
                  />
                </div>
                <div className="flex items-center gap-0.5 mt-0.5">
                  {leaders.map((l, i) => {
                    const unl = metaState.unlockedLeaderIds.includes(l.id);
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => setSelectedLeaderId(l.id)}
                        className="py-1.5 px-0.5 flex items-center justify-center cursor-pointer"
                        aria-label={CONTENT_DB.characters[l.characterId].name}
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all ${
                            i === leaderIdx
                              ? 'w-5 bg-[#E6B85C]'
                              : unl
                                ? 'w-1.5 bg-[#F6F2EA]/35'
                                : 'w-1.5 bg-[#F6F2EA]/12'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label={selectedMode === 'nation' ? 'Следующая держава' : 'Следующий герой'}
            className="w-8 h-8 rounded-full bg-[#24202E] border border-[#F6F2EA]/12 text-[#F6F2EA] text-lg flex items-center justify-center cursor-pointer shrink-0 hover:brightness-110"
          >
            ›
          </button>
        </div>

        {/* Информация */}
        {selectedMode === 'nation' ? (
          <div className="min-h-0 flex flex-col gap-1.5 overflow-y-auto no-scrollbar">
            <div className="text-center">
              <h2 className="font-serif-title text-[19px] font-bold text-[#F6F2EA] leading-tight">
                {nation.name}
              </h2>
              <p className="font-ui text-[9.5px] font-medium text-[#A39BAE] tracking-wider uppercase mt-0.5">
                {nation.regionLabel}
              </p>
            </div>

            <p className="font-body text-[10.5px] text-[#D8D0C5]/85 italic text-center px-2 leading-tight">
              «{nation.motto}»
            </p>

            {/* 4 стартовые шкалы */}
            <div className="reigns-panel p-2 grid grid-cols-4 gap-2">
              {METERS.map((m) => {
                const val = nation.startingMeters[m.key];
                return (
                  <div key={m.key} className="flex flex-col items-center">
                    <div className="flex items-center gap-1 mb-0.5">
                      <MeterIcon meter={m.key} color={m.color} size={13} />
                      <span className="font-ui text-[10.5px] font-bold text-[#F6F2EA]">{val}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#121017] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-200"
                        style={{ width: `${val}%`, backgroundColor: m.color }}
                      />
                    </div>
                    <span className="font-ui text-[8.5px] text-[#A39BAE] mt-0.5">{m.shortLabel}</span>
                  </div>
                );
              })}
            </div>

            {/* Доктрина (buff + trump) */}
            {nationBuff && (
              <div
                className="p-2 rounded-2xl bg-[#1F1B27] border"
                style={{ borderColor: `${nation.accentHex}70` }}
              >
                <div className="flex items-center gap-1.5 mb-0.5">
                  <SmallPixelIcon name="star" color={nation.accentHex} size={12} />
                  <span
                    className="font-ui text-[9.5px] font-bold tracking-wider uppercase truncate"
                    style={{ color: nation.accentHex }}
                  >
                    Доктрина: {nation.doctrineName}
                  </span>
                </div>
                <p className="font-body text-[10.5px] text-[#F6F2EA]/90 leading-snug">
                  {nationBuff.description}
                </p>
              </div>
            )}

            {nationTrump && (
              <div className="reigns-panel p-2 flex items-start gap-2">
                <div className="w-6 h-6 rounded-full bg-[#E6B85C] flex items-center justify-center shrink-0 mt-0.5">
                  <SmallPixelIcon name="bolt" color="#141218" size={13} />
                </div>
                <div className="min-w-0">
                  <div className="font-ui text-[10.5px] font-bold text-[#E6B85C] leading-snug">
                    Козырь: {nationTrump.name} · {nationTrump.cooldownTurns} мес.
                  </div>
                  <p className="font-body text-[10px] text-[#A39BAE] leading-snug">
                    {nationTrump.description}
                  </p>
                </div>
              </div>
            )}

            {/* Стартовые союзники и соперники */}
            <div className="flex items-center justify-between gap-2 px-1 text-[10px] font-ui font-medium">
              <span className="text-[#3EC98A] truncate">
                {nationAllies.length > 0 &&
                  `Союзники: ${nationAllies
                    .slice(0, 2)
                    .map(([id]) => getNationShortName(id))
                    .join(', ')}`}
              </span>
              <span className="text-[#E5536A] truncate">
                {nationRivals.length > 0 &&
                  `Соперники: ${nationRivals
                    .slice(0, 2)
                    .map(([id]) => getNationShortName(id))
                    .join(', ')}`}
              </span>
            </div>
          </div>
        ) : (
          <div className="min-h-0 flex flex-col gap-1.5 overflow-y-auto no-scrollbar">
            <div className="text-center">
              <h2 className="font-serif-title text-[19px] font-bold text-[#F6F2EA] leading-tight">
                {isUnlocked ? char.name : 'Секретный лидер'}
              </h2>
              <p className="font-ui text-[9.5px] font-medium text-[#A39BAE] tracking-wider uppercase mt-0.5">
                {isUnlocked ? leader.title : 'Выполни условие для открытия'}
              </p>
            </div>

            {/* 4 стартовые шкалы */}
            <div className="reigns-panel p-2 grid grid-cols-4 gap-2">
              {METERS.map((m) => {
                const val = leader.startingMeters[m.key];
                return (
                  <div key={m.key} className="flex flex-col items-center">
                    <div className="flex items-center gap-1 mb-0.5">
                      <MeterIcon meter={m.key} color={m.color} size={13} />
                      <span className="font-ui text-[10.5px] font-bold text-[#F6F2EA]">
                        {isUnlocked ? val : '??'}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#121017] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-200"
                        style={{ width: `${isUnlocked ? val : 0}%`, backgroundColor: m.color }}
                      />
                    </div>
                    <span className="font-ui text-[8.5px] text-[#A39BAE] mt-0.5">{m.shortLabel}</span>
                  </div>
                );
              })}
            </div>

            {isUnlocked ? (
              <>
                <p className="font-body text-[10.5px] text-[#D8D0C5]/80 italic text-center px-2 leading-tight">
                  «{leader.playstyle}»
                </p>

                {buff && (
                  <div
                    className="p-2 rounded-2xl bg-[#1F1B27] border"
                    style={{ borderColor: `${buff.accentHex}70` }}
                  >
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <SmallPixelIcon name="star" color={buff.accentHex} size={12} />
                      <span
                        className="font-ui text-[9.5px] font-bold tracking-wider uppercase truncate"
                        style={{ color: buff.accentHex }}
                      >
                        Бафф: {buff.name}
                      </span>
                    </div>
                    <p className="font-body text-[10.5px] text-[#F6F2EA]/90 leading-snug">
                      {buff.description}
                    </p>
                  </div>
                )}

                {trump && (
                  <div className="reigns-panel p-2 flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#E6B85C] flex items-center justify-center shrink-0 mt-0.5">
                      <SmallPixelIcon name="bolt" color="#141218" size={13} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-ui text-[10.5px] font-bold text-[#E6B85C] leading-snug">
                        Козырь: {trump.name} · {trump.cooldownTurns} мес.
                      </div>
                      <p className="font-body text-[10px] text-[#A39BAE] leading-snug">
                        {trump.description}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 px-1 text-[10px] font-ui font-medium">
                  <span className="text-[#3EC98A] truncate">
                    {allies.length > 0 &&
                      `Союзник: ${CONTENT_DB.characters[allies[0][0]]?.shortName ?? ''} (+1)`}
                  </span>
                  <span className="text-[#E5536A] truncate">
                    {rivals.length > 0 &&
                      `Соперник: ${CONTENT_DB.characters[rivals[0][0]]?.shortName ?? ''} (-1)`}
                  </span>
                </div>
              </>
            ) : (
              <div className="reigns-panel p-4 flex flex-col items-center justify-center text-center">
                <SmallPixelIcon name="lock" color="#E6B85C" size={24} />
                <div className="font-serif-title text-base font-bold text-[#E6B85C] mt-2">
                  Как открыть героя
                </div>
                <p className="font-body text-[12px] text-[#F6F2EA]/85 mt-1 leading-snug">
                  {leader.unlockHint}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Старт */}
      {selectedMode === 'nation' ? (
        <button
          type="button"
          onClick={() => beginNewRun(nation.id)}
          className="reigns-btn w-full py-3 mt-1.5 shrink-0 font-ui text-sm font-bold tracking-wider uppercase cursor-pointer gold-shimmer text-[#141218]"
        >
          Возглавить державу
        </button>
      ) : (
        <button
          type="button"
          disabled={!isUnlocked}
          onClick={() => beginNewRun(leader.id)}
          className={`reigns-btn w-full py-3 mt-1.5 shrink-0 font-ui text-sm font-bold tracking-wider uppercase cursor-pointer ${
            isUnlocked
              ? 'gold-shimmer text-[#141218]'
              : 'bg-[#211D2A] text-[#A39BAE] border border-[#F6F2EA]/10'
          }`}
        >
          {isUnlocked ? 'Возглавить страну' : 'Герой заблокирован'}
        </button>
      )}
    </div>
  );
}
