import { useEffect, useState } from 'react';
import { METERS } from '../../content/metrics';
import type { MeterDelta, MeterState, SwipePreview } from '../../engine/types';
import { ReignsMeterIcon } from '../../pixel-art/icons';

interface TopMetricsBarProps {
  meters: MeterState;
  preview: SwipePreview | null;
  lastDeltas: MeterDelta;
  lastShiftId: number;
}

export function TopMetricsBar({
  meters,
  preview,
  lastDeltas,
  lastShiftId
}: TopMetricsBarProps) {
  const [flashDeltas, setFlashDeltas] = useState<MeterDelta>({});
  const [flashKey, setFlashKey] = useState(0);

  useEffect(() => {
    if (lastShiftId === 0) return;
    setFlashDeltas(lastDeltas);
    setFlashKey(lastShiftId);
    const t = window.setTimeout(() => setFlashDeltas({}), 740);
    return () => window.clearTimeout(t);
  }, [lastShiftId, lastDeltas]);

  return (
    <header className="relative z-10 px-4 pt-3 pb-2 bg-[#141219]/90 border-b border-[#F6F2EA]/10 shrink-0 backdrop-blur-sm">
      <div className="grid grid-cols-4 gap-2">
        {METERS.map((m) => {
          const val = meters[m.key];
          const isEdgeDanger = val <= 15 || val >= 85;
          const dot = preview?.dots[m.key];
          const delta = flashDeltas[m.key] ?? 0;

          return (
            <div key={m.key} className="flex flex-col items-center">
              {/* Парящие точки предпросмотра + всплывающие дельты */}
              <div className="h-4 flex items-center justify-center mb-0.5">
                {delta !== 0 ? (
                  <span
                    key={`${m.key}-${flashKey}`}
                    className={`delta-float font-ui text-[10.5px] font-bold leading-none ${
                      delta > 0 ? 'text-[#3EC98A]' : 'text-[#E5536A]'
                    }`}
                  >
                    {delta > 0 ? `+${delta}` : delta}
                  </span>
                ) : dot && dot.size !== 'none' ? (
                  dot.size === 'hidden' ? (
                    <span
                      className={`font-ui text-[11px] font-bold leading-none ${
                        dot.danger ? 'text-[#FF4757] danger-pulse' : 'text-[#F6F2EA]'
                      }`}
                    >
                      ?
                    </span>
                  ) : dot.sign ? (
                    <span
                      className={`text-[11px] leading-none font-bold ${
                        dot.sign === 'up' ? 'text-[#3EC98A]' : 'text-[#E5536A]'
                      } ${dot.danger ? 'danger-pulse' : ''}`}
                    >
                      {dot.sign === 'up' ? '▲' : '▼'}
                    </span>
                  ) : (
                    <span
                      className={`rounded-full transition-all duration-150 ${
                        dot.danger ? 'bg-[#FF4757] danger-pulse' : 'bg-[#F6F2EA]'
                      } ${
                        dot.size === 'critical'
                          ? 'w-3 h-3 shadow-[0_0_8px_rgba(246,242,234,0.8)]'
                          : dot.size === 'large'
                            ? 'w-2.5 h-2.5'
                            : 'w-1.5 h-1.5'
                      }`}
                    />
                  )
                ) : null}
              </div>

              {/* Заполняющийся силуэт Reigns */}
              <div className={isEdgeDanger || dot?.danger ? 'danger-pulse' : ''}>
                <ReignsMeterIcon
                  meter={m.key}
                  color={m.color}
                  fillPercent={val}
                  size={34}
                  danger={Boolean(isEdgeDanger || dot?.danger)}
                />
              </div>

              <div className="mt-1 flex items-center gap-1 leading-none">
                <span className="font-ui text-[10px] font-medium text-[#A39BAE]">
                  {m.label}
                </span>
                <span
                  className={`font-ui text-[10px] font-bold tabular-nums ${
                    isEdgeDanger ? 'text-[#FF4757]' : 'text-[#F6F2EA]/85'
                  }`}
                >
                  {val}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </header>
  );
}
