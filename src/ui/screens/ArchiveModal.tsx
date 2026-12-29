import { useState } from 'react';
import { CONTENT_DB } from '../../content/decks';
import { META_SHOP_ITEMS } from '../../content/megaprojects';
import { METERS } from '../../content/metrics';
import type { Card, DeckBackStyle, RunModifierMode } from '../../engine/types';
import { SmallPixelIcon } from '../../pixel-art/icons';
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
  setDeckBack?: (style: DeckBackStyle) => void;
  setRunModifier?: (mode: RunModifierMode) => void;
};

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
  const { buyMetaUnlock, setDeckBack } = store as typeof store & MetaShopStoreSlice;

  const [tab, setTab] = useState<Tab>('heroes');
  const [showSpoilers, setShowSpoilers] = useState(false);
  const [failedEndingArtIds, setFailedEndingArtIds] = useState<Record<string, boolean>>({});

  if (!archiveOpen) return null;

  const allEndings = Object.values(CONTENT_DB.endings);
  const totalCutscenes = Object.keys(AVAILABLE_CUTSCENES).length;
  const unlockedMetaItems = metaState.unlockedMetaItems ?? [];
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
    <div className="modal-enter absolute inset-0 z-50 bg-[#141218]/98 backdrop-blur-md flex flex-col p-4 overflow-hidden">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F6F2EA]/10 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="font-serif-title text-xl font-bold text-[#F6F2EA] truncate">
            Архив истории
          </h2>
          <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#E6B85C]/15 border border-[#E6B85C]/45 font-ui text-[10px] font-bold text-[#E6B85C] tabular-nums whitespace-nowrap">
            ★ {metaState.legacyPoints} очк.
          </span>
        </div>
        <button
          type="button"
          onClick={() => setArchiveOpen(false)}
          className="px-3 py-1 rounded-full bg-[#262230] border border-[#F6F2EA]/12 font-ui text-xs font-semibold text-[#F6F2EA] cursor-pointer shrink-0"
        >
          Закрыть
        </button>
      </div>

      <div className="grid grid-cols-5 gap-1 mt-3 shrink-0">
        {(
          [
            ['heroes', 'Герои'],
            ['endings', 'Финалы'],
            ['cutscenes', 'Видео'],
            ['legacy', 'Наследие'],
            ['history', 'Хроника']
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`py-2 px-0.5 rounded-full font-ui text-[9.5px] font-semibold tracking-tight border cursor-pointer transition-colors whitespace-nowrap ${
              tab === id
                ? 'bg-[#E6B85C] text-[#141218] border-[#E6B85C]'
                : 'bg-[#1D1A24] text-[#A39BAE] border-[#F6F2EA]/10'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar mt-3 space-y-2">
        {tab === 'heroes' && (
          <>
            <div className="flex items-center justify-between px-1 pb-0.5">
              <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A39BAE]">
                Открыто героев
              </span>
              <span className="font-ui text-[10.5px] font-bold text-[#E6B85C] tabular-nums">
                {metaState.unlockedLeaderIds.length} / {CONTENT_DB.leaders.length}
              </span>
            </div>
            {CONTENT_DB.leaders.map((leader) => {
              const c = CONTENT_DB.characters[leader.characterId];
              const unl = metaState.unlockedLeaderIds.includes(leader.id);
              const buff = CONTENT_DB.modifiers[leader.selectionBuffModifierId];
              return (
                <div key={leader.id} className="reigns-panel p-2.5 flex items-center gap-3">
                  <div className="w-12 h-14 rounded-xl overflow-hidden shrink-0 border border-[#F6F2EA]/15">
                    <PortraitView
                      src={c.portraitUrl}
                      alt={c.name}
                      silhouette={!unl}
                      isAnimated={false}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-serif-title text-[15px] font-bold text-[#F6F2EA] truncate">
                      {unl ? c.name : 'Секретный лидер'}
                    </div>
                    <div className="font-body text-[11px] text-[#A39BAE] leading-snug">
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
              <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A39BAE]">
                Открыто финалов
              </span>
              <span className="font-ui text-[10.5px] font-bold text-[#E6B85C] tabular-nums">
                {metaState.discoveredEndingIds.length} / {allEndings.length}
              </span>
            </div>
            {allEndings.map((end) => {
              const found = metaState.discoveredEndingIds.includes(end.id);
              const csKey = ENDING_CUTSCENES[end.id];
              const cs = csKey ? AVAILABLE_CUTSCENES[csKey] : null;
              const showArt = Boolean(found && end.artUrl && !failedEndingArtIds[end.id]);
              return (
                <div key={end.id} className="reigns-panel p-3 flex items-start gap-2.5">
                  {found && (
                    showArt ? (
                      <img
                        src={end.artUrl}
                        alt={end.title}
                        onError={() =>
                          setFailedEndingArtIds((prev) =>
                            prev[end.id] ? prev : { ...prev, [end.id]: true }
                          )
                        }
                        className="w-11 h-14 rounded-lg object-cover border shrink-0 bg-[#1B1822]"
                        style={{ borderColor: `${end.accentHex}88` }}
                      />
                    ) : (
                      <div
                        className="w-11 h-14 rounded-lg border shrink-0 flex flex-col items-center justify-center bg-[#1B1822]"
                        style={{
                          borderColor: `${end.accentHex}66`,
                          background: `radial-gradient(circle at 50% 35%, ${end.accentHex}2A 0%, #16131D 100%)`
                        }}
                      >
                        <SmallPixelIcon
                          name={end.isVictory ? 'star' : 'crown'}
                          color={end.accentHex}
                          size={16}
                        />
                        <span
                          className="mt-1 font-ui text-[7px] font-bold uppercase tracking-wider"
                          style={{ color: end.accentHex }}
                        >
                          Таро
                        </span>
                      </div>
                    )
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-title text-[15px] font-bold text-[#F6F2EA] leading-snug">
                        {found ? end.title : 'Неоткрытая концовка'}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {found && cs && (
                          <button
                            type="button"
                            onClick={() => playCutscene(cs)}
                            className="px-2 py-0.5 rounded-full bg-[#E6B85C]/18 border border-[#E6B85C]/45 font-ui text-[9px] font-bold text-[#E6B85C] cursor-pointer"
                          >
                            ▶
                          </button>
                        )}
                        <span
                          className="px-2 py-0.5 rounded-full font-ui text-[9px] font-bold uppercase"
                          style={{
                            backgroundColor: found ? `${end.accentHex}28` : '#262230',
                            color: found ? end.accentHex : '#A39BAE'
                          }}
                        >
                          {found ? end.stamp : '???'}
                        </span>
                      </div>
                    </div>
                    <p className="font-body text-[11.5px] text-[#A39BAE] mt-1 leading-snug">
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
              <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A39BAE]">
                Киноархив
              </span>
              <span className="font-ui text-[10.5px] font-bold text-[#E6B85C] tabular-nums">
                {totalCutscenes} роликов
              </span>
            </div>
            {CUTSCENE_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1.5 pt-1">
                <div className="font-ui text-[10px] font-bold tracking-[0.16em] uppercase text-[#E6B85C] px-1">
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
                      className="reigns-panel w-full p-2.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:border-[#E6B85C]/45 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-serif-title text-[15px] font-bold text-[#F6F2EA] truncate">
                            {cs.title}
                          </span>
                          {!unlocked && showSpoilers && (
                            <span className="shrink-0 px-1.5 py-0.5 rounded-full bg-[#E88D5C]/15 border border-[#E88D5C]/40 font-ui text-[8.5px] font-bold uppercase text-[#E88D5C]">
                              Спойлер
                            </span>
                          )}
                        </div>
                        <div className="font-ui text-[10px] text-[#A39BAE] truncate">
                          {cs.subtitle}
                        </div>
                      </div>
                      <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#E6B85C]/15 border border-[#E6B85C]/40 font-ui text-[10px] font-semibold text-[#E6B85C]">
                        Смотреть ▶
                      </span>
                    </button>
                  ) : (
                    <div
                      key={cs.id}
                      className="reigns-panel w-full p-2.5 flex items-center justify-between gap-3 opacity-70"
                    >
                      <div className="min-w-0 flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full bg-[#24202E] border border-[#F6F2EA]/10 flex items-center justify-center shrink-0">
                          <SmallPixelIcon name="lock" color="#A39BAE" size={12} />
                        </span>
                        <div className="min-w-0">
                          <div className="font-serif-title text-[14.5px] font-bold text-[#A39BAE] truncate">
                            {cs.subtitle}
                          </div>
                          <div className="font-ui text-[10px] text-[#A39BAE]/80 truncate">
                            {hint}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#24202E] border border-[#F6F2EA]/10 font-ui text-[9.5px] font-semibold text-[#A39BAE]">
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
              className="w-full py-2 mt-2 rounded-xl bg-[#1D1926] border border-[#F6F2EA]/12 font-ui text-[10.5px] font-semibold text-[#A39BAE] hover:text-[#E6B85C] hover:border-[#E6B85C]/40 transition-colors cursor-pointer"
            >
              {showSpoilers ? 'Скрыть закрытые' : 'Показать спойлеры'}
            </button>
          </>
        )}

        {tab === 'legacy' && (
          <div className="space-y-2.5">
            {/* Баланс очков наследия */}
            <div className="reigns-panel p-3.5 text-center border-[#E6B85C]/45 bg-gradient-to-b from-[#241E2B] to-[#1A1622]">
              <div className="font-ui text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#A39BAE]">
                Казна наследия
              </div>
              <div className="font-serif-title text-[22px] font-bold text-[#E6B85C] mt-0.5 tabular-nums">
                ★ {metaState.legacyPoints} очков наследия
              </div>
              <div className="font-body text-[11px] text-[#A39BAE] mt-0.5">
                Зарабатываются за сроки, задачи, дипфейки и новые концовки.
              </div>
            </div>

            {/* Витрина магазина */}
            {META_SHOP_ITEMS.map((item) => {
              const isUnlocked = unlockedMetaItems.includes(item.id);
              const canAfford = metaState.legacyPoints >= item.cost;
              const isDifficulty = item.id === 'meta_hardcore' || item.id === 'meta_chaos';
              const isGoldBack = item.id === 'meta_gold_back';
              const isEncyclopedia = item.id === 'meta_encyclopedia';

              const kindLabel =
                item.kind === 'cosmetic'
                  ? 'Оформление'
                  : item.kind === 'archive'
                    ? 'Архив'
                    : 'Сложность';

              return (
                <div
                  key={item.id}
                  className="reigns-panel p-3 space-y-2.5"
                  style={{
                    borderColor: isUnlocked ? `${item.accentHex}66` : undefined
                  }}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-serif-title text-[15px] font-bold text-[#F6F2EA] leading-snug">
                          {item.name}
                        </span>
                        <span
                          className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase tracking-wider shrink-0"
                          style={{
                            backgroundColor: `${item.accentHex}22`,
                            color: item.accentHex
                          }}
                        >
                          {kindLabel}
                        </span>
                      </div>
                      <p className="font-body text-[11px] text-[#A39BAE] mt-0.5 leading-snug">
                        {item.description}
                      </p>
                    </div>
                    {isUnlocked && (
                      <span className="w-6 h-6 rounded-full bg-[#3EC98A]/18 border border-[#3EC98A]/50 flex items-center justify-center shrink-0">
                        <SmallPixelIcon name="check" color="#3EC98A" size={12} />
                      </span>
                    )}
                  </div>

                  {!isUnlocked ? (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => buyMetaUnlock?.(item.id)}
                      className={`reigns-btn w-full py-2 font-ui text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-all ${
                        canAfford
                          ? 'gold-shimmer text-[#141218]'
                          : 'bg-[#211D2A] text-[#A39BAE] border border-[#F6F2EA]/10 opacity-70 cursor-not-allowed'
                      }`}
                    >
                      Купить · {item.cost} ★
                    </button>
                  ) : (
                    <>
                      {isGoldBack && (
                        <button
                          type="button"
                          onClick={() =>
                            setDeckBack?.(selectedDeckBack === 'gold' ? 'classic' : 'gold')
                          }
                          className="reigns-btn w-full py-2 bg-[#24202E] border border-[#E6B85C]/50 text-[#E6B85C] font-ui text-[10.5px] font-semibold cursor-pointer hover:bg-[#E6B85C]/14 transition-colors"
                        >
                          Рубашка:{' '}
                          <span className={selectedDeckBack === 'classic' ? 'text-[#F6F2EA] font-bold' : 'text-[#A39BAE]'}>
                            Классика
                          </span>
                          {' / '}
                          <span className={selectedDeckBack === 'gold' ? 'text-[#E6B85C] font-bold' : 'text-[#A39BAE]'}>
                            Золотая
                          </span>
                        </button>
                      )}

                      {isDifficulty && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#3EC98A]/14 border border-[#3EC98A]/45 font-ui text-[10px] font-semibold text-[#3EC98A]">
                          <SmallPixelIcon name="star" color="#3EC98A" size={11} />
                          <span>Открыто · выбор на старте</span>
                        </div>
                      )}

                      {isEncyclopedia && (
                        <div className="rounded-xl bg-[#141218]/80 border border-[#4BBFE0]/30 p-2.5 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-ui text-[10px] font-bold uppercase tracking-wider text-[#4BBFE0]">
                              Энциклопедия карт
                            </span>
                            <span className="font-ui text-[11px] font-bold text-[#F6F2EA] tabular-nums">
                              {metaState.seenCardIds.length} / {CONTENT_DB.cards.length}
                            </span>
                          </div>

                          {/* Общий прогресс */}
                          <div className="w-full h-2 rounded-full bg-[#24202E] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#4BBFE0] transition-all duration-300"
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
                              return (
                                <div key={g.id} className="space-y-0.5">
                                  <div className="flex items-center justify-between gap-2 font-ui text-[10px]">
                                    <span className="text-[#E6DFD3]/90 truncate">{g.label}</span>
                                    <span className="text-[#A39BAE] tabular-nums shrink-0">
                                      {g.seen} / {g.total}
                                    </span>
                                  </div>
                                  <div className="w-full h-1.5 rounded-full bg-[#24202E] overflow-hidden">
                                    <div
                                      className="h-full rounded-full transition-all duration-300"
                                      style={{
                                        width: `${pct}%`,
                                        backgroundColor: g.accentHex
                                      }}
                                    />
                                  </div>
                                </div>
                              );
                            })}

                            {/* Основные колоды */}
                            <div className="space-y-0.5 pt-1 border-t border-[#F6F2EA]/8">
                              <div className="flex items-center justify-between gap-2 font-ui text-[10px]">
                                <span className="text-[#F6F2EA] font-semibold truncate">
                                  Основные колоды
                                </span>
                                <span className="text-[#A39BAE] tabular-nums shrink-0">
                                  {encyclopediaGroups.core.seen} / {encyclopediaGroups.core.total}
                                </span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-[#24202E] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#3EC98A] transition-all duration-300"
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
            <div className="reigns-panel p-5 text-center font-body text-xs text-[#A39BAE]">
              Пока нет завершённых правлений.
            </div>
          ) : (
            history.map((h) => {
              const ch = CONTENT_DB.characters[h.leaderId];
              const end = CONTENT_DB.endings[h.endingId];
              return (
                <div key={h.id} className="reigns-panel p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-serif-title text-[15px] font-bold text-[#F6F2EA] truncate">
                      {ch?.shortName ?? 'Лидер'} — «{h.titleLabel}»
                    </div>
                    <div className="font-ui text-[10px] text-[#A39BAE]">
                      {end?.title ?? h.endingId} · {h.dateIso}
                    </div>
                  </div>
                  <div className="font-ui text-xs font-bold text-[#E6B85C] shrink-0">
                    {h.turns} мес.
                  </div>
                </div>
              );
            })
          ))}
      </div>

      <div className="pt-3 mt-2 border-t border-[#F6F2EA]/10 shrink-0 space-y-2">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={toggleMute}
            className="reigns-btn py-2 bg-[#24202E] text-[#F6F2EA] font-ui text-[9.5px] font-semibold cursor-pointer"
          >
            Звук: {settings.muted ? 'выкл' : 'вкл'}
          </button>
          <button
            type="button"
            onClick={toggleMusic}
            className="reigns-btn py-2 bg-[#24202E] text-[#4BBFE0] font-ui text-[9.5px] font-semibold cursor-pointer"
          >
            Музыка: {settings.musicEnabled ? 'вкл' : 'выкл'}
          </button>
          <button
            type="button"
            onClick={toggleAutoCutscenes}
            className="reigns-btn py-2 bg-[#24202E] text-[#E6B85C] font-ui text-[9.5px] font-semibold cursor-pointer"
          >
            Авто-видео: {settings.autoCutscenes ? 'вкл' : 'выкл'}
          </button>
          <button
            type="button"
            onClick={toggleYearNewspaper}
            className="reigns-btn py-2 bg-[#24202E] text-[#3EC98A] font-ui text-[9.5px] font-semibold cursor-pointer"
          >
            Газета: {settings.yearNewspaperEnabled ? 'вкл' : 'выкл'}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setArchiveOpen(false);
              setScreen('leader_select');
            }}
            className="reigns-btn py-2 px-1.5 leading-tight bg-[#1E1A26] border border-[#E6B85C]/25 text-[#E6B85C] font-ui text-[10px] font-semibold cursor-pointer"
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
            className="reigns-btn py-2 bg-[#1E1A26] border border-[#E5536A]/25 text-[#E5536A] font-ui text-[10px] font-semibold cursor-pointer"
          >
            Сброс прогресса
          </button>
        </div>
      </div>
    </div>
  );
}
