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
  const worldTags = (gameState.worldTags ?? [])
    .filter((t) => t.label !== gameState.capitalName.toUpperCase())
    .slice(0, 2);

  return (
    <div
      className="relative z-10 shrink-0"
      style={{
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.34)'
      }}
    >
      {/* Верхняя полоса из тёмного ореха: портрет лидера, дата, столица, латунные кнопки */}
      <div
        className="min-h-[42px] py-1 px-2.5 flex items-center justify-between gap-2 border-y border-[#C69B4B]/55"
        style={{
          background: 'linear-gradient(180deg, #3C2618 0%, #24160D 100%)',
          boxShadow: 'inset 0 1px 0 rgba(230, 198, 122, 0.22)'
        }}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          {leaderChar && (
            <img
              src={leaderChar.portraitUrl}
              alt={leaderChar.shortName}
              className="w-[26px] h-[26px] rounded-full object-cover object-top border-[1.5px] border-[#D9B66B] shrink-0 shadow-[0_1px_4px_rgba(0,0,0,0.55)]"
            />
          )}
          <div className="truncate leading-none flex items-center gap-1 min-w-0">
            <span className="font-ui text-[10.5px] font-bold text-[#F8F0DF] shrink-0">
              {dateLabel}
            </span>
            <span className="text-[#C69B4B] shrink-0">·</span>
            <span
              className={`font-ui text-[10px] font-semibold truncate ${
                isRenamed ? 'text-[#F0D284]' : 'text-[#D9C7A8]'
              }`}
            >
              {gameState.capitalName}
            </span>
            {worldTags.map((wt) => (
              <span
                key={wt.tag}
                className="hidden sm:inline-block px-1.5 py-0.5 rounded-full bg-[#C69B4B]/18 border border-[#C69B4B]/45 font-ui text-[8px] font-bold tracking-wider text-[#F0D284] shrink-0"
              >
                {wt.label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {firstTrait && (
            <span
              className="hidden sm:inline-block font-ui text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full border border-[#C69B4B]/55 bg-[#2B1B11] text-[#F0D284]"
            >
              {firstTrait.badge}
            </span>
          )}
          <span
            className="font-ui text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full border border-[#C69B4B]/55 bg-[#1D120B] text-[#F0D284]"
            title={chapter?.name}
          >
            Гл.{chapter?.order ?? 1}
          </span>
          <button
            type="button"
            onClick={() => setWorldMapOpen(true)}
            aria-label="Карта региона"
            title="Карта региона и соседей"
            className="relative w-9 h-9 rounded-full flex items-center justify-center border border-[#C69B4B]/75 hover:brightness-115 active:scale-95 transition-transform cursor-pointer"
            style={{
              background: 'linear-gradient(180deg, #513521 0%, #2D1C11 100%)',
              boxShadow: 'inset 0 1px 0 rgba(248, 240, 223, 0.25), 0 2px 5px rgba(0,0,0,0.45)'
            }}
          >
            <SmallPixelIcon name="map" color="#F0D284" size={15} />
            {gameState.warTheater && (
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#C83537] border border-[#F8F0DF] danger-pulse" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label="Звук"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-[#C69B4B]/75 hover:brightness-115 active:scale-95 transition-transform cursor-pointer"
            style={{
              background: 'linear-gradient(180deg, #513521 0%, #2D1C11 100%)',
              boxShadow: 'inset 0 1px 0 rgba(248, 240, 223, 0.25), 0 2px 5px rgba(0,0,0,0.45)'
            }}
          >
            <SmallPixelIcon
              name={settings.muted ? 'sound_off' : 'sound_on'}
              color={settings.muted ? '#E9A39F' : '#F8F0DF'}
              size={15}
            />
          </button>
          <button
            type="button"
            onClick={() => setArchiveOpen(true)}
            aria-label="Архив и меню"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-[#C69B4B]/75 hover:brightness-115 active:scale-95 transition-transform cursor-pointer"
            style={{
              background: 'linear-gradient(180deg, #513521 0%, #2D1C11 100%)',
              boxShadow: 'inset 0 1px 0 rgba(248, 240, 223, 0.25), 0 2px 5px rgba(0,0,0,0.45)'
            }}
          >
            <SmallPixelIcon name="menu" color="#F8F0DF" size={15} />
          </button>
        </div>
      </div>

      {/* Бегущая строка сводки на состаренном пергаменте с чёткими эспрессо-чернилами */}
      <div
        className="h-[22px] flex items-center overflow-hidden border-b border-[#B58B42]/75"
        style={{
          background: 'linear-gradient(180deg, #F5EBCE 0%, #E7D6B4 100%)'
        }}
      >
        <span
          className="px-2.5 h-full flex items-center shrink-0 font-ui text-[8.5px] font-extrabold tracking-[0.14em] uppercase border-r border-[#8E631D]/55 text-[#FBF4E5]"
          style={{
            background: gameState.activeCrisis
              ? 'linear-gradient(180deg, #B53637 0%, #862122 100%)'
              : gameState.electionActive
                ? 'linear-gradient(180deg, #218257 0%, #165B3C 100%)'
                : 'linear-gradient(180deg, #A37628 0%, #7C5619 100%)'
          }}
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
              'linear-gradient(90deg, transparent 0, #000 10px, #000 calc(100% - 12px), transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0, #000 10px, #000 calc(100% - 12px), transparent 100%)'
          }}
        >
          <div className="ticker-track font-body text-[10.5px] font-medium text-[#241911]">
            <span className="pr-12">{combined}</span>
            <span className="pr-12">{combined}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
