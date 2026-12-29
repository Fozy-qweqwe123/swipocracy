import { useEffect, useRef, type ReactNode } from 'react';

interface PhoneShellProps {
  children: ReactNode;
  shakeKey?: number;
  criticalVignette?: boolean;
  chapterAccentHex?: string;
  isCrisis?: boolean;
}

const DUST_MOTES = [
  { left: '22%', top: '18%', size: 3, delay: '0s', duration: '9.5s' },
  { left: '68%', top: '14%', size: 2.5, delay: '2.1s', duration: '11s' },
  { left: '44%', top: '26%', size: 2, delay: '4.4s', duration: '8.6s' },
  { left: '78%', top: '34%', size: 3, delay: '1.3s', duration: '10.2s' },
  { left: '16%', top: '40%', size: 2, delay: '5.6s', duration: '9.2s' }
] as const;

export function PhoneShell({
  children,
  shakeKey = 0,
  criticalVignette = false,
  chapterAccentHex = '#E2BE6F',
  isCrisis = false
}: PhoneShellProps) {
  const glowColor = isCrisis ? '#C43B3C' : chapterAccentHex;
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = shellRef.current;
    if (!el || shakeKey <= 0) return;
    el.classList.remove('shake-once');
    void el.offsetWidth;
    el.classList.add('shake-once');
  }, [shakeKey]);

  return (
    <div
      className="min-h-[100dvh] w-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse 90% 70% at 50% 0%, #2B1B10 0%, #1B110B 48%, #0F0A06 100%)'
      }}
    >
      {/* Тёплый настольный свет кабинета на десктопе */}
      <div
        className="hidden sm:block pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          backgroundImage: `radial-gradient(ellipse 52% 38% at 50% 2%, ${glowColor}2B, transparent 62%), radial-gradient(circle at 14% 92%, rgba(20, 59, 45, 0.28), transparent 48%), radial-gradient(circle at 88% 88%, rgba(158, 42, 43, 0.14), transparent 46%)`
        }}
        aria-hidden="true"
      />

      {/* Контейнер игрового стола 9:16 */}
      <div
        ref={shellRef}
        className="baize-felt relative w-full h-[100dvh] sm:h-[min(94dvh,860px)] sm:max-w-[430px] sm:rounded-[34px] sm:border-2 sm:border-[#B58B42]/55 sm:shadow-[0_28px_90px_rgba(0,0,0,0.88),inset_0_0_0_1px_rgba(226,190,111,0.22)] flex flex-col overflow-hidden"
        style={{
          paddingTop: 'env(safe-area-inset-top)',
          paddingBottom: 'env(safe-area-inset-bottom)'
        }}
      >
        {/* Верхняя латунная лампа и ореховый карниз */}
        <div
          className="pointer-events-none absolute top-0 inset-x-0 h-[14px] z-[1] flex flex-col items-center"
          style={{
            background: 'linear-gradient(180deg, #2A190E 0%, #3E2616 70%, #1C1109 100%)',
            borderBottom: '1px solid rgba(226, 190, 111, 0.45)',
            boxShadow: '0 4px 14px rgba(5, 16, 11, 0.65)'
          }}
          aria-hidden="true"
        >
          {/* Массивный латунный плафон сверху */}
          <div
            className="w-[144px] h-[11px] rounded-b-[9px] -mt-[1px]"
            style={{
              background:
                'linear-gradient(180deg, #7B5A20 0%, #C8A14F 34%, #F2D792 58%, #8F6520 100%)',
              borderBottom: '1px solid rgba(68, 45, 14, 0.85)',
              boxShadow: '0 2px 10px rgba(242, 215, 146, 0.55)'
            }}
          />
          <div
            className="w-[82px] h-[2px] rounded-full -mt-[2px] opacity-90"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, #FFF3CE 50%, transparent 100%)'
            }}
          />
        </div>

        {/* Тёплый конус света настольной лампы поверх сукна */}
        <div
          className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 w-[380px] h-[260px] z-0 transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 68% 58% at 50% 8%, rgba(255, 232, 178, 0.22) 0%, ${glowColor}24 38%, transparent 74%)`
          }}
          aria-hidden="true"
        />

        {/* Лёгкое плетение и зерно сукна */}
        <div
          className="velvet-grain pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        />

        {/* Мягкая внутренняя виньетка по краям зелёного стола */}
        <div
          className="pointer-events-none absolute inset-0 z-0 sm:rounded-[32px]"
          style={{
            boxShadow: 'inset 0 0 58px rgba(4, 18, 13, 0.52)'
          }}
          aria-hidden="true"
        />

        {/* Едва заметные золотые пылинки в свете лампы */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          {DUST_MOTES.map((mote) => (
            <span
              key={`${mote.left}-${mote.top}`}
              className="dust-mote"
              style={{
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                animationDelay: mote.delay,
                animationDuration: mote.duration
              }}
            />
          ))}
        </div>

        {/* Ореол кризиса / критической угрозы */}
        {(criticalVignette || isCrisis) && (
          <div
            className="pointer-events-none absolute inset-0 z-40 danger-pulse sm:rounded-[32px]"
            style={{
              boxShadow: criticalVignette
                ? 'inset 0 0 64px rgba(196, 59, 60, 0.56)'
                : 'inset 0 0 42px rgba(176, 42, 52, 0.34)'
            }}
          />
        )}
        {children}
      </div>

      {/* Подсказки клавиатуры на десктопе */}
      <div className="hidden sm:flex items-center gap-4 mt-3 text-[11px] font-ui tracking-wider text-[#E8D9BC]/80 z-10">
        <span>← / → НАКЛОН И ВЫБОР</span>
        <span className="text-[#E2BE6F]/70">•</span>
        <span>ENTER ПОДТВЕРДИТЬ</span>
        <span className="text-[#E2BE6F]/70">•</span>
        <span>T — КОЗЫРЬ</span>
      </div>
    </div>
  );
}
