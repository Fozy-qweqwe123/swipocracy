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
    color: '#186E48',
    bg: 'rgba(24, 110, 72, 0.1)',
    border: 'rgba(24, 110, 72, 0.45)'
  },
  enemy: {
    label: 'Под контролем соперника',
    color: '#9E2A2B',
    bg: 'rgba(158, 42, 43, 0.1)',
    border: 'rgba(158, 42, 43, 0.45)'
  },
  neutral: {
    label: 'Спорный',
    color: '#8E631D',
    bg: 'rgba(181, 139, 66, 0.14)',
    border: 'rgba(142, 99, 29, 0.48)'
  }
};

function toNewspaperInk(hex: string): string {
  const map: Record<string, string> = {
    '#E6B85C': '#8E631D',
    '#3EC98A': '#186E48',
    '#4BBFE0': '#1D5F8F',
    '#E5536A': '#9E2A2B',
    '#B48CE8': '#643B94',
    '#E88D5C': '#9B4A1B'
  };
  return map[hex.toUpperCase()] ?? '#5E4B39';
}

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

  const masthead = `ВЕСТНИК ${(capitalName || 'МЕДИАНЫ').toUpperCase()}`;
  const highlights = report.highlights.slice(0, 4);
  const straitMeta = STRAIT_STATUS_META[straitController];
  const traits = report.traits
    .map((id) => REPUTATION_TRAITS[id])
    .filter((t) => Boolean(t));

  return (
    <div
      className="modal-enter absolute inset-0 z-50 bg-[#1B120C]/82 backdrop-blur-sm p-3.5 sm:p-4 flex items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`Вестник ${capitalName}: итоги ${report.year} года`}
    >
      <article
        className="parchment-panel w-full max-w-[348px] max-h-full overflow-y-auto no-scrollbar rounded-[18px] border-2 px-4 py-4 flex flex-col gap-3 shadow-[0_26px_64px_rgba(0,0,0,0.68),inset_0_0_0_3px_rgba(251,244,229,0.75),inset_0_0_0_4px_rgba(181,139,66,0.45)]"
        style={{
          background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
          borderColor: '#B58B42'
        }}
      >
        {/* Типографская шапка газеты */}
        <header className="flex flex-col items-center text-center min-w-0">
          <div className="w-full flex items-center justify-between text-[9px] font-ui font-bold uppercase tracking-[0.14em] text-[#5E4B39] pb-1.5 border-b border-[#241911]/35">
            <span>Экстренный выпуск</span>
            <span className="tabular-nums">№ {report.year}</span>
          </div>

          <h1 className="font-serif-title text-[20px] sm:text-[22px] font-black tracking-[0.05em] text-[#241911] leading-tight mt-2 break-words w-full">
            {masthead}
          </h1>

          <div className="w-full mt-1.5 py-1 border-y-2 border-double border-[#241911]/65 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[9.5px] font-ui font-bold tracking-[0.16em] uppercase text-[#5E4B39]">
            <span>ИТОГИ {report.year} ГОДА</span>
            {nationName && (
              <>
                <span className="text-[#9E2A2B]" aria-hidden="true">
                  ◆
                </span>
                <span className="text-[#8E631D] tracking-[0.1em] truncate max-w-[165px]">
                  {nationName}
                </span>
              </>
            )}
          </div>
        </header>

        {/* Главная полоса */}
        <section className="rounded-lg bg-[#E7D8BA]/65 border-y border-[#241911]/30 px-3 py-2.5 text-center">
          <h2 className="font-serif-title text-[17px] font-bold text-[#241911] leading-snug break-words">
            {report.headline}
          </h2>
        </section>

        {/* Сургучные штампы пролива и границ */}
        <section className="grid grid-cols-2 gap-2">
          <div
            className="rounded-xl px-2.5 py-2 border min-w-0 relative overflow-hidden"
            style={{ backgroundColor: straitMeta.bg, borderColor: straitMeta.border }}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-ui text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#5E4B39]">
                Пролив
              </span>
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/40 shadow-[inset_0_1px_2px_rgba(0,0,0,0.3)]"
                style={{ backgroundColor: straitMeta.color }}
              />
            </div>
            <div
              className="font-ui text-[10.5px] font-bold leading-tight mt-0.5 break-words"
              style={{ color: straitMeta.color }}
            >
              {straitMeta.label}
            </div>
          </div>

          <div
            className="rounded-xl px-2.5 py-2 border min-w-0 relative overflow-hidden"
            style={{
              backgroundColor: report.warsActive
                ? 'rgba(158, 42, 43, 0.1)'
                : 'rgba(29, 95, 143, 0.1)',
              borderColor: report.warsActive
                ? 'rgba(158, 42, 43, 0.45)'
                : 'rgba(29, 95, 143, 0.45)'
            }}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-ui text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#5E4B39]">
                Границы
              </span>
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/40 shadow-[inset_0_1px_2px_rgba(0,0,0,0.3)]"
                style={{ backgroundColor: report.warsActive ? '#9E2A2B' : '#1D5F8F' }}
              />
            </div>
            <div
              className="font-ui text-[10.5px] font-bold leading-tight mt-0.5 break-words"
              style={{ color: report.warsActive ? '#9E2A2B' : '#1D5F8F' }}
            >
              {report.warsActive ? 'Идут бои' : 'Мирное небо'}
            </div>
          </div>
        </section>

        {/* Хроника года */}
        <section className="flex flex-col gap-1.5 border-t border-[#241911]/25 pt-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-ui text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#8E631D]">
              Хроника года
            </span>
            <span className="font-ui text-[9.5px] font-semibold text-[#5E4B39] tabular-nums">
              Территории: {report.territoriesCount}
            </span>
          </div>

          {highlights.length > 0 ? (
            <ul className="flex flex-col gap-1.5">
              {highlights.map((item, idx) => (
                <li
                  key={`${report.year}-hl-${idx}`}
                  className="flex items-start gap-2 font-body text-[12px] leading-snug text-[#241911] min-w-0"
                >
                  <span
                    className="mt-[6px] w-1.5 h-1.5 rotate-45 bg-[#8E631D] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="break-words">{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-body text-[12px] leading-snug text-[#5E4B39] italic">
              Спокойный год без потрясений: аппарат держал курс и укреплял резервы.
            </p>
          )}
        </section>

        {/* Черты репутации */}
        {traits.length > 0 && (
          <section className="flex flex-col gap-1.5 border-t border-[#241911]/25 pt-2.5">
            <div className="font-ui text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#5E4B39]">
              Репутация правителя
            </div>
            <div className="flex flex-wrap gap-1.5">
              {traits.map((trait) => {
                const ink = toNewspaperInk(trait.accentHex);
                return (
                  <span
                    key={trait.id}
                    title={trait.description}
                    className="inline-flex items-center px-2 py-0.5 rounded-full font-ui text-[9.5px] font-bold tracking-[0.1em] uppercase border"
                    style={{
                      color: ink,
                      backgroundColor: `${ink}16`,
                      borderColor: `${ink}55`
                    }}
                  >
                    {trait.badge}
                  </span>
                );
              })}
            </div>
          </section>
        )}

        {/* Латунная лента бонуса */}
        {report.bonusText && (
          <section
            className="rounded-xl border px-3 py-2 flex items-start gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
            style={{
              background: 'linear-gradient(180deg, #F5E2B3 0%, #E7CA82 100%)',
              borderColor: '#B58B42'
            }}
          >
            <span
              className="mt-[2px] text-[#8E631D] font-ui text-[11px] font-bold shrink-0"
              aria-hidden="true"
            >
              ✦
            </span>
            <p className="font-body text-[11.5px] font-semibold leading-snug text-[#241911] break-words">
              {report.bonusText}
            </p>
          </section>
        )}

        {/* Переливающаяся латунная кнопка */}
        <button
          type="button"
          onClick={onClose}
          className="reigns-btn gold-shimmer w-full mt-1 py-3 px-4 border border-[#8E631D] text-[#241911] font-ui text-[12px] font-extrabold tracking-[0.14em] uppercase cursor-pointer shadow-[0_6px_18px_rgba(36,25,17,0.3)]"
        >
          В новый год →
        </button>
      </article>
    </div>
  );
}
