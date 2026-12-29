import { useEffect } from 'react';
import { CONTENT_DB } from '../../content/decks';

export interface AllySaveData {
  characterId: string;
  headline: string;
  id: number;
}

export interface AllySaveOverlayProps {
  save: AllySaveData | null;
  onDismiss: () => void;
}

export function AllySaveOverlay({ save, onDismiss }: AllySaveOverlayProps) {
  useEffect(() => {
    if (!save) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onDismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [save, onDismiss]);

  if (!save) return null;

  const rescuer = CONTENT_DB.characters[save.characterId];
  const portraitUrl = rescuer?.portraitUrl;
  const displayName = rescuer?.name ?? 'Верный союзник';
  const roleLabel = rescuer?.role;
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div
      key={save.id}
      role="dialog"
      aria-modal="true"
      aria-label={`Спасение союзника: ${displayName}`}
      onClick={onDismiss}
      className="modal-enter absolute inset-0 z-50 flex items-center justify-center p-5 bg-[#0D0A12]/90 backdrop-blur-md cursor-pointer select-none overflow-hidden"
    >
      {/* Мягкое золотое сияние за карточкой */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(230,184,92,0.22) 0%, rgba(230,184,92,0.06) 34%, rgba(13,10,18,0) 70%)'
        }}
      />

      {/* Внутренняя тонкая рамка таро */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 rounded-3xl border border-[#E6B85C]/25"
      />

      {/* Основная карта спасения */}
      <div className="relative z-10 w-full max-w-[312px] reigns-panel px-5 py-6 text-center border-[#E6B85C]/45 shadow-[0_24px_60px_rgba(0,0,0,0.75),0_0_36px_rgba(230,184,92,0.16)] flex flex-col items-center gap-3.5">
        {/* Угловые золотые ромбики */}
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-2.5 w-1.5 h-1.5 rotate-45 bg-[#E6B85C]/65"
        />
        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rotate-45 bg-[#E6B85C]/65"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 left-2.5 w-1.5 h-1.5 rotate-45 bg-[#E6B85C]/65"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 w-1.5 h-1.5 rotate-45 bg-[#E6B85C]/65"
        />

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-2 w-full">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E6B85C]/60" />
          <span className="font-ui text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#E6B85C] whitespace-nowrap">
            Спасение союзника
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E6B85C]/60" />
        </div>

        {/* Портрет в сияющей золотой оправе */}
        <div className="relative mt-0.5">
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-full blur-md opacity-60"
            style={{
              background:
                'radial-gradient(circle, rgba(230,184,92,0.65) 0%, rgba(230,184,92,0) 70%)'
            }}
          />
          <div className="relative w-28 h-28 rounded-full p-[3px] gold-shimmer shadow-[0_10px_28px_rgba(0,0,0,0.65)]">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#181520] border border-[#141218] flex items-center justify-center">
              {portraitUrl ? (
                <img
                  src={portraitUrl}
                  alt={displayName}
                  draggable={false}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <span className="font-serif-title text-4xl font-bold text-[#E6B85C]">
                  {initial}
                </span>
              )}
            </div>
          </div>
          {/* Нижняя золотая звезда на оправе */}
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#191620] border border-[#E6B85C]/80 flex items-center justify-center text-[9px] text-[#FFF1C2] shadow-[0_2px_10px_rgba(230,184,92,0.45)]"
          >
            ✦
          </span>
        </div>

        {/* Имя и роль */}
        <div className="space-y-0.5 min-w-0 max-w-full pt-1">
          <h2 className="font-serif-title text-xl font-bold text-[#F6F2EA] leading-tight">
            {displayName}
          </h2>
          {roleLabel && (
            <p className="font-ui text-[9.5px] uppercase tracking-[0.14em] text-[#E6B85C]/80 truncate">
              {roleLabel}
            </p>
          )}
        </div>

        {/* Драматический заголовок спасения */}
        <div className="w-full rounded-xl bg-[#141218]/75 border border-[#E6B85C]/24 px-3.5 py-2.5">
          <p className="font-body text-[12.5px] text-[#F1EAE0] leading-snug">
            {save.headline}
          </p>
        </div>

        {/* Подсказка */}
        <p className="font-ui text-[9.5px] tracking-[0.12em] uppercase text-[#A39BAE] pt-1">
          Нажми, чтобы продолжить
        </p>
      </div>
    </div>
  );
}
