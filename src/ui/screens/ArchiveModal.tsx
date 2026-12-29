import { useState } from 'react';
import { CONTENT_DB } from '../../content/decks';
import { META_SHOP_ITEMS } from '../../content/megaprojects';
import { METERS } from '../../content/metrics';
import type { Card, DeckBackStyle, RunModifierMode } from '../../engine/types';
import { MeterIcon, SmallPixelIcon } from '../../pixel-art/icons';
import { PortraitView } from '../../pixel-art/PortraitView';
import {
  AVAILABLE_CUTSCENES,
  CUTSCENE_GROUPS,
  ENDING_CUTSCENES,
  type CutsceneKey,
  useGameStore
} from '../../store/useGameStore';

type Tab = 'heroes' | 'endings' | 'cutscenes' | 'legacy' | 'history';

type MetaShopStoreSlice = {
  buyMetaUnlock?: (itemId: string) => boolean;
  toggleMetaRelic?: (itemId: string) => void;
  setDeckBack?: (style: DeckBackStyle) => void;
  setRunModifier?: (mode: RunModifierMode) => void;
};

const PARCHMENT_STYLE = {
  background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
  borderColor: 'rgba(181, 139, 66, 0.72)'
} as const;

const WALNUT_BAR_STYLE = {
  background: 'linear-gradient(180deg, #3A271B 0%, #24170F 100%)',
  borderColor: 'rgba(181, 139, 66, 0.65)'
} as const;

const BAIZE_SHELL_STYLE = {
  background:
    'radial-gradient(circle at 50% 18%, #1C5B42 0%, #103A29 58%, #092419 100%)'
} as const;

/** Переводит яркие акценты для тёмной темы в контрастные архивные чернила на пергаменте. */
function toArchivalInk(hex: string): string {
  const map: Record<string, string> = {
    '#E6B85C': '#8E631D',
    '#3EC98A': '#186E48',
    '#4BBFE0': '#1D5F8F',
    '#E5536A': '#9E2A2B',
    '#B48CE8': '#643B94',
    '#E88D5C': '#9B4A1B',
    '#1E6FA8': '#1D5F8F',
    '#9E2A2B': '#9E2A2B'
  };
  return map[hex.toUpperCase()] ?? '#5E4B39';
}

const ENDING_ID_BY_CUTSCENE: Partial<Record<CutsceneKey, string>> = Object.entries(
  ENDING_CUTSCENES
).reduce(
  (acc, [endingId, csKey]) => {
    if (csKey) acc[csKey] = endingId;
    return acc;
  },
  {} as Partial<Record<CutsceneKey, string>>
);

const CHAPTER_ID_BY_CUTSCENE: Partial<Record<CutsceneKey, string>> = {
  ch3_deepfake_era: 'ch3_algorithms',
  ch4_energy_divide: 'ch4_cold_divide',
  ch5_summit_2035: 'ch5_summit_2035'
};

const CARD_ID_BY_CUTSCENE: Partial<Record<CutsceneKey, string>> = {
  xcity_rebellion: 'card_xcity_rebellion',
  runet_block: 'card_vpn_chaos',
  event_coat_redesign: 'card_redesign_outrage'
};

const NATION_CARD_PREFIXES: Record<string, string> = {
  nation_mediana: 'card_nat_mediana_',
  nation_steppe: 'card_nat_steppe_',
  nation_portonord: 'card_nat_portonord_',
  nation_mountain: 'card_nat_mountain_',
  nation_east_dragon: 'card_nat_dragon_',
  nation_west_bloc: 'card_nat_west_'
};

function getCardNationId(card: Card): string | null {
  for (const [nationId, prefix] of Object.entries(NATION_CARD_PREFIXES)) {
    if (card.id.startsWith(prefix)) return nationId;
  }
  const nationCond = card.conditions?.find((c) => c.type === 'nation');
  if (nationCond && nationCond.type === 'nation') {
    return nationCond.nationId;
  }
  return null;
}

export function ArchiveModal() {
  const store = useGameStore();
  const {
    archiveOpen,
    setArchiveOpen,
    metaState,
    history,
    settings,
    toggleMute,
    toggleMusic,
    toggleAutoCutscenes,
    toggleYearNewspaper,
    resetAllProgress,
    playCutscene,
    setScreen
  } = store;
  const { buyMetaUnlock, toggleMetaRelic, setDeckBack } =
    store as typeof store & MetaShopStoreSlice;

  const [tab, setTab] = useState<Tab>('heroes');
  const [showSpoilers, setShowSpoilers] = useState(false);
  const [failedEndingArtIds, setFailedEndingArtIds] = useState<Record<string, boolean>>({});

  if (!archiveOpen) return null;

  const allEndings = Object.values(CONTENT_DB.endings);
  const totalCutscenes = Object.keys(AVAILABLE_CUTSCENES).length;
  const unlockedMetaItems = metaState.unlockedMetaItems ?? [];
  const equippedRelicIds = metaState.equippedRelicIds ?? [];
  const selectedDeckBack: DeckBackStyle = metaState.selectedDeckBack ?? 'classic';
  const seenSet = new Set(metaState.seenCardIds);

  const encyclopediaGroups = (() => {
    const byNation: Record<string, { seen: number; total: number }> = {};
    for (const nation of CONTENT_DB.nations) {
      byNation[nation.id] = { seen: 0, total: 0 };
    }
    let coreSeen = 0;
    let coreTotal = 0;

    for (const card of CONTENT_DB.cards) {
      const nid = getCardNationId(card);
      const isSeen = seenSet.has(card.id);
      if (nid && byNation[nid]) {
        byNation[nid].total += 1;
        if (isSeen) byNation[nid].seen += 1;
      } else {
        coreTotal += 1;
        if (isSeen) coreSeen += 1;
      }
    }

    return {
      core: { seen: coreSeen, total: coreTotal },
      nations: CONTENT_DB.nations.map((nation) => ({
        id: nation.id,
        label: nation.shortName,
        accentHex: nation.accentHex,
        seen: byNation[nation.id]?.seen ?? 0,
        total: byNation[nation.id]?.total ?? 0
      }))
    };
  })();

  const getCutsceneAccess = (key: CutsceneKey): { unlocked: boolean; hint: string } => {
    if (key === 'intro') return { unlocked: true, hint: '' };

    const endingId = ENDING_ID_BY_CUTSCENE[key];
    if (endingId) {
      return {
        unlocked: metaState.discoveredEndingIds.includes(endingId),
        hint: 'Открой соответствующую концовку'
      };
    }

    const chapterId = CHAPTER_ID_BY_CUTSCENE[key];
    if (chapterId) {
      const chapter = CONTENT_DB.chapters.find((c) => c.id === chapterId);
      return {
        unlocked: metaState.reachedChapterIds.includes(chapterId),
        hint: chapter ? `Дойди до главы «${chapter.name}»` : 'Дойди до этой главы'
      };
    }

    const cardId = CARD_ID_BY_CUTSCENE[key];
    if (cardId && metaState.seenCardIds.includes(cardId)) {
      return { unlocked: true, hint: '' };
    }

    return {
      unlocked: metaState.totalRuns > 0,
      hint: 'Откроется после первого срока'
    };
  };

  return (
    <div
      className="modal-enter baize-felt absolute inset-0 z-50 flex flex-col overflow-hidden border-[3px] border-[#3A271B]"
      style={BAIZE_SHELL_STYLE}
      role="dialog"
      aria-modal="true"
      aria-label="Архив истории"
    >
      {/* Ореховая верхняя панель библиотеки */}
      <header
        className="flex items-center justify-between gap-2 px-3.5 py-3 border-b-2 shrink-0 shadow-[0_6px_18px_rgba(0,0,0,0.42)]"
        style={WALNUT_BAR_STYLE}
      >
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="font-serif-title text-[19px] sm:text-xl font-bold text-[#FBF4E5] truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
            Архив истории
          </h2>
          <span
            className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-ui text-[10px] font-bold text-[#241911] tabular-nums whitespace-nowrap shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
            style={{
              background: 'linear-gradient(180deg, #F6DC93 0%, #D4A143 100%)',
              borderColor: '#8E631D'
            }}
          >
            <span aria-hidden="true">★</span>
            <span>{metaState.legacyPoints} очк.</span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setArchiveOpen(false)}
          className="px-3 py-1.5 rounded-full border font-ui text-[11px] font-bold text-[#241911] cursor-pointer shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.32)] hover:brightness-105 active:scale-95 transition-transform"
          style={PARCHMENT_STYLE}
        >
          Закрыть
        </button>
      </header>

      {/* 5 вкладок-ярлыков (латунь/орех активная, пергамент неактивная) */}
      <nav
        className="grid grid-cols-5 gap-1 px-3 pt-2.5 pb-1 shrink-0"
        aria-label="Разделы архива"
      >
        {(
          [
            ['heroes', 'Герои'],
            ['endings', 'Финалы'],
            ['cutscenes', 'Видео'],
            ['legacy', 'Наследие'],
            ['history', 'Хроника']
          ] as [Tab, string][]
        ).map(([id, label]) => {
          const isActive = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-pressed={isActive}
              className={`min-w-0 py-2 px-0.5 rounded-full font-ui text-[9px] sm:text-[10px] font-bold tracking-tight border cursor-pointer transition-all whitespace-nowrap truncate shadow-[0_2px_6px_rgba(0,0,0,0.28)] ${
                isActive ? 'text-[#241911] -translate-y-[1px]' : 'text-[#5E4B39] hover:text-[#241911]'
              }`}
              style={
                isActive
                  ? {
                      background: 'linear-gradient(180deg, #F5DA8D 0%, #D19F42 100%)',
                      borderColor: '#FFF1C2',
                      boxShadow:
                        'inset 0 1px 0 rgba(255,255,255,0.55), 0 3px 10px rgba(0,0,0,0.38)'
                    }
                  : {
                      background: 'linear-gradient(180deg, #FBF4E5 0%, #E7D8BA 100%)',
                      borderColor: 'rgba(181, 139, 66, 0.55)'
                    }
              }
            >
              {label}
            </button>
          );
        })}
      </nav>

      {/* Прокручиваемая полка карточек архива */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-3 py-2.5 space-y-2.5">
        {tab === 'heroes' && (
          <>
            <div className="flex items-center justify-between px-1 pb-0.5">
              <span className="font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#EFE2C6]/85">
                Открыто героев
              </span>
              <span className="font-ui text-[10.5px] font-bold text-[#F5DA8D] tabular-nums">
                {metaState.unlockedLeaderIds.length} / {CONTENT_DB.leaders.length}
              </span>
            </div>
            {CONTENT_DB.leaders.map((leader) => {
              const c = CONTENT_DB.characters[leader.characterId];
              const unl = metaState.unlockedLeaderIds.includes(leader.id);
              const buff = CONTENT_DB.modifiers[leader.selectionBuffModifierId];
              return (
                <div
                  key={leader.id}
                  className="parchment-panel rounded-2xl border p-2.5 flex items-center gap-3 shadow-[0_6px_16px_rgba(0,0,0,0.32)]"
                  style={PARCHMENT_STYLE}
                >
                  <div className="w-12 h-14 rounded-lg p-[2px] shrink-0 border border-[#8E631D] bg-[#FBF4E5] shadow-[0_2px_6px_rgba(36,25,17,0.2)]">
                    <div className="w-full h-full rounded-[5px] overflow-hidden border border-[#B58B42]/70">
                      <PortraitView
                        src={c.portraitUrl}
                        alt={c.name}
                        silhouette={!unl}
                        isAnimated={false}
                      />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-serif-title text-[15px] font-bold text-[#241911] truncate">
                        {unl ? c.name : 'Секретный лидер'}
                      </div>
                      {!unl && (
                        <span className="shrink-0 w-5 h-5 rounded-full bg-[#E7D8BA] border border-[#B58B42]/60 flex items-center justify-center">
                          <SmallPixelIcon name="lock" color="#5E4B39" size={10} />
                        </span>
                      )}
                    </div>
                    <div className="font-body text-[11px] text-[#5E4B39] leading-snug mt-0.5 break-words">
                      {unl ? `${buff?.name}: ${buff?.description}` : leader.unlockHint}
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {tab === 'endings' && (
          <>
            <div className="flex items-center justify-between px-1 pb-0.5">
              <span className="font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#EFE2C6]/85">
                Открыто финалов
              </span>
              <span className="font-ui text-[10.5px] font-bold text-[#F5DA8D] tabular-nums">
                {metaState.discoveredEndingIds.length} / {allEndings.length}
              </span>
            </div>
            {allEndings.map((end) => {
              const found = metaState.discoveredEndingIds.includes(end.id);
              const csKey = ENDING_CUTSCENES[end.id];
              const cs = csKey ? AVAILABLE_CUTSCENES[csKey] : null;
              const showArt = Boolean(found && end.artUrl && !failedEndingArtIds[end.id]);
              const inkColor = toArchivalInk(end.accentHex);

              return (
                <div
                  key={end.id}
                  className="parchment-panel rounded-2xl border p-3 flex items-start gap-2.5 shadow-[0_6px_16px_rgba(0,0,0,0.32)]"
                  style={PARCHMENT_STYLE}
                >
                  {found &&
                    (showArt ? (
                      <div
                        className="w-12 h-15 rounded-lg p-[2px] border shrink-0 bg-[#FBF4E5] shadow-[0_2px_8px_rgba(36,25,17,0.22)]"
                        style={{ borderColor: '#B58B42' }}
                      >
                        <img
                          src={end.artUrl}
                          alt={end.title}
                          onError={() =>
                            setFailedEndingArtIds((prev) =>
                              prev[end.id] ? prev : { ...prev, [end.id]: true }
                            )
                          }
                          className="w-full h-full rounded-[5px] object-cover bg-[#E7D8BA]"
                        />
                      </div>
                    ) : (
                      <div
                        className="w-12 h-15 rounded-lg border shrink-0 flex flex-col items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
                        style={{
                          borderColor: `${inkColor}88`,
                          background: `radial-gradient(circle at 50% 35%, ${inkColor}24 0%, #E7D8BA 100%)`
                        }}
                      >
                        {end.isVictory ? (
                          <SmallPixelIcon name="star" color={inkColor} size={17} />
                        ) : (
                          <MeterIcon meter="public" color={inkColor} size={17} />
                        )}
                        <span
                          className="mt-1 font-ui text-[7.5px] font-bold uppercase tracking-wider"
                          style={{ color: inkColor }}
                        >
                          Таро
                        </span>
                      </div>
                    ))}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-serif-title text-[15px] font-bold text-[#241911] leading-snug break-words">
                        {found ? end.title : 'Неоткрытая концовка'}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {found && cs && (
                          <button
                            type="button"
                            onClick={() => playCutscene(cs)}
                            aria-label={`Смотреть видео: ${end.title}`}
                            className="px-2 py-0.5 rounded-full border font-ui text-[9px] font-bold text-[#241911] cursor-pointer hover:brightness-105"
                            style={{
                              background: 'linear-gradient(180deg, #F5DA8D 0%, #D4A143 100%)',
                              borderColor: '#8E631D'
                            }}
                          >
                            ▶
                          </button>
                        )}
                        <span
                          className="px-2 py-0.5 rounded-full font-ui text-[8.5px] font-bold uppercase border whitespace-nowrap"
                          style={
                            found
                              ? {
                                  backgroundColor: end.isVictory ? '#186E48' : '#9E2A2B',
                                  color: '#FBF4E5',
                                  borderColor: end.isVictory ? '#114E33' : '#6E1B1C',
                                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)'
                                }
                              : {
                                  backgroundColor: '#E5D6B8',
                                  color: '#5E4B39',
                                  borderColor: 'rgba(181,139,66,0.5)'
                                }
                          }
                        >
                          {found ? end.stamp : '???'}
                        </span>
                      </div>
                    </div>
                    <p className="font-body text-[11.5px] text-[#5E4B39] mt-1 leading-snug break-words">
                      {found
                        ? end.epitaph
                        : end.isSecret
                          ? 'Секретная концовка — ищи цепочки последствий!'
                          : `Крайность шкалы «${METERS.find((m) => m.key === end.meter)?.label ?? 'показателя'}» (${end.edge === 'low' ? '0%' : '100%'}).`}
                    </p>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {tab === 'cutscenes' && (
          <>
            <div className="flex items-center justify-between px-1 pb-0.5">
              <span className="font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#EFE2C6]/85">
                Киноархив
              </span>
              <span className="font-ui text-[10.5px] font-bold text-[#F5DA8D] tabular-nums">
                {totalCutscenes} роликов
              </span>
            </div>
            {CUTSCENE_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1.5 pt-1">
                <div className="font-ui text-[10px] font-bold tracking-[0.16em] uppercase text-[#F5DA8D] px-1">
                  {group.title}
                </div>
                {group.keys.map((key) => {
                  const cs = AVAILABLE_CUTSCENES[key];
                  const { unlocked, hint } = getCutsceneAccess(key);
                  const canWatch = unlocked || showSpoilers;

                  return canWatch ? (
                    <button
                      key={cs.id}
                      type="button"
                      onClick={() => playCutscene(cs)}
                      className="parchment-panel w-full rounded-2xl border p-2.5 flex items-center justify-between gap-2.5 text-left cursor-pointer hover:brightness-[1.03] active:scale-[0.99] transition-all shadow-[0_5px_14px_rgba(0,0,0,0.3)]"
                      style={PARCHMENT_STYLE}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-serif-title text-[15px] font-bold text-[#241911] truncate">
                            {cs.title}
                          </span>
                          {!unlocked && showSpoilers && (
                            <span className="shrink-0 px-1.5 py-0.5 rounded-full bg-[#9E2A2B]/14 border border-[#9E2A2B]/45 font-ui text-[8px] font-bold uppercase text-[#9E2A2B]">
                              Спойлер
                            </span>
                          )}
                        </div>
                        <div className="font-ui text-[10px] text-[#5E4B39] truncate">
                          {cs.subtitle}
                        </div>
                      </div>
                      <span
                        className="shrink-0 px-2.5 py-1 rounded-full border font-ui text-[10px] font-bold text-[#241911] whitespace-nowrap"
                        style={{
                          background: 'linear-gradient(180deg, #F5DA8D 0%, #D4A143 100%)',
                          borderColor: '#8E631D'
                        }}
                      >
                        Смотреть ▶
                      </span>
                    </button>
                  ) : (
                    <div
                      key={cs.id}
                      className="parchment-panel w-full rounded-2xl border p-2.5 flex items-center justify-between gap-2.5 opacity-80 shadow-[0_4px_12px_rgba(0,0,0,0.24)]"
                      style={{
                        background: 'linear-gradient(180deg, #EAE0C9 0%, #DFD1B4 100%)',
                        borderColor: 'rgba(181, 139, 66, 0.45)'
                      }}
                    >
                      <div className="min-w-0 flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full bg-[#FBF4E5] border border-[#B58B42]/55 flex items-center justify-center shrink-0">
                          <SmallPixelIcon name="lock" color="#5E4B39" size={12} />
                        </span>
                        <div className="min-w-0">
                          <div className="font-serif-title text-[14.5px] font-bold text-[#5E4B39] truncate">
                            {cs.subtitle}
                          </div>
                          <div className="font-ui text-[10px] text-[#5E4B39]/85 truncate">
                            {hint}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#D7C6A3] border border-[#B58B42]/55 font-ui text-[9.5px] font-bold text-[#5E4B39] whitespace-nowrap">
                        Закрыто
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}

            <button
              type="button"
              onClick={() => setShowSpoilers((prev) => !prev)}
              className="w-full py-2.5 mt-2 rounded-xl border font-ui text-[10.5px] font-bold text-[#241911] hover:brightness-105 transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
              style={PARCHMENT_STYLE}
            >
              {showSpoilers ? 'Скрыть закрытые ролики' : 'Показать спойлеры'}
            </button>
          </>
        )}

        {tab === 'legacy' && (
          <div className="space-y-2.5">
            {/* Казна наследия */}
            <div
              className="parchment-panel rounded-2xl border-2 p-3.5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.34)] relative overflow-hidden"
              style={{
                background: 'linear-gradient(180deg, #FDF6E8 0%, #EADAB9 100%)',
                borderColor: '#B58B42'
              }}
            >
              <span
                aria-hidden="true"
                className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]"
              />
              <span
                aria-hidden="true"
                className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]"
              />

              <div className="font-ui text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#5E4B39]">
                Казна наследия
              </div>
              <div className="font-serif-title text-[22px] font-bold text-[#8E631D] mt-0.5 tabular-nums">
                ★ {metaState.legacyPoints} очков наследия
              </div>
              <div className="font-body text-[11px] text-[#5E4B39] mt-0.5 leading-snug">
                Зарабатываются за сроки, задачи, дипфейки и новые концовки.
              </div>
            </div>

            {/* Все 6 позиций магазина наследия (включая 2 переключаемые реликвии) */}
            {META_SHOP_ITEMS.map((item) => {
              const isUnlocked = unlockedMetaItems.includes(item.id);
              const canAfford = metaState.legacyPoints >= item.cost;
              const isDifficulty = item.kind === 'difficulty';
              const isRelic = item.kind === 'relic';
              const isRelicEquipped = isRelic && equippedRelicIds.includes(item.id);
              const isGoldBack = item.id === 'meta_gold_back';
              const isEncyclopedia = item.id === 'meta_encyclopedia';
              const inkColor = toArchivalInk(item.accentHex);

              const kindLabel =
                item.kind === 'cosmetic'
                  ? 'Оформление'
                  : item.kind === 'archive'
                    ? 'Архив'
                    : item.kind === 'relic'
                      ? 'Реликвия'
                      : 'Сложность';

              return (
                <div
                  key={item.id}
                  className="parchment-panel rounded-2xl border p-3 space-y-2.5 shadow-[0_6px_16px_rgba(0,0,0,0.3)]"
                  style={{
                    background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
                    borderColor: isRelicEquipped
                      ? item.id === 'meta_royal_seal'
                        ? '#9E2A2B'
                        : '#186E48'
                      : isUnlocked
                        ? inkColor
                        : 'rgba(181, 139, 66, 0.72)'
                  }}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-serif-title text-[15px] font-bold text-[#241911] leading-snug">
                          {item.name}
                        </span>
                        <span
                          className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase tracking-wider shrink-0 border"
                          style={{
                            backgroundColor: `${inkColor}16`,
                            color: inkColor,
                            borderColor: `${inkColor}48`
                          }}
                        >
                          {kindLabel}
                        </span>
                      </div>
                      <p className="font-body text-[11px] text-[#5E4B39] mt-0.5 leading-snug break-words">
                        {item.description}
                      </p>
                    </div>
                    {isUnlocked && (
                      <span
                        className="w-6 h-6 rounded-full border flex items-center justify-center shrink-0 shadow-[0_1px_4px_rgba(0,0,0,0.18)]"
                        style={{
                          backgroundColor: isRelic && isRelicEquipped && item.id === 'meta_royal_seal'
                            ? '#9E2A2B'
                            : '#186E48',
                          borderColor: isRelic && isRelicEquipped && item.id === 'meta_royal_seal'
                            ? '#6E1B1C'
                            : '#114E33'
                        }}
                      >
                        <SmallPixelIcon name="check" color="#FBF4E5" size={12} />
                      </span>
                    )}
                  </div>

                  {!isUnlocked ? (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => buyMetaUnlock?.(item.id)}
                      className={`reigns-btn w-full py-2 font-ui text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-all border ${
                        canAfford
                          ? 'gold-shimmer text-[#241911] border-[#8E631D]'
                          : 'bg-[#E2D2B2] text-[#4A3A2B] border-[#9C7836]/55 cursor-not-allowed shadow-none'
                      }`}
                    >
                      Купить · {item.cost} ★
                    </button>
                  ) : (
                    <>
                      {isRelic && (
                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <span className="font-ui text-[10px] font-semibold text-[#5E4B39]">
                            {isRelicEquipped
                              ? 'Действует в следующем сроке'
                              : 'В коллекции (не активна)'}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleMetaRelic?.(item.id)}
                            aria-pressed={isRelicEquipped}
                            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-ui text-[10px] font-bold border cursor-pointer transition-all active:scale-95 shadow-[0_2px_6px_rgba(36,25,17,0.2)]"
                            style={
                              isRelicEquipped
                                ? {
                                    backgroundColor:
                                      item.id === 'meta_royal_seal' ? '#9E2A2B' : '#186E48',
                                    color: '#FBF4E5',
                                    borderColor:
                                      item.id === 'meta_royal_seal' ? '#6E1B1C' : '#114E33'
                                  }
                                : {
                                    background: 'linear-gradient(180deg, #FBF4E5 0%, #E7D8BA 100%)',
                                    color: '#241911',
                                    borderColor: '#B58B42'
                                  }
                            }
                          >
                            {isRelicEquipped ? 'Активна ✓' : 'Включить'}
                          </button>
                        </div>
                      )}

                      {isGoldBack && (
                        <button
                          type="button"
                          onClick={() =>
                            setDeckBack?.(selectedDeckBack === 'gold' ? 'classic' : 'gold')
                          }
                          className="reigns-btn w-full py-2 border border-[#B58B42] font-ui text-[10.5px] font-semibold cursor-pointer hover:brightness-105 transition-all text-[#5E4B39]"
                          style={{
                            background: 'linear-gradient(180deg, #F8EED8 0%, #E7D5AE 100%)'
                          }}
                        >
                          Рубашка:{' '}
                          <span
                            className={
                              selectedDeckBack === 'classic'
                                ? 'text-[#241911] font-bold underline decoration-[#8E631D]'
                                : 'text-[#5E4B39]'
                            }
                          >
                            Классика
                          </span>
                          {' / '}
                          <span
                            className={
                              selectedDeckBack === 'gold'
                                ? 'text-[#8E631D] font-bold underline decoration-[#8E631D]'
                                : 'text-[#5E4B39]'
                            }
                          >
                            Золотая
                          </span>
                        </button>
                      )}

                      {isDifficulty && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#186E48]/14 border border-[#186E48]/45 font-ui text-[10px] font-bold text-[#186E48]">
                          <SmallPixelIcon name="star" color="#186E48" size={11} />
                          <span>Открыто · выбор на старте</span>
                        </div>
                      )}

                      {isEncyclopedia && (
                        <div className="rounded-xl bg-[#E6D5B4]/65 border border-[#B58B42]/55 p-2.5 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-ui text-[10px] font-bold uppercase tracking-wider text-[#1D5F8F]">
                              Энциклопедия карт
                            </span>
                            <span className="font-ui text-[11px] font-bold text-[#241911] tabular-nums">
                              {metaState.seenCardIds.length} / {CONTENT_DB.cards.length}
                            </span>
                          </div>

                          {/* Общий прогресс */}
                          <div className="w-full h-2 rounded-full bg-[#D3C19C] overflow-hidden border border-[#B58B42]/35">
                            <div
                              className="h-full rounded-full bg-[#1D5F8F] transition-all duration-300"
                              style={{
                                width: `${
                                  CONTENT_DB.cards.length > 0
                                    ? Math.min(
                                        100,
                                        Math.round(
                                          (metaState.seenCardIds.length / CONTENT_DB.cards.length) *
                                            100
                                        )
                                      )
                                    : 0
                                }%`
                              }}
                            />
                          </div>

                          {/* Разбивка по 6 державам и базовой колоде */}
                          <div className="space-y-1.5 pt-0.5">
                            {encyclopediaGroups.nations.map((g) => {
                              const pct = g.total > 0 ? Math.round((g.seen / g.total) * 100) : 0;
                              const barColor = toArchivalInk(g.accentHex);
                              return (
                                <div key={g.id} className="space-y-0.5">
                                  <div className="flex items-center justify-between gap-2 font-ui text-[10px]">
                                    <span className="text-[#241911] font-medium truncate">
                                      {g.label}
                                    </span>
                                    <span className="text-[#5E4B39] font-semibold tabular-nums shrink-0">
                                      {g.seen} / {g.total}
                                    </span>
                                  </div>
                                  <div className="w-full h-1.5 rounded-full bg-[#D3C19C] overflow-hidden">
                                    <div
                                      className="h-full rounded-full transition-all duration-300"
                                      style={{
                                        width: `${pct}%`,
                                        backgroundColor: barColor
                                      }}
                                    />
                                  </div>
                                </div>
                              );
                            })}

                            {/* Основные колоды */}
                            <div className="space-y-0.5 pt-1 border-t border-[#B58B42]/35">
                              <div className="flex items-center justify-between gap-2 font-ui text-[10px]">
                                <span className="text-[#241911] font-bold truncate">
                                  Основные колоды
                                </span>
                                <span className="text-[#5E4B39] font-semibold tabular-nums shrink-0">
                                  {encyclopediaGroups.core.seen} / {encyclopediaGroups.core.total}
                                </span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-[#D3C19C] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#186E48] transition-all duration-300"
                                  style={{
                                    width: `${
                                      encyclopediaGroups.core.total > 0
                                        ? Math.round(
                                            (encyclopediaGroups.core.seen /
                                              encyclopediaGroups.core.total) *
                                              100
                                          )
                                        : 0
                                    }%`
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab === 'history' &&
          (history.length === 0 ? (
            <div
              className="parchment-panel rounded-2xl border p-5 text-center font-body text-xs text-[#5E4B39] shadow-[0_6px_16px_rgba(0,0,0,0.28)]"
              style={PARCHMENT_STYLE}
            >
              Пока нет завершённых правлений.
            </div>
          ) : (
            history.map((h) => {
              const ch = CONTENT_DB.characters[h.leaderId];
              const end = CONTENT_DB.endings[h.endingId];
              return (
                <div
                  key={h.id}
                  className="parchment-panel rounded-2xl border p-3 flex items-center justify-between gap-2 shadow-[0_5px_14px_rgba(0,0,0,0.28)]"
                  style={PARCHMENT_STYLE}
                >
                  <div className="min-w-0">
                    <div className="font-serif-title text-[15px] font-bold text-[#241911] truncate">
                      {ch?.shortName ?? 'Лидер'} — «{h.titleLabel}»
                    </div>
                    <div className="font-ui text-[10px] text-[#5E4B39] truncate">
                      {end?.title ?? h.endingId} · {h.dateIso}
                    </div>
                  </div>
                  <div className="font-ui text-xs font-bold text-[#8E631D] tabular-nums shrink-0">
                    {h.turns} мес.
                  </div>
                </div>
              );
            })
          ))}
      </div>

      {/* Нижняя ореховая панель настроек */}
      <footer
        className="px-3 py-2.5 border-t-2 shrink-0 space-y-2 shadow-[0_-6px_18px_rgba(0,0,0,0.42)]"
        style={WALNUT_BAR_STYLE}
      >
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={toggleMute}
            className="reigns-btn py-2 px-1 bg-[#483224] border border-[#B58B42]/45 text-[#FBF4E5] font-ui text-[9.5px] font-semibold cursor-pointer"
          >
            Звук: <span className={settings.muted ? 'text-[#E5989B]' : 'text-[#8EE5B7]'}>{settings.muted ? 'выкл' : 'вкл'}</span>
          </button>
          <button
            type="button"
            onClick={toggleMusic}
            className="reigns-btn py-2 px-1 bg-[#483224] border border-[#B58B42]/45 text-[#FBF4E5] font-ui text-[9.5px] font-semibold cursor-pointer"
          >
            Музыка: <span className={settings.musicEnabled ? 'text-[#9AD6F5]' : 'text-[#C8B9A6]'}>{settings.musicEnabled ? 'вкл' : 'выкл'}</span>
          </button>
          <button
            type="button"
            onClick={toggleAutoCutscenes}
            className="reigns-btn py-2 px-1 bg-[#483224] border border-[#B58B42]/45 text-[#FBF4E5] font-ui text-[9.5px] font-semibold cursor-pointer"
          >
            Авто-видео: <span className={settings.autoCutscenes ? 'text-[#F5DA8D]' : 'text-[#C8B9A6]'}>{settings.autoCutscenes ? 'вкл' : 'выкл'}</span>
          </button>
          <button
            type="button"
            onClick={toggleYearNewspaper}
            className="reigns-btn py-2 px-1 bg-[#483224] border border-[#B58B42]/45 text-[#FBF4E5] font-ui text-[9.5px] font-semibold cursor-pointer"
          >
            Газета: <span className={settings.yearNewspaperEnabled ? 'text-[#8EE5B7]' : 'text-[#C8B9A6]'}>{settings.yearNewspaperEnabled ? 'вкл' : 'выкл'}</span>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => {
              setArchiveOpen(false);
              setScreen('leader_select');
            }}
            className="reigns-btn py-2 px-1.5 leading-tight border border-[#B58B42] text-[#241911] font-ui text-[10px] font-bold cursor-pointer"
            style={{
              background: 'linear-gradient(180deg, #F5DA8D 0%, #D4A143 100%)'
            }}
          >
            Сменить державу / героя
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Сбросить весь архив, концовки и открытых героев?')) {
                resetAllProgress();
              }
            }}
            className="reigns-btn py-2 px-1.5 border border-[#C95C5D]/70 bg-[#7A2022] text-[#FBF4E5] font-ui text-[10px] font-bold cursor-pointer"
          >
            Сброс прогресса
          </button>
        </div>
      </footer>
    </div>
  );
}
