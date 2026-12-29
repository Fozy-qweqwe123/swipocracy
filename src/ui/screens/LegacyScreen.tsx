import { useState } from 'react';
import { CONTENT_DB } from '../../content/decks';
import { generateEpochTitle } from '../../content/endings';
import { META_SHOP_ITEMS } from '../../content/megaprojects';
import { METERS } from '../../content/metrics';
import { REPUTATION_TRAITS } from '../../content/reputation';
import type { RunRank } from '../../engine/types';
import { MeterIcon, SmallPixelIcon } from '../../pixel-art/icons';
import { PortraitView } from '../../pixel-art/PortraitView';
import { AVAILABLE_CUTSCENES, ENDING_CUTSCENES, useGameStore } from '../../store/useGameStore';

function BrassCornerStuds({ inset = 'inset-1.5' }: { inset?: string }) {
  return (
    <div className={`pointer-events-none absolute ${inset}`} aria-hidden="true">
      <span className="absolute top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_0_#F8E3A6,0_1px_1px_rgba(36,25,17,0.4)]" />
      <span className="absolute top-0 right-0 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_0_#F8E3A6,0_1px_1px_rgba(36,25,17,0.4)]" />
      <span className="absolute bottom-0 left-0 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_0_#F8E3A6,0_1px_1px_rgba(36,25,17,0.4)]" />
      <span className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_0_#F8E3A6,0_1px_1px_rgba(36,25,17,0.4)]" />
    </div>
  );
}

function getWaxSealPalette(rank: RunRank): { bg: string; ring: string; ink: string } {
  if (rank === 'S') {
    return {
      bg: 'radial-gradient(circle at 32% 28%, #F8DE8F 0%, #C6963D 58%, #7E5918 100%)',
      ring: '#5A3E0F',
      ink: '#241911'
    };
  }
  if (rank === 'A') {
    return {
      bg: 'radial-gradient(circle at 32% 28%, #349669 0%, #186E48 60%, #0E452D 100%)',
      ring: '#E8C472',
      ink: '#F8F0DF'
    };
  }
  if (rank === 'D') {
    return {
      bg: 'radial-gradient(circle at 32% 28%, #6D423A 0%, #4E2B24 62%, #2F1813 100%)',
      ring: '#B58B42',
      ink: '#F8F0DF'
    };
  }
  return {
    bg: 'radial-gradient(circle at 32% 28%, #CC4647 0%, #9E2A2B 60%, #611516 100%)',
    ring: '#F0CFA0',
    ink: '#F8F0DF'
  };
}

export function LegacyScreen() {
  const {
    gameState,
    metaState,
    newlyUnlockedLeaders,
    beginNewRun,
    setScreen,
    setArchiveOpen,
    playCutscene
  } = useGameStore();
  const [failedArtUrl, setFailedArtUrl] = useState<string | null>(null);

  if (!gameState) return null;

  const ending =
    CONTENT_DB.endings[gameState.endingId ?? 'public_min'] ?? CONTENT_DB.endings.public_min;
  const leaderChar = CONTENT_DB.characters[gameState.leaderId] ?? CONTENT_DB.characters.char_alisa;
  const nation = gameState.nationId
    ? CONTENT_DB.nations.find((n) => n.id === gameState.nationId)
    : null;
  const activeTraits = (gameState.activeTraits ?? [])
    .map((id) => REPUTATION_TRAITS[id])
    .filter(Boolean);
  const territories = gameState.controlledTerritories ?? [];
  const epochTitle = generateEpochTitle(gameState.turn, gameState.meters);
  const isRecord = gameState.turn >= metaState.bestTurnRecord && gameState.turn > 1;
  const endingCsKey = ENDING_CUTSCENES[ending.id];
  const endingCs = endingCsKey ? AVAILABLE_CUTSCENES[endingCsKey] : null;
  const objectives = gameState.objectives ?? [];
  const objDone = objectives.filter((o) => o.completed).length;

  const showTarotArt = Boolean(ending.artUrl && failedArtUrl !== ending.artUrl);

  // Ранг и детализация очков Наследия (с безопасным fallback)
  const breakdown = gameState.runScoreBreakdown;
  const rank: RunRank = breakdown?.rank ?? (ending.isVictory ? 'A' : 'C');
  const sealPalette = getWaxSealPalette(rank);

  const fallbackItems: { label: string; points: number }[] = [
    { label: `Срок у власти (${gameState.turn} мес.)`, points: Math.max(1, Math.floor(gameState.turn / 2)) }
  ];
  if (ending.isVictory) {
    fallbackItems.push({ label: 'Победный финал эпохи', points: 25 });
  }
  if (objDone > 0) {
    fallbackItems.push({ label: `Задачи срока (${objDone})`, points: objDone * 10 });
  }
  if (gameState.deepfakesCaughtThisRun > 0) {
    fallbackItems.push({
      label: `Раскрытые дипфейки (${gameState.deepfakesCaughtThisRun})`,
      points: gameState.deepfakesCaughtThisRun * 4
    });
  }

  const receiptItems =
    breakdown && breakdown.items.length > 0 ? breakdown.items : fallbackItems;
  const totalPoints =
    breakdown?.totalPoints ?? receiptItems.reduce((sum, item) => sum + item.points, 0);

  // Прогресс до следующего некупленного предмета в магазине Наследия
  const unlockedMetaIds = metaState.unlockedMetaItems ?? [];
  const nextShopItem = META_SHOP_ITEMS.filter((item) => !unlockedMetaIds.includes(item.id)).sort(
    (a, b) => a.cost - b.cost
  )[0];
  const currentLegacyPts = metaState.legacyPoints ?? 0;
  const remainingForNext = nextShopItem ? Math.max(0, nextShopItem.cost - currentLegacyPts) : 0;
  const progressPct = nextShopItem
    ? Math.min(100, Math.round((currentLegacyPts / nextShopItem.cost) * 100))
    : 100;

  return (
    <div className="baize-felt bg-[#143B2D] relative z-10 flex-1 flex flex-col justify-between p-3.5 overflow-y-auto overflow-x-hidden no-scrollbar">
      <div className="relative z-10">
        {/* Верхний дипломатический баннер */}
        <div
          className="py-1.5 px-3 rounded-full text-center font-ui text-[10px] font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(0,0,0,0.34)]"
          style={{
            backgroundColor: ending.isVictory ? '#0E3F2B' : '#7B1E20',
            color: ending.isVictory ? '#E8C472' : '#F8F0DF',
            border: `1.5px solid ${ending.isVictory ? '#E8C472' : '#F0CFA0'}`
          }}
        >
          <span>◆</span>
          <span>{ending.isVictory ? 'Триумф эпохи' : 'Конец правления'}</span>
          <span>◆</span>
        </div>

        {/* Главное досье на архивном пергаменте + сургучная печать ранга */}
        <div
          className="parchment-panel bg-[#F5EBD4] border-[1.5px] border-[#B58B42] rounded-[18px] mt-3 p-3.5 relative shadow-[0_14px_30px_rgba(5,18,13,0.48),inset_0_1px_0_rgba(255,255,255,0.8)]"
          style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
        >
          <BrassCornerStuds inset="inset-2" />

          {/* Сургучная печать ранга S / A / B / C / D */}
          <div
            className="wax-seal wax-stamp-slam absolute -top-2.5 -right-2 w-12 h-12 rounded-full flex flex-col items-center justify-center select-none z-20 shadow-[0_8px_16px_rgba(36,25,17,0.48),inset_0_2px_4px_rgba(255,255,255,0.32),inset_0_-3px_6px_rgba(0,0,0,0.38)]"
            style={{
              background: sealPalette.bg,
              border: `2px dashed ${sealPalette.ring}`,
              color: sealPalette.ink
            }}
            aria-label={`Ранг правления: ${rank}`}
          >
            <span className="font-ui text-[6.5px] font-bold uppercase tracking-[0.14em] leading-none opacity-90">
              ранг
            </span>
            <span className="font-serif-title text-[21px] font-bold leading-none -mt-0.5">
              {rank}
            </span>
          </div>

          <div className="flex items-start gap-3">
            {/* Таро-иллюстрация финала в толстой ivory-рамке */}
            <div className="w-[92px] h-[112px] rounded-[14px] bg-[#FAF3E2] p-1 border-2 border-[#B58B42] shrink-0 shadow-[0_8px_18px_rgba(36,25,17,0.3),inset_0_1px_0_#FFFFFF]">
              <div className="w-full h-full rounded-[9px] overflow-hidden border border-[#B58B42]/70 bg-[#241911] relative">
                {showTarotArt ? (
                  <img
                    src={ending.artUrl}
                    alt={ending.title}
                    onError={() => setFailedArtUrl(ending.artUrl ?? null)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <PortraitView
                    src={leaderChar.portraitUrl}
                    alt={leaderChar.name}
                    expression={ending.isVictory ? 'smug' : 'shock'}
                    accentHex={ending.accentHex}
                    isAnimated={false}
                  />
                )}
              </div>
            </div>

            <div className="min-w-0 flex-1 pr-9">
              <span
                className="stamp-slam inline-block px-2 py-0.5 rounded-md font-ui text-[8.5px] font-bold uppercase tracking-[0.14em] mb-1 border"
                style={{
                  backgroundColor: ending.isVictory ? 'rgba(24,110,72,0.12)' : 'rgba(158,42,43,0.12)',
                  borderColor: ending.isVictory ? '#186E48' : '#9E2A2B',
                  color: ending.isVictory ? '#186E48' : '#9E2A2B'
                }}
              >
                {ending.stamp}
              </span>

              <h2 className="font-serif-title text-[18px] font-bold text-[#241911] leading-tight">
                {ending.title}
              </h2>

              <div className="flex items-center gap-1.5 mt-1 min-w-0">
                <img
                  src={leaderChar.portraitUrl}
                  alt={leaderChar.name}
                  className="w-5 h-5 rounded-full object-cover object-top border border-[#B58B42] shrink-0"
                />
                <p className="font-ui text-[10px] font-semibold text-[#5E4B39] leading-tight">
                  {leaderChar.name} · «{epochTitle}»
                </p>
              </div>

              <p className="font-ui text-[9.5px] font-bold text-[#8E631D] mt-0.5 leading-tight">
                {nation ? nation.shortName : ''}
                {!nation || !nation.name.includes(gameState.capitalName)
                  ? `${nation ? ' · ' : ''}Столица: ${gameState.capitalName}`
                  : ''}
              </p>

              {(activeTraits.length > 0 || territories.length > 0) && (
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {activeTraits.map((tr) => (
                    <span
                      key={tr.id}
                      className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase border border-[#8E631D]/55 bg-[#EFE2C6] text-[#241911]"
                    >
                      {tr.badge}
                    </span>
                  ))}
                  {territories.map((t) => (
                    <span
                      key={t}
                      className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold text-[#186E48] bg-[#E7F3EC] border border-[#186E48]/45"
                    >
                      ⚑ {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <p className="mt-2.5 pt-2.5 border-t border-[#B58B42]/40 font-body text-[12px] leading-relaxed text-[#241911]/90">
            {ending.epitaph}
          </p>

          {endingCs && (
            <button
              type="button"
              onClick={() => playCutscene(endingCs)}
              className="mt-2.5 w-full py-2 rounded-full bg-[#EFE2C6] border border-[#B58B42] text-[#241911] hover:brightness-97 font-ui text-[10.5px] font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-all"
            >
              <SmallPixelIcon name="play" color="#8E631D" size={11} />
              <span>Пересмотреть финальную кат-сцену</span>
            </button>
          )}
        </div>

        {/* Чек очков Наследия («Награда Наследия») */}
        <div
          className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[16px] mt-2.5 p-3 relative shadow-[0_10px_22px_rgba(5,18,13,0.38),inset_0_1px_0_rgba(255,255,255,0.75)]"
          style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
        >
          <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-dashed border-[#B58B42]/60">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-5 h-5 rounded-full bg-[#9E2A2B] border border-[#B58B42] flex items-center justify-center shrink-0">
                <SmallPixelIcon name="star" color="#F8F0DF" size={11} />
              </span>
              <span className="font-serif-title text-[14.5px] font-bold text-[#241911] truncate">
                Награда Наследия
              </span>
            </div>
            <span className="font-ui text-[13.5px] font-bold text-[#9E2A2B] tabular-nums whitespace-nowrap shrink-0">
              ★ +{totalPoints}
            </span>
          </div>

          <ul className="mt-2 space-y-1">
            {receiptItems.map((item, idx) => (
              <li
                key={`${item.label}-${idx}`}
                className="flex items-baseline justify-between gap-2 font-body text-[11px] leading-snug"
              >
                <span className="text-[#5E4B39] min-w-0">{item.label}</span>
                <span
                  className={`font-ui text-[10.5px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                    item.points >= 0 ? 'text-[#186E48]' : 'text-[#9E2A2B]'
                  }`}
                >
                  {item.points >= 0 ? `+${item.points}` : item.points} ★
                </span>
              </li>
            ))}
          </ul>

          {/* Прогресс до следующего предмета в магазине Архива */}
          <div className="mt-2.5 pt-2 border-t border-dashed border-[#B58B42]/55">
            {nextShopItem ? (
              <>
                <div className="flex items-center justify-between gap-2 text-[9.5px] font-ui font-bold">
                  <span className="text-[#241911] leading-tight">
                    {remainingForNext > 0
                      ? `До «${nextShopItem.name}» осталось ${remainingForNext} ★`
                      : `Можно купить «${nextShopItem.name}» в Архиве!`}
                  </span>
                  <span className="text-[#8E631D] tabular-nums whitespace-nowrap shrink-0">
                    {Math.min(currentLegacyPts, nextShopItem.cost)}/{nextShopItem.cost}
                  </span>
                </div>
                <div className="w-full h-2 mt-1 rounded-full bg-[#DDD0B3] shadow-[inset_0_1px_2px_rgba(36,25,17,0.22)] overflow-hidden border border-[#B58B42]/35">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progressPct}%`,
                      background:
                        remainingForNext === 0
                          ? 'linear-gradient(90deg, #186E48, #3EC98A)'
                          : 'linear-gradient(90deg, #A6782B, #E8C472)'
                    }}
                  />
                </div>
              </>
            ) : (
              <div className="font-ui text-[10px] font-bold text-[#186E48] text-center">
                Все реликвии и режимы Архива открыты!
              </div>
            )}
          </div>
        </div>

        {/* Финальный срез 4 шкал */}
        <div
          className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] mt-2.5 p-2.5 grid grid-cols-4 gap-2 shadow-[0_6px_14px_rgba(5,18,13,0.32),inset_0_1px_0_rgba(255,255,255,0.75)]"
          style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
        >
          {METERS.map((m) => {
            const val = gameState.meters[m.key];
            return (
              <div key={m.key} className="flex flex-col items-center">
                <div className="flex items-center gap-1 mb-1">
                  <span className="w-[18px] h-[18px] rounded-full bg-[#241911] border border-[#B58B42]/75 flex items-center justify-center shrink-0">
                    <MeterIcon meter={m.key} color={m.color} size={11} />
                  </span>
                  <span className="font-ui text-[10.5px] font-bold text-[#241911] tabular-nums">
                    {val}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#DDD0B3] shadow-[inset_0_1px_2px_rgba(36,25,17,0.22)] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${val}%`, backgroundColor: m.color }}
                  />
                </div>
                <span className="font-ui text-[7.5px] font-bold text-[#5E4B39] mt-0.5 uppercase tracking-wide">
                  {m.shortLabel}
                </span>
              </div>
            );
          })}
        </div>

        {/* Компактная статистика */}
        <div className="grid grid-cols-3 gap-2 mt-2.5">
          <div
            className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] py-2 px-1.5 text-center shadow-[0_6px_14px_rgba(5,18,13,0.3)]"
            style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
          >
            <div className="font-serif-title text-[20px] font-bold text-[#8E631D] leading-tight tabular-nums">
              {gameState.turn}
            </div>
            <div className="font-ui text-[8.5px] font-bold text-[#5E4B39] mt-0.5">
              {isRecord ? 'Новый рекорд!' : 'Мес. у власти'}
            </div>
          </div>
          <div
            className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] py-2 px-1.5 text-center shadow-[0_6px_14px_rgba(5,18,13,0.3)]"
            style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
          >
            <div className="font-serif-title text-[20px] font-bold text-[#186E48] leading-tight tabular-nums">
              {metaState.discoveredEndingIds.length}/{Object.keys(CONTENT_DB.endings).length}
            </div>
            <div className="font-ui text-[8.5px] font-bold text-[#5E4B39] mt-0.5">Финалы</div>
          </div>
          <div
            className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] py-2 px-1.5 text-center shadow-[0_6px_14px_rgba(5,18,13,0.3)]"
            style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
          >
            <div className="font-serif-title text-[20px] font-bold text-[#241911] leading-tight tabular-nums">
              {objectives.length > 0
                ? `${objDone}/${objectives.length}`
                : gameState.deepfakesCaughtThisRun}
            </div>
            <div className="font-ui text-[8.5px] font-bold text-[#5E4B39] mt-0.5">
              {objectives.length > 0 ? 'Задачи срока' : 'Дипфейков'}
            </div>
          </div>
        </div>

        {/* Открытые новые герои */}
        {newlyUnlockedLeaders.length > 0 && (
          <div className="mt-2.5 p-3 rounded-[14px] bg-[#0E3F2B] border-[1.5px] border-[#E8C472]/80 shadow-[0_8px_18px_rgba(0,0,0,0.34)]">
            <div className="flex items-center gap-1.5 font-ui text-[10.5px] font-bold text-[#E8C472] uppercase tracking-wide">
              <SmallPixelIcon name="star" color="#E8C472" size={13} />
              Открыт новый герой!
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {newlyUnlockedLeaders.map((id) => {
                const c = CONTENT_DB.characters[id];
                if (!c) return null;
                return (
                  <div
                    key={id}
                    className="flex items-center gap-1.5 bg-[#2B1B12] px-2.5 py-1 rounded-full border border-[#B58B42]"
                  >
                    <img
                      src={c.portraitUrl}
                      alt={c.name}
                      className="w-5 h-5 rounded-full object-cover object-top border border-[#E8C472]/60"
                    />
                    <span className="font-ui text-[11px] font-semibold text-[#F8F0DF]">
                      {c.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* След в истории */}
        {gameState.keyHighlights.length > 0 && (
          <div
            className="parchment-panel bg-[#F5EBD4] border border-[#B58B42] rounded-[14px] mt-2.5 p-3 shadow-[0_6px_14px_rgba(5,18,13,0.3)]"
            style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
          >
            <div className="font-ui text-[9.5px] font-bold text-[#8E631D] tracking-[0.14em] uppercase mb-1.5">
              След в истории
            </div>
            <ul className="space-y-1">
              {gameState.keyHighlights.slice(-4).map((h, i) => (
                <li key={i} className="font-body text-[11px] text-[#241911]/90 leading-snug">
                  <span className="text-[#8E631D] font-bold">•</span> {h}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Нижние кнопки */}
      <div className="relative z-10 flex flex-col gap-2 mt-3 shrink-0">
        <button
          type="button"
          onClick={() =>
            beginNewRun(
              gameState.mode === 'nation'
                ? (gameState.nationId ?? undefined)
                : gameState.leaderId
            )
          }
          className="reigns-btn brass-shimmer w-full py-3 bg-[#D4A74A] text-[#241911] border border-[#7A571A] font-ui text-[13px] font-bold uppercase tracking-wider cursor-pointer shadow-[0_8px_20px_rgba(6,18,12,0.45),inset_0_1px_0_rgba(255,244,209,0.75)]"
        >
          Новый срок (
          {gameState.mode === 'nation' && nation ? nation.shortName : leaderChar.shortName})
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setScreen('leader_select')}
            className="reigns-btn parchment-panel py-2.5 bg-[#F5EBD4] border-[1.5px] border-[#B58B42] text-[#241911] font-ui text-[11.5px] font-bold cursor-pointer shadow-[0_6px_14px_rgba(5,18,13,0.34)]"
            style={{ background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }}
          >
            Державы / Герои
          </button>
          <button
            type="button"
            onClick={() => setArchiveOpen(true)}
            className="reigns-btn py-2.5 bg-[#2B1B12] border border-[#B58B42]/65 text-[#E8C472] hover:text-[#F8F0DF] font-ui text-[11.5px] font-bold cursor-pointer shadow-[0_6px_14px_rgba(0,0,0,0.36)]"
          >
            Архив
          </button>
        </div>
      </div>
    </div>
  );
}
