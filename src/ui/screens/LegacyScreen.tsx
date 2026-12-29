import { useState } from 'react';
import { CONTENT_DB } from '../../content/decks';
import { generateEpochTitle } from '../../content/endings';
import { METERS } from '../../content/metrics';
import { REPUTATION_TRAITS } from '../../content/reputation';
import { MeterIcon, SmallPixelIcon } from '../../pixel-art/icons';
import { PortraitView } from '../../pixel-art/PortraitView';
import { AVAILABLE_CUTSCENES, ENDING_CUTSCENES, useGameStore } from '../../store/useGameStore';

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

  return (
    <div className="relative z-10 flex-1 flex flex-col justify-between p-4 overflow-y-auto no-scrollbar">
      <div>
        <div
          className="py-1.5 px-3 rounded-full text-center font-ui text-[10px] font-bold tracking-[0.2em] uppercase"
          style={{
            backgroundColor: ending.isVictory ? 'rgba(62,201,138,0.16)' : 'rgba(229,83,106,0.16)',
            color: ending.isVictory ? '#3EC98A' : '#E5536A',
            border: `1px solid ${ending.isVictory ? '#3EC98A66' : '#E5536A66'}`
          }}
        >
          {ending.isVictory ? 'Триумф эпохи' : 'Конец правления'}
        </div>

        <div className="reigns-panel mt-3 p-4 relative overflow-hidden">
          <div className="flex items-start gap-3.5">
            <div
              className="w-24 h-28 rounded-2xl overflow-hidden border shrink-0 relative bg-[#1B1822] shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
              style={{ borderColor: `${ending.accentHex}88` }}
            >
              {showTarotArt ? (
                <>
                  <img
                    src={ending.artUrl}
                    alt={ending.title}
                    onError={() => setFailedArtUrl(ending.artUrl ?? null)}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-1 rounded-[12px] border pointer-events-none"
                    style={{ borderColor: `${ending.accentHex}55` }}
                  />
                </>
              ) : (
                <PortraitView
                  src={leaderChar.portraitUrl}
                  alt={leaderChar.name}
                  expression={ending.isVictory ? 'smug' : 'shock'}
                  accentHex={ending.accentHex}
                />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <span
                className="stamp-slam inline-block px-2.5 py-0.5 rounded-md font-ui text-[9.5px] font-bold uppercase tracking-widest mb-1.5 border"
                style={{
                  backgroundColor: `${ending.accentHex}24`,
                  borderColor: `${ending.accentHex}88`,
                  color: ending.accentHex
                }}
              >
                {ending.stamp}
              </span>
              <h2 className="font-serif-title text-[20px] font-bold text-[#F6F2EA] leading-tight">
                {ending.title}
              </h2>
              <div className="flex items-center gap-1.5 mt-1 min-w-0">
                <img
                  src={leaderChar.portraitUrl}
                  alt={leaderChar.name}
                  className="w-5 h-5 rounded-full object-cover object-top border border-[#F6F2EA]/25 shrink-0"
                />
                <p className="font-ui text-[10.5px] text-[#A39BAE] truncate">
                  {leaderChar.name} · «{epochTitle}»
                </p>
              </div>
              <p className="font-ui text-[10px] text-[#E6B85C] mt-0.5">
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
                      className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase border"
                      style={{
                        color: tr.accentHex,
                        borderColor: `${tr.accentHex}66`,
                        backgroundColor: `${tr.accentHex}18`
                      }}
                    >
                      {tr.badge}
                    </span>
                  ))}
                  {territories.map((t) => (
                    <span
                      key={t}
                      className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold text-[#E6B85C] bg-[#E6B85C]/14 border border-[#E6B85C]/40"
                    >
                      ⚑ {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <p className="mt-3 font-body text-[12.5px] leading-relaxed text-[#E6DFD3]/90">
            {ending.epitaph}
          </p>

          {endingCs && (
            <button
              type="button"
              onClick={() => playCutscene(endingCs)}
              className="mt-3 w-full py-2 rounded-full bg-[#E6B85C]/14 border border-[#E6B85C]/45 text-[#E6B85C] font-ui text-[10.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#E6B85C]/22"
            >
              <SmallPixelIcon name="play" color="#E6B85C" size={12} />
              <span>Пересмотреть финальную кат-сцену</span>
            </button>
          )}
        </div>

        {/* Финальный срез 4 шкал */}
        <div className="reigns-panel mt-2.5 p-2.5 grid grid-cols-4 gap-2">
          {METERS.map((m) => {
            const val = gameState.meters[m.key];
            return (
              <div key={m.key} className="flex flex-col items-center">
                <div className="flex items-center gap-1 mb-1">
                  <MeterIcon meter={m.key} color={m.color} size={13} />
                  <span className="font-ui text-[10.5px] font-bold text-[#F6F2EA] tabular-nums">
                    {val}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#121017] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${val}%`, backgroundColor: m.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Статистика */}
        <div className="grid grid-cols-3 gap-2 mt-2.5">
          <div className="reigns-panel py-2.5 px-2 text-center">
            <div className="font-serif-title text-xl font-bold text-[#E6B85C]">
              {gameState.turn}
            </div>
            <div className="font-ui text-[9px] text-[#A39BAE]">
              {isRecord ? 'Новый рекорд!' : 'Мес. у власти'}
            </div>
          </div>
          <div className="reigns-panel py-2.5 px-2 text-center">
            <div className="font-serif-title text-xl font-bold text-[#3EC98A]">
              {metaState.discoveredEndingIds.length}/{Object.keys(CONTENT_DB.endings).length}
            </div>
            <div className="font-ui text-[9px] text-[#A39BAE]">Финалы</div>
          </div>
          <div className="reigns-panel py-2.5 px-2 text-center">
            <div className="font-serif-title text-xl font-bold text-[#4BBFE0]">
              {objectives.length > 0 ? `${objDone}/${objectives.length}` : gameState.deepfakesCaughtThisRun}
            </div>
            <div className="font-ui text-[9px] text-[#A39BAE]">
              {objectives.length > 0 ? 'Задачи срока' : 'Дипфейков'}
            </div>
          </div>
        </div>

        {newlyUnlockedLeaders.length > 0 && (
          <div className="mt-2.5 p-3 rounded-2xl bg-[#1F2422] border border-[#3EC98A]/60">
            <div className="flex items-center gap-1.5 font-ui text-[11px] font-bold text-[#3EC98A]">
              <SmallPixelIcon name="star" color="#3EC98A" size={14} />
              Открыт новый герой!
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {newlyUnlockedLeaders.map((id) => {
                const c = CONTENT_DB.characters[id];
                if (!c) return null;
                return (
                  <div
                    key={id}
                    className="flex items-center gap-2 bg-[#141218] px-2.5 py-1 rounded-full border border-[#3EC98A]/40"
                  >
                    <img
                      src={c.portraitUrl}
                      alt={c.name}
                      className="w-6 h-6 rounded-full object-cover object-top"
                    />
                    <span className="font-ui text-xs font-semibold text-[#F6F2EA]">{c.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {gameState.keyHighlights.length > 0 && (
          <div className="reigns-panel mt-2.5 p-3">
            <div className="font-ui text-[10px] font-semibold text-[#E6B85C] tracking-wider uppercase mb-1.5">
              След в истории
            </div>
            <ul className="space-y-1">
              {gameState.keyHighlights.slice(-4).map((h, i) => (
                <li key={i} className="font-body text-[11.5px] text-[#E6DFD3]/90">
                  • {h}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2 mt-3 shrink-0">
        <button
          type="button"
          onClick={() =>
            beginNewRun(
              gameState.mode === 'nation'
                ? (gameState.nationId ?? undefined)
                : gameState.leaderId
            )
          }
          className="reigns-btn w-full py-3.5 gold-shimmer text-[#141218] font-ui text-sm font-bold uppercase tracking-wider cursor-pointer"
        >
          Новый срок (
          {gameState.mode === 'nation' && nation ? nation.shortName : leaderChar.shortName})
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setScreen('leader_select')}
            className="reigns-btn py-2.5 bg-[#24202E] border border-[#F6F2EA]/12 text-[#F6F2EA] font-ui text-xs font-semibold cursor-pointer"
          >
            Державы / Герои
          </button>
          <button
            type="button"
            onClick={() => setArchiveOpen(true)}
            className="reigns-btn py-2.5 bg-[#1B1822] border border-[#E6B85C]/30 text-[#E6B85C] font-ui text-xs font-semibold cursor-pointer"
          >
            Архив
          </button>
        </div>
      </div>
    </div>
  );
}
