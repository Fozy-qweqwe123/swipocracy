import { useState } from 'react';
import { CONTENT_DB } from '../../content/decks';
import { PortraitView } from '../../pixel-art/PortraitView';
import {
  AVAILABLE_CUTSCENES,
  CUTSCENE_GROUPS,
  ENDING_CUTSCENES,
  useGameStore
} from '../../store/useGameStore';

type Tab = 'heroes' | 'endings' | 'cutscenes' | 'history';

export function ArchiveModal() {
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
  } = useGameStore();
  const [tab, setTab] = useState<Tab>('heroes');

  if (!archiveOpen) return null;
  const allEndings = Object.values(CONTENT_DB.endings);
  const totalCutscenes = Object.keys(AVAILABLE_CUTSCENES).length;

  return (
    <div className="modal-enter absolute inset-0 z-50 bg-[#141218]/98 backdrop-blur-md flex flex-col p-4 overflow-hidden">
      <div className="flex items-center justify-between pb-3 border-b border-[#F6F2EA]/10 shrink-0">
        <h2 className="font-serif-title text-xl font-bold text-[#F6F2EA]">Архив истории</h2>
        <button
          type="button"
          onClick={() => setArchiveOpen(false)}
          className="px-3 py-1 rounded-full bg-[#262230] border border-[#F6F2EA]/12 font-ui text-xs font-semibold text-[#F6F2EA] cursor-pointer"
        >
          Закрыть
        </button>
      </div>

      <div className="grid grid-cols-4 gap-1 mt-3 shrink-0">
        {(
          [
            ['heroes', `Герои ${metaState.unlockedLeaderIds.length}/${CONTENT_DB.leaders.length}`],
            ['endings', `Финалы ${metaState.discoveredEndingIds.length}/${allEndings.length}`],
            ['cutscenes', `Видео ${totalCutscenes}`],
            ['history', `Хроника ${history.length}`]
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`py-2 px-1 rounded-full font-ui text-[9.5px] font-semibold border cursor-pointer transition-colors truncate ${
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
        {tab === 'heroes' &&
          CONTENT_DB.leaders.map((leader) => {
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

        {tab === 'endings' &&
          allEndings.map((end) => {
            const found = metaState.discoveredEndingIds.includes(end.id);
            const csKey = ENDING_CUTSCENES[end.id];
            const cs = csKey ? AVAILABLE_CUTSCENES[csKey] : null;
            return (
              <div key={end.id} className="reigns-panel p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif-title text-[15px] font-bold text-[#F6F2EA]">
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
                      : `Крайность шкалы ${end.meter} (${end.edge === 'low' ? '0%' : '100%'}).`}
                </p>
              </div>
            );
          })}

        {tab === 'cutscenes' &&
          CUTSCENE_GROUPS.map((group) => (
            <div key={group.title} className="space-y-1.5 pt-1">
              <div className="font-ui text-[10px] font-bold tracking-[0.16em] uppercase text-[#E6B85C] px-1">
                {group.title}
              </div>
              {group.keys.map((key) => {
                const cs = AVAILABLE_CUTSCENES[key];
                return (
                  <button
                    key={cs.id}
                    type="button"
                    onClick={() => playCutscene(cs)}
                    className="reigns-panel w-full p-2.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:border-[#E6B85C]/45 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="font-serif-title text-[15px] font-bold text-[#F6F2EA] truncate">
                        {cs.title}
                      </div>
                      <div className="font-ui text-[10px] text-[#A39BAE] truncate">
                        {cs.subtitle}
                      </div>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#E6B85C]/15 border border-[#E6B85C]/40 font-ui text-[10px] font-semibold text-[#E6B85C]">
                      Смотреть ▶
                    </span>
                  </button>
                );
              })}
            </div>
          ))}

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
