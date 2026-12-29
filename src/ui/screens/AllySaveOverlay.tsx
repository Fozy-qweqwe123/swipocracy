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
      className="modal-enter absolute inset-0 z-50 flex items-center justify-center p-5 bg-[#150E09]/84 backdrop-blur-md cursor-pointer select-none overflow-hidden"
    >
      {/* Тёплое латунное сияние поверх сукна */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(230,184,92,0.28) 0%, rgba(181,139,66,0.08) 36%, rgba(21,14,9,0) 72%)'
        }}
      />

      {/* Деликатная внешняя рамка */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 rounded-3xl border border-[#B58B42]/35"
      />

      {/* Свиток-прокламация из архивного пергамента */}
      <div
        className="parchment-panel relative z-10 w-full max-w-[316px] rounded-[20px] border-2 px-5 py-6 text-center flex flex-col items-center gap-3.5 shadow-[0_26px_64px_rgba(0,0,0,0.68),0_0_40px_rgba(230,184,92,0.22),inset_0_0_0_3px_rgba(251,244,229,0.7),inset_0_0_0_4px_rgba(181,139,66,0.45)]"
        style={{
          background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
          borderColor: '#B58B42'
        }}
      >
        {/* 4 латунные заклёпки по углам */}
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-2.5 w-2.5 h-2.5 rounded-full border border-[#735116] shadow-[0_1px_2px_rgba(36,25,17,0.35),inset_0_1px_1px_rgba(255,244,200,0.85)]"
          style={{ background: 'radial-gradient(circle at 35% 30%, #F5DA8D, #B58B42)' }}
        />
        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full border border-[#735116] shadow-[0_1px_2px_rgba(36,25,17,0.35),inset_0_1px_1px_rgba(255,244,200,0.85)]"
          style={{ background: 'radial-gradient(circle at 35% 30%, #F5DA8D, #B58B42)' }}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 rounded-full border border-[#735116] shadow-[0_1px_2px_rgba(36,25,17,0.35),inset_0_1px_1px_rgba(255,244,200,0.85)]"
          style={{ background: 'radial-gradient(circle at 35% 30%, #F5DA8D, #B58B42)' }}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 rounded-full border border-[#735116] shadow-[0_1px_2px_rgba(36,25,17,0.35),inset_0_1px_1px_rgba(255,244,200,0.85)]"
          style={{ background: 'radial-gradient(circle at 35% 30%, #F5DA8D, #B58B42)' }}
        />

        {/* Багровая сургучная печать с анимацией */}
        <div
          aria-hidden="true"
          className="wax-stamp-slam absolute -top-4 -right-3 w-12 h-12 rounded-full flex items-center justify-center border-2 border-[#6E1B1C] shadow-[0_6px_14px_rgba(36,25,17,0.45),inset_0_2px_4px_rgba(255,190,190,0.28)]"
          style={{
            background:
              'radial-gradient(circle at 35% 32%, #C23C3D 0%, #9E2A2B 58%, #6D191A 100%)'
          }}
        >
          <div className="w-8 h-8 rounded-full border border-[#F6DEC0]/45 flex items-center justify-center text-[#FBF4E5] font-serif-title text-[13px] font-bold">
            ✦
          </div>
        </div>

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-2 w-full px-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B58B42]" />
          <span className="font-ui text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#8E631D] whitespace-nowrap">
            Спасение союзника
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B58B42]" />
        </div>

        {/* Портрет в сияющей латунной оправе */}
        <div className="relative mt-0.5">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-full blur-md opacity-70"
            style={{
              background:
                'radial-gradient(circle, rgba(230,184,92,0.75) 0%, rgba(181,139,66,0.25) 45%, rgba(230,184,92,0) 75%)'
            }}
          />
          <div className="relative w-28 h-28 rounded-full p-[4px] gold-shimmer border border-[#8E631D] shadow-[0_10px_28px_rgba(36,25,17,0.42)]">
            <div className="w-full h-full rounded-full p-[2px] bg-[#FBF4E5]">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#E7D8BA] border border-[#B58B42]/70 flex items-center justify-center">
                {portraitUrl ? (
                  <img
                    src={portraitUrl}
                    alt={displayName}
                    draggable={false}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span className="font-serif-title text-4xl font-bold text-[#8E631D]">
                    {initial}
                  </span>
                )}
              </div>
            </div>
          </div>
          {/* Нижняя латунная звезда на оправе */}
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border border-[#8E631D] flex items-center justify-center text-[10px] text-[#241911] shadow-[0_2px_8px_rgba(36,25,17,0.3)]"
            style={{
              background: 'linear-gradient(180deg, #F6DC93 0%, #D4A143 100%)'
            }}
          >
            ✦
          </span>
        </div>

        {/* Имя и роль */}
        <div className="space-y-0.5 min-w-0 max-w-full pt-1">
          <h2 className="font-serif-title text-[21px] font-bold text-[#241911] leading-tight">
            {displayName}
          </h2>
          {roleLabel && (
            <p className="font-ui text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#8E631D] truncate">
              {roleLabel}
            </p>
          )}
        </div>

        {/* Текст указа спасения */}
        <div className="w-full rounded-xl bg-[#E7D8BA]/65 border border-[#B58B42]/55 px-3.5 py-2.5">
          <p className="font-body text-[12.5px] font-medium text-[#241911] leading-snug break-words">
            {save.headline}
          </p>
        </div>

        {/* Подсказка */}
        <p className="font-ui text-[9.5px] font-semibold tracking-[0.14em] uppercase text-[#5E4B39] pt-0.5">
          Нажми, чтобы продолжить
        </p>
      </div>
    </div>
  );
}
