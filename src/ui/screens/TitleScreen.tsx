import { useMemo } from 'react';
import { CONTENT_DB } from '../../content/decks';
import { SmallPixelIcon } from '../../pixel-art/icons';
import { AVAILABLE_CUTSCENES, useGameStore } from '../../store/useGameStore';
import { assetUrl } from '../../utils/assetUrl';

function BrassCornerStuds({ inset = 'inset-1.5' }: { inset?: string }) {
  return (
    <div className={`pointer-events-none absolute ${inset}`} aria-hidden="true">
      <span className="absolute top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_0_#F8E3A6,0_1px_1px_rgba(36,25,17,0.45)]" />
      <span className="absolute top-0 right-0 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_0_#F8E3A6,0_1px_1px_rgba(36,25,17,0.45)]" />
      <span className="absolute bottom-0 left-0 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_0_#F8E3A6,0_1px_1px_rgba(36,25,17,0.45)]" />
      <span className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full bg-[#B58B42] shadow-[inset_0_1px_0_#F8E3A6,0_1px_1px_rgba(36,25,17,0.45)]" />
    </div>
  );
}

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
        cls: '-rotate-[11deg] -translate-x-[54px] translate-y-2.5 z-0 opacity-95',
        delayMs: 0,
        isCenter: false
      },
      {
        ch: CONTENT_DB.characters[pick[1]],
        cls: 'rotate-0 translate-y-0 z-20 scale-[1.05]',
        delayMs: 110,
        isCenter: true
      },
      {
        ch: CONTENT_DB.characters[pick[2]],
        cls: 'rotate-[11deg] translate-x-[54px] translate-y-2.5 z-10 opacity-95',
        delayMs: 220,
        isCenter: false
      }
    ];
  }, []);

  const totalVideos = Object.keys(AVAILABLE_CUTSCENES).length;

  return (
    <div className="baize-felt bg-[#143B2D] flex-1 flex flex-col justify-between px-4 py-3.5 [@media(min-height:740px)]:py-5 relative overflow-hidden min-h-0">
      {/* Тёплый луч настольной латунной лампы сверху */}
      <div
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[320px] h-[200px] rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, #F5D991 0%, rgba(232,196,114,0.18) 45%, transparent 72%)'
        }}
        aria-hidden="true"
      />

      {/* Декоративная латунная нить по периметру стола */}
      <div
        className="pointer-events-none absolute inset-2 rounded-[20px] border border-[#E8C472]/16"
        aria-hidden="true"
      />

      {/* Верхняя полоса */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 px-2.5 py-1 rounded-full bg-[#2B1B12]/90 border border-[#B58B42]/55 shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
          <img
            src={assetUrl('icons/icon.svg')}
            alt=""
            aria-hidden="true"
            className="w-5 h-5 rounded-md border border-[#E8C472]/60 shadow-[0_1px_4px_rgba(0,0,0,0.45)] shrink-0"
          />
          <span className="font-ui text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#E8C472] truncate">
            Красная папка
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => playCutscene(AVAILABLE_CUTSCENES.intro)}
            className="h-8 px-2.5 rounded-full bg-[#2B1B12] border border-[#B58B42]/65 flex items-center gap-1.5 text-[#E8C472] font-ui text-[10px] font-bold tracking-wide cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.32)] hover:brightness-110 transition-all"
          >
            <SmallPixelIcon name="play" color="#E8C472" size={10} />
            <span>Интро</span>
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label="Переключить звук"
            className="w-8 h-8 rounded-full bg-[#2B1B12] border border-[#B58B42]/55 flex items-center justify-center text-[#F8F0DF] cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.32)] hover:brightness-110 transition-all"
          >
            <SmallPixelIcon
              name={settings.muted ? 'sound_off' : 'sound_on'}
              color={settings.muted ? '#C8D8CE' : '#E8C472'}
              size={14}
            />
          </button>
        </div>
      </div>

      {/* Веер карт в духе дипломатического Таро */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto py-1">
        <div className="relative w-full h-[clamp(178px,30dvh,228px)] flex items-center justify-center mb-3 [@media(min-height:740px)]:mb-5">
          {/* Мягкая тень стопки на сукне */}
          <div
            className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-[210px] h-[22px] rounded-full blur-md opacity-45"
            style={{ background: '#071811' }}
            aria-hidden="true"
          />

          {fanCards.map(({ ch, cls, delayMs, isCenter }) => (
            <div
              key={ch.id}
              className={`absolute ${cls}`}
            >
              <div
                className="fan-card-enter"
                style={{ animationDelay: `${delayMs}ms` }}
              >
                <div className={isCenter ? 'float-slow' : ''}>
                  <div className="w-[118px] [@media(min-height:740px)]:w-[130px] rounded-[14px] bg-[#FAF3E2] p-1.5 pb-1 border-[1.5px] border-[#B58B42] shadow-[0_14px_30px_rgba(5,18,13,0.62),inset_0_1px_0_#FFFFFF]">
                    <div className="relative aspect-[3/3.45] rounded-[9px] overflow-hidden border border-[#B58B42]/70 bg-[#241911]">
                      <img
                        src={ch.portraitUrl}
                        alt={ch.shortName}
                        className="w-full h-full object-cover object-top"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 rounded-[9px] border border-[#F8F0DF]/20"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-1 px-1 py-0.5 rounded-[6px] bg-[#EFE2C6] border border-[#B58B42]/45 flex items-center justify-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-[#B58B42] shrink-0" aria-hidden="true" />
                      <span className="font-ui text-[7.5px] font-bold uppercase tracking-[0.06em] text-[#241911] truncate">
                        {ch.shortName}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[#B58B42] shrink-0" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h1 className="font-serif-title text-[33px] [@media(min-height:740px)]:text-[38px] font-bold tracking-tight text-[#F8F0DF] leading-none drop-shadow-[0_3px_10px_rgba(6,20,14,0.65)]">
          Свайпократия
        </h1>
        <p className="mt-1.5 font-ui text-[10.5px] font-bold tracking-[0.24em] text-[#E8C472] uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
          6 держав · 12 героев · Мир
        </p>
        <p className="mt-2 font-body text-[12.5px] leading-snug [@media(min-height:740px)]:leading-relaxed text-[#C8D8CE] max-w-[296px]">
          Каждая партия начинается по-новому. Меняй законы, лови дипфейки и смотри, к чему
          приведут твои решения.
        </p>

        {/* Компактная пергаментная табличка сводки с латунными заклёпками */}
        <div
          className="parchment-panel relative mt-3.5 [@media(min-height:740px)]:mt-5 w-full max-w-[322px] rounded-[14px] border border-[#B58B42] px-3 py-2.5 shadow-[0_10px_24px_rgba(6,20,14,0.48),inset_0_1px_0_rgba(255,255,255,0.75)]"
          style={{
            background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)'
          }}
        >
          <BrassCornerStuds inset="inset-1.5" />
          <div className="grid grid-cols-4 items-center">
            <div className="px-1 border-r border-[#B58B42]/30">
              <div className="font-serif-title text-[17px] font-bold text-[#241911] leading-tight tabular-nums">
                {metaState.unlockedLeaderIds.length}/{CONTENT_DB.leaders.length}
              </div>
              <div className="font-ui text-[8px] font-bold tracking-[0.12em] uppercase text-[#5E4B39] mt-0.5">
                Герои
              </div>
            </div>
            <div className="px-1 border-r border-[#B58B42]/30">
              <div className="font-serif-title text-[17px] font-bold text-[#241911] leading-tight tabular-nums">
                {metaState.discoveredEndingIds.length}/{Object.keys(CONTENT_DB.endings).length}
              </div>
              <div className="font-ui text-[8px] font-bold tracking-[0.12em] uppercase text-[#5E4B39] mt-0.5">
                Финалы
              </div>
            </div>
            <div className="px-1 border-r border-[#B58B42]/30">
              <div className="font-serif-title text-[17px] font-bold text-[#8E631D] leading-tight tabular-nums">
                {totalVideos}
              </div>
              <div className="font-ui text-[8px] font-bold tracking-[0.12em] uppercase text-[#5E4B39] mt-0.5">
                Видео
              </div>
            </div>
            <div className="px-1">
              <div className="font-serif-title text-[17px] font-bold text-[#186E48] leading-tight tabular-nums">
                {metaState.bestTurnRecord}
              </div>
              <div className="font-ui text-[8px] font-bold tracking-[0.12em] uppercase text-[#5E4B39] mt-0.5">
                Рекорд
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Тактильные кнопки управления */}
      <div className="relative z-10 flex flex-col gap-2">
        {hasActiveRun && (
          <button
            type="button"
            onClick={continueSavedRun}
            className="reigns-btn brass-shimmer w-full py-3 [@media(min-height:740px)]:py-3.5 bg-[#D4A74A] text-[#241911] border border-[#7A571A] font-ui text-[13px] font-bold tracking-wider uppercase cursor-pointer shadow-[0_8px_20px_rgba(6,18,12,0.45),inset_0_1px_0_rgba(255,244,209,0.75)]"
          >
            Продолжить ({gameState?.capitalName} · мес. {gameState?.turn})
          </button>
        )}

        <button
          type="button"
          onClick={() => setScreen('leader_select')}
          className={`reigns-btn w-full py-3 [@media(min-height:740px)]:py-3.5 font-ui text-[13px] font-bold tracking-wider uppercase cursor-pointer ${
            hasActiveRun
              ? 'parchment-panel bg-[#F5EBD4] text-[#241911] border-[1.5px] border-[#B58B42] shadow-[0_6px_16px_rgba(6,18,12,0.38),inset_0_1px_0_rgba(255,255,255,0.85)]'
              : 'brass-shimmer bg-[#D4A74A] text-[#241911] border border-[#7A571A] shadow-[0_8px_20px_rgba(6,18,12,0.45),inset_0_1px_0_rgba(255,244,209,0.75)]'
          }`}
          style={
            hasActiveRun
              ? { background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)' }
              : undefined
          }
        >
          {hasActiveRun ? 'Новая партия' : 'Выбрать державу'}
        </button>

        <button
          type="button"
          onClick={() => setArchiveOpen(true)}
          className="reigns-btn w-full py-2.5 bg-[#2B1B12]/92 border border-[#B58B42]/55 text-[#F8F0DF] hover:text-[#E8C472] hover:border-[#E8C472]/80 font-ui text-[11.5px] font-semibold tracking-wider uppercase cursor-pointer shadow-[0_6px_16px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(232,196,114,0.18)]"
        >
          Архив и кат-сцены ({totalVideos})
        </button>
      </div>
    </div>
  );
}
