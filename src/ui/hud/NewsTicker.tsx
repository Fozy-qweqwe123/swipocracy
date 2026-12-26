import { CONTENT_DB } from '../../content/decks';
import { REPUTATION_TRAITS } from '../../content/reputation';
import type { GameState } from '../../engine/types';
import { SmallPixelIcon } from '../../pixel-art/icons';
import { useGameStore } from '../../store/useGameStore';

interface NewsTickerProps {
  gameState: GameState;
}

const MONTH_NAMES = [
  'Янв',
  'Фев',
  'Мар',
  'Апр',
  'Май',
  'Июн',
  'Июл',
  'Авг',
  'Сен',
  'Окт',
  'Ноя',
  'Дек'
];

export function NewsTicker({ gameState }: NewsTickerProps) {
  const { settings, toggleMute, setArchiveOpen, setWorldMapOpen } = useGameStore();
  const leaderChar = CONTENT_DB.characters[gameState.leaderId];
  const chapter = CONTENT_DB.chapters.find((c) => c.id === gameState.chapterId);
  const firstTrait = gameState.activeTraits?.[0]
    ? REPUTATION_TRAITS[gameState.activeTraits[0]]
    : null;

  const monthIdx = (gameState.turn - 1) % 12;
  const year = 2025 + Math.floor((gameState.turn - 1) / 12);
  const dateLabel = `${MONTH_NAMES[monthIdx]} ${year}`;

  const echoTexts = gameState.delayedEvents.map((ev) => {
    const left = Math.max(1, ev.triggerTurn - gameState.turn);
    const stage = ev.tickerStages[0] ?? 'Назревает последствие';
    return `${stage} (через ${left} мес.)`;
  });
  const feedTexts = gameState.newsFeed.slice(0, 3).map((n) => n.headline);
  const combined =
    [...echoTexts, ...feedTexts].join('   •   ') || 'В республике пока спокойно…';

  const defaultCapitalName =
    CONTENT_DB.nations.find((n) => n.id === gameState.nationId)?.capitalName ?? 'Медиана';
  const isRenamed = gameState.capitalName !== defaultCapitalName;
  const worldTags = (gameState.worldTags ?? []).filter((t) => t.label !== gameState.capitalName.toUpperCase()).slice(0, 2);

  return (
    <div className="relative z-10 shrink-0 bg-[#18151F]/90 border-b border-[#F6F2EA]/8">
      {/* Верхняя строка: столица, дата, кнопки */}
      <div className="min-h-[44px] py-1 px-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          {leaderChar && (
            <img
              src={leaderChar.portraitUrl}
              alt={leaderChar.shortName}
              className="w-6 h-6 rounded-full object-cover object-top border border-[#E6B85C]/50 shrink-0"
            />
          )}
          <div className="truncate leading-none flex items-center gap-1 min-w-0">
            <span className="font-ui text-[11px] font-semibold text-[#F6F2EA] shrink-0">
              {dateLabel}
            </span>
            <span className="text-[#A39BAE] shrink-0">·</span>
            <span
              className={`font-ui text-[10px] font-semibold truncate ${
                isRenamed ? 'text-[#E6B85C]' : 'text-[#A39BAE]'
              }`}
            >
              {gameState.capitalName}
            </span>
            {worldTags.map((wt) => (
              <span
                key={wt.tag}
                className="hidden sm:inline-block px-1.5 py-0.5 rounded-full bg-[#E6B85C]/12 border border-[#E6B85C]/35 font-ui text-[8px] font-bold tracking-wider text-[#E6B85C] shrink-0"
              >
                {wt.label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {firstTrait && (
            <span
              className="hidden sm:inline-block font-ui text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full border"
              style={{
                color: firstTrait.accentHex,
                borderColor: `${firstTrait.accentHex}66`,
                backgroundColor: `${firstTrait.accentHex}18`
              }}
            >
              {firstTrait.badge}
            </span>
          )}
          <span
            className="font-ui text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full border border-[#F6F2EA]/12 bg-[#141218]/60"
            style={{ color: chapter?.themeAccentHex ?? '#E6B85C' }}
          >
            Гл.{chapter?.order ?? 1}
          </span>
          <button
            type="button"
            onClick={() => setWorldMapOpen(true)}
            aria-label="Карта региона"
            title="Карта региона и соседей"
            className="relative w-9 h-9 rounded-full flex items-center justify-center bg-[#262230] border border-[#E6B85C]/25 text-[#E6B85C] hover:brightness-110 active:scale-95 transition-transform cursor-pointer"
          >
            <SmallPixelIcon name="map" color="#E6B85C" size={15} />
            {gameState.warTheater && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#E5536A] danger-pulse" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label="Звук"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#262230] text-[#F6F2EA] hover:brightness-110 active:scale-95 transition-transform cursor-pointer"
          >
            <SmallPixelIcon name={settings.muted ? 'sound_off' : 'sound_on'} size={15} />
          </button>
          <button
            type="button"
            onClick={() => setArchiveOpen(true)}
            aria-label="Архив и меню"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#262230] text-[#F6F2EA] hover:brightness-110 active:scale-95 transition-transform cursor-pointer"
          >
            <SmallPixelIcon name="menu" size={15} />
          </button>
        </div>
      </div>

      {/* Мягкая бегущая строка событий и эхо */}
      <div className="h-6 flex items-center overflow-hidden bg-[#121017]/80 border-t border-[#F6F2EA]/5">
        <span
          className={`px-2.5 h-full flex items-center shrink-0 font-ui text-[9px] font-bold tracking-widest uppercase border-r border-[#F6F2EA]/10 ${
            gameState.activeCrisis
              ? 'text-[#FF889A] bg-[#2B151D]'
              : gameState.electionActive
                ? 'text-[#3EC98A] bg-[#14251F]'
                : 'text-[#E6B85C] bg-[#1D1926]'
          }`}
        >
          {gameState.activeCrisis
            ? 'КРИЗИС'
            : gameState.electionActive
              ? 'ВЫБОРЫ'
              : 'СВОДКА'}
        </span>
        <div
          className="flex-1 overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(90deg, transparent 0, #000 12px, #000 calc(100% - 14px), transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0, #000 12px, #000 calc(100% - 14px), transparent 100%)'
          }}
        >
          <div className="ticker-track font-body text-[11px] text-[#E6DFD3]/85">
            <span className="pr-12">{combined}</span>
            <span className="pr-12">{combined}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
