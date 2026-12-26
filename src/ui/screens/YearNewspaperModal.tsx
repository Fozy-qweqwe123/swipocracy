import { useEffect } from 'react';
import { REPUTATION_TRAITS } from '../../content/reputation';
import type { YearlyReport } from '../../engine/types';

export interface YearNewspaperModalProps {
  report: YearlyReport | null;
  capitalName: string;
  nationName?: string | null;
  straitController: 'player' | 'enemy' | 'neutral';
  onClose: () => void;
}

const STRAIT_STATUS_META: Record<
  'player' | 'enemy' | 'neutral',
  { label: string; color: string; bg: string; border: string }
> = {
  player: {
    label: 'Наш',
    color: '#3EC98A',
    bg: 'rgba(62, 201, 138, 0.12)',
    border: 'rgba(62, 201, 138, 0.35)'
  },
  enemy: {
    label: 'Под контролем соперника',
    color: '#E5536A',
    bg: 'rgba(229, 83, 106, 0.12)',
    border: 'rgba(229, 83, 106, 0.35)'
  },
  neutral: {
    label: 'Спорный',
    color: '#E88D5C',
    bg: 'rgba(232, 141, 92, 0.12)',
    border: 'rgba(232, 141, 92, 0.35)'
  }
};

export function YearNewspaperModal({
  report,
  capitalName,
  nationName,
  straitController,
  onClose
}: YearNewspaperModalProps) {
  useEffect(() => {
    if (!report) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [report, onClose]);

  if (!report) return null;

  const masthead = `ВЕСТНИК ${(capitalName || 'СТОЛИЦЫ').toUpperCase()}`;
  const highlights = report.highlights.slice(0, 4);
  const straitMeta = STRAIT_STATUS_META[straitController];
  const traits = report.traits
    .map((id) => REPUTATION_TRAITS[id])
    .filter((t) => Boolean(t));

  return (
    <div
      className="absolute inset-0 z-50 bg-[#0E0C12]/90 backdrop-blur-md p-4 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Вестник ${capitalName}: итоги ${report.year} года`}
    >
      <article className="reigns-panel w-full max-w-[348px] max-h-full overflow-y-auto no-scrollbar border border-[#E6B85C]/35 bg-gradient-to-b from-[#231E2D] via-[#1B1723] to-[#141218] shadow-[0_24px_64px_rgba(0,0,0,0.75)] px-4 py-4 flex flex-col gap-3">
        {/* Шапка газеты */}
        <header className="flex flex-col items-center text-center min-w-0">
          <div className="w-full flex items-center justify-between text-[9px] font-ui uppercase tracking-[0.16em] text-[#A39BAE] pb-1.5 border-b border-[#E6B85C]/25">
            <span>Экстренный выпуск</span>
            <span>№ {report.year}</span>
          </div>

          <h1 className="font-serif-title text-[20px] sm:text-[22px] font-bold tracking-[0.06em] text-[#E6B85C] leading-tight mt-2 break-words w-full">
            {masthead}
          </h1>

          <div className="w-full mt-1.5 py-1 border-y border-[#E6B85C]/30 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[10px] font-ui font-semibold tracking-[0.18em] uppercase text-[#F6F2EA]/90">
            <span>ИТОГИ {report.year} ГОДА</span>
            {nationName && (
              <>
                <span className="text-[#E6B85C]/60" aria-hidden="true">
                  •
                </span>
                <span className="text-[#A39BAE] tracking-[0.1em] truncate max-w-[165px]">
                  {nationName}
                </span>
              </>
            )}
          </div>
        </header>

        {/* Главный заголовок */}
        <section className="rounded-xl bg-[#141218]/75 border border-[#F6F2EA]/10 px-3 py-2.5 text-center">
          <h2 className="font-serif-title text-[17px] font-bold text-[#F6F2EA] leading-snug break-words">
            {report.headline}
          </h2>
        </section>

        {/* Статусы пролива и войны */}
        <section className="grid grid-cols-2 gap-2">
          <div
            className="rounded-xl px-2.5 py-2 border min-w-0"
            style={{ backgroundColor: straitMeta.bg, borderColor: straitMeta.border }}
          >
            <div className="font-ui text-[9px] uppercase tracking-[0.14em] text-[#A39BAE]">
              Пролив
            </div>
            <div
              className="font-ui text-[11px] font-semibold leading-tight mt-0.5 break-words"
              style={{ color: straitMeta.color }}
            >
              {straitMeta.label}
            </div>
          </div>

          <div
            className="rounded-xl px-2.5 py-2 border min-w-0"
            style={{
              backgroundColor: report.warsActive
                ? 'rgba(229, 83, 106, 0.12)'
                : 'rgba(75, 191, 224, 0.12)',
              borderColor: report.warsActive
                ? 'rgba(229, 83, 106, 0.35)'
                : 'rgba(75, 191, 224, 0.35)'
            }}
          >
            <div className="font-ui text-[9px] uppercase tracking-[0.14em] text-[#A39BAE]">
              Границы
            </div>
            <div
              className="font-ui text-[11px] font-semibold leading-tight mt-0.5 break-words"
              style={{ color: report.warsActive ? '#E5536A' : '#4BBFE0' }}
            >
              {report.warsActive ? 'Идут бои' : 'Мирное небо'}
            </div>
          </div>
        </section>

        {/* Ключевые события года */}
        <section className="flex flex-col gap-1.5 border-t border-[#F6F2EA]/10 pt-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#E6B85C]">
              Хроника года
            </span>
            <span className="font-ui text-[9.5px] text-[#A39BAE] tabular-nums">
              Территории: {report.territoriesCount}
            </span>
          </div>

          {highlights.length > 0 ? (
            <ul className="flex flex-col gap-1.5">
              {highlights.map((item, idx) => (
                <li
                  key={`${report.year}-hl-${idx}`}
                  className="flex items-start gap-2 font-body text-[12px] leading-snug text-[#F6F2EA]/90 min-w-0"
                >
                  <span
                    className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#E6B85C] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="break-words">{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-body text-[12px] leading-snug text-[#A39BAE] italic">
              Спокойный год без потрясений: аппарат держал курс и укреплял резервы.
            </p>
          )}
        </section>

        {/* Бейджи репутационных черт */}
        {traits.length > 0 && (
          <section className="flex flex-col gap-1.5 border-t border-[#F6F2EA]/10 pt-2.5">
            <div className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#A39BAE]">
              Репутация правителя
            </div>
            <div className="flex flex-wrap gap-1.5">
              {traits.map((trait) => (
                <span
                  key={trait.id}
                  title={trait.description}
                  className="inline-flex items-center px-2 py-0.5 rounded-full font-ui text-[9.5px] font-bold tracking-[0.12em] uppercase border"
                  style={{
                    color: trait.accentHex,
                    backgroundColor: `${trait.accentHex}1F`,
                    borderColor: `${trait.accentHex}55`
                  }}
                >
                  {trait.badge}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Бонусная плашка */}
        {report.bonusText && (
          <section className="rounded-xl bg-[#E6B85C]/12 border border-[#E6B85C]/40 px-3 py-2 flex items-start gap-2">
            <span
              className="mt-[2px] text-[#E6B85C] font-ui text-[11px] font-bold shrink-0"
              aria-hidden="true"
            >
              ✦
            </span>
            <p className="font-body text-[11.5px] font-medium leading-snug text-[#F6F2EA] break-words">
              {report.bonusText}
            </p>
          </section>
        )}

        {/* Кнопка перехода в новый год */}
        <button
          type="button"
          onClick={onClose}
          className="reigns-btn gold-shimmer w-full mt-1 py-3 px-4 text-[#141218] font-ui text-[12px] font-bold tracking-[0.14em] uppercase cursor-pointer"
        >
          В новый год →
        </button>
      </article>
    </div>
  );
}
