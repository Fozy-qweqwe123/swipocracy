import { useMemo } from 'react';
import { CONTENT_DB } from '../../content/decks';
import { SmallPixelIcon } from '../../pixel-art/icons';
import { AVAILABLE_CUTSCENES, useGameStore } from '../../store/useGameStore';
import { assetUrl } from '../../utils/assetUrl';

export function TitleScreen() {
  const {
    gameState,
    metaState,
    settings,
    toggleMute,
    setScreen,
    continueSavedRun,
    setArchiveOpen,
    playCutscene
  } = useGameStore();
  const hasActiveRun = Boolean(gameState && gameState.status !== 'ended');

  // Каждый визит на главный экран показывает свежую тройку карт таро
  const fanCards = useMemo(() => {
    const pool = [
      'char_vladimir_derzhavin',
      'char_pavel_cipher',
      'char_marcus_x',
      'char_elvira_key',
      'char_chairman_wei',
      'char_ronald_gold',
      'char_ekaterina_censor',
      'char_artem_siniy',
      'char_mikhail_lyam',
      'char_freya_nord'
    ];
    const seed = Math.floor(Math.random() * pool.length);
    const pick = [
      pool[seed % pool.length],
      pool[(seed + 3) % pool.length],
      pool[(seed + 6) % pool.length]
    ];
    return [
      {
        ch: CONTENT_DB.characters[pick[0]],
        cls: '-rotate-12 -translate-x-10 translate-y-2 z-0 opacity-85'
      },
      {
        ch: CONTENT_DB.characters[pick[1]],
        cls: 'rotate-0 translate-y-0 z-20 scale-105 float-slow'
      },
      {
        ch: CONTENT_DB.characters[pick[2]],
        cls: 'rotate-12 translate-x-10 translate-y-2 z-10 opacity-85'
      }
    ];
  }, []);

  const totalVideos = Object.keys(AVAILABLE_CUTSCENES).length;

  return (
    <div className="flex-1 flex flex-col justify-between p-5 relative overflow-hidden">
      {/* Верхняя полоса */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={assetUrl('icons/icon.svg')}
            alt=""
            aria-hidden="true"
            className="w-6 h-6 rounded-md border border-[#E6B85C]/35 shadow-[0_2px_10px_rgba(0,0,0,0.45)] shrink-0"
          />
          <span className="font-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#E6B85C] truncate">
            Красная папка
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => playCutscene(AVAILABLE_CUTSCENES.intro)}
            className="h-8 px-2.5 rounded-full bg-[#24202E] border border-[#E6B85C]/35 flex items-center gap-1 text-[#E6B85C] font-ui text-[10px] font-semibold cursor-pointer hover:border-[#E6B85C]"
          >
            <SmallPixelIcon name="play" color="#E6B85C" size={11} />
            <span>Интро</span>
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label="Переключить звук"
            className="w-8 h-8 rounded-full bg-[#24202E] border border-[#F6F2EA]/12 flex items-center justify-center text-[#F6F2EA] cursor-pointer"
          >
            <SmallPixelIcon name={settings.muted ? 'sound_off' : 'sound_on'} size={15} />
          </button>
        </div>
      </div>

      {/* Веер карт в духе Reigns */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto">
        <div className="relative w-full h-[215px] flex items-center justify-center mb-5">
          {fanCards.map(({ ch, cls }) => (
            <div
              key={ch.id}
              className={`absolute w-[142px] aspect-[3/3.6] rounded-[18px] overflow-hidden border border-[#E6B85C]/50 bg-[#1B1822] shadow-[0_18px_40px_rgba(0,0,0,0.68)] transition-transform ${cls}`}
            >
              <img
                src={ch.portraitUrl}
                alt={ch.shortName}
                className="w-full h-full object-cover object-top"
              />
            </div>
          ))}
        </div>

        <h1 className="font-serif-title text-[36px] font-bold tracking-tight text-[#F6F2EA] leading-none">
          Свайпократия
        </h1>
        <p className="mt-2 font-ui text-[11px] font-medium tracking-[0.26em] text-[#E6B85C] uppercase">
          6 держав · 12 героев · Мир
        </p>
        <p className="mt-3 font-body text-[13px] leading-relaxed text-[#A39BAE] max-w-[300px]">
          Каждая партия начинается по-новому. Меняй законы, лови дипфейки и смотри, к чему
          приведут твои решения.
        </p>

        {/* Компактная сводка */}
        <div className="mt-5 flex items-center gap-4 text-center">
          <div>
            <div className="font-serif-title text-lg font-bold text-[#F6F2EA]">
              {metaState.unlockedLeaderIds.length}/{CONTENT_DB.leaders.length}
            </div>
            <div className="font-ui text-[8.5px] tracking-widest uppercase text-[#A39BAE]">
              Герои
            </div>
          </div>
          <div className="w-px h-6 bg-[#F6F2EA]/12" />
          <div>
            <div className="font-serif-title text-lg font-bold text-[#F6F2EA]">
              {metaState.discoveredEndingIds.length}/{Object.keys(CONTENT_DB.endings).length}
            </div>
            <div className="font-ui text-[8.5px] tracking-widest uppercase text-[#A39BAE]">
              Финалы
            </div>
          </div>
          <div className="w-px h-6 bg-[#F6F2EA]/12" />
          <div>
            <div className="font-serif-title text-lg font-bold text-[#E6B85C]">
              {totalVideos}
            </div>
            <div className="font-ui text-[8.5px] tracking-widest uppercase text-[#A39BAE]">
              Видео
            </div>
          </div>
          <div className="w-px h-6 bg-[#F6F2EA]/12" />
          <div>
            <div className="font-serif-title text-lg font-bold text-[#3EC98A]">
              {metaState.bestTurnRecord}
            </div>
            <div className="font-ui text-[8.5px] tracking-widest uppercase text-[#A39BAE]">
              Рекорд
            </div>
          </div>
        </div>
      </div>

      {/* Кнопки */}
      <div className="relative z-10 flex flex-col gap-2.5">
        {hasActiveRun && (
          <button
            type="button"
            onClick={continueSavedRun}
            className="reigns-btn w-full py-3.5 gold-shimmer text-[#141218] font-ui text-sm font-bold tracking-wider uppercase cursor-pointer"
          >
            Продолжить ({gameState?.capitalName} · мес. {gameState?.turn})
          </button>
        )}
        <button
          type="button"
          onClick={() => setScreen('leader_select')}
          className={`reigns-btn w-full py-3.5 font-ui text-sm font-bold tracking-wider uppercase cursor-pointer ${
            hasActiveRun
              ? 'bg-[#24202E] text-[#F6F2EA] border border-[#F6F2EA]/15'
              : 'gold-shimmer text-[#141218]'
          }`}
        >
          {hasActiveRun ? 'Новая партия' : 'Выбрать державу'}
        </button>
        <button
          type="button"
          onClick={() => setArchiveOpen(true)}
          className="reigns-btn w-full py-2.5 bg-transparent border border-[#F6F2EA]/12 text-[#A39BAE] hover:text-[#F6F2EA] font-ui text-xs font-semibold tracking-wider uppercase cursor-pointer"
        >
          Архив и кат-сцены ({totalVideos})
        </button>
      </div>
    </div>
  );
}
