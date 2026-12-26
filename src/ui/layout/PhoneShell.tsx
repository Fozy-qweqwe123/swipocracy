import { useEffect, useRef, type ReactNode } from 'react';

interface PhoneShellProps {
  children: ReactNode;
  shakeKey?: number;
  criticalVignette?: boolean;
  chapterAccentHex?: string;
  isCrisis?: boolean;
}

export function PhoneShell({
  children,
  shakeKey = 0,
  criticalVignette = false,
  chapterAccentHex = '#E6B85C',
  isCrisis = false
}: PhoneShellProps) {
  const glowColor = isCrisis ? '#E5536A' : chapterAccentHex;
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = shellRef.current;
    if (!el || shakeKey <= 0) return;
    el.classList.remove('shake-once');
    void el.offsetWidth;
    el.classList.add('shake-once');
  }, [shakeKey]);

  return (
    <div className="min-h-[100dvh] w-full bg-[#0E0C12] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Мягкий бархатный свет на десктопе */}
      <div
        className="hidden sm:block pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 0%, ${glowColor}24, transparent 52%), radial-gradient(circle at 12% 90%, rgba(229,83,106,0.14), transparent 48%)`
        }}
      />

      {/* Контейнер 9:16 */}
      <div
        ref={shellRef}
        className="relative w-full h-[100dvh] sm:h-[min(94dvh,860px)] sm:max-w-[430px] sm:rounded-[34px] sm:border sm:border-[#E6B85C]/25 sm:shadow-[0_28px_90px_rgba(0,0,0,0.85)] bg-gradient-to-b from-[#1D1926] via-[#15121B] to-[#110F16] flex flex-col overflow-hidden"
        style={{
          paddingTop: 'env(safe-area-inset-top)',
          paddingBottom: 'env(safe-area-inset-bottom)'
        }}
      >
        {/* Живой атмосферный свет эпохи внутри фрейма */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[360px] h-[220px] rounded-full blur-3xl transition-colors duration-700 opacity-20"
          style={{
            background: `radial-gradient(circle, ${glowColor}, transparent 70%)`
          }}
        />

        {/* Тактильное зерно тёмного бархата */}
        <div
          className="velvet-grain pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        />

        {(criticalVignette || isCrisis) && (
          <div
            className="pointer-events-none absolute inset-0 z-40 danger-pulse sm:rounded-[34px]"
            style={{
              boxShadow: criticalVignette
                ? 'inset 0 0 60px rgba(255, 71, 87, 0.48)'
                : 'inset 0 0 38px rgba(229, 83, 106, 0.28)'
            }}
          />
        )}
        {children}
      </div>

      {/* Подсказка клавиатуры на десктопе */}
      <div className="hidden sm:flex items-center gap-4 mt-3 text-[11px] font-ui tracking-wider text-[#A39BAE]/75 z-10">
        <span>← / → НАКЛОН И ВЫБОР</span>
        <span>•</span>
        <span>ENTER ПОДТВЕРДИТЬ</span>
        <span>•</span>
        <span>T — КОЗЫРЬ</span>
      </div>
    </div>
  );
}
