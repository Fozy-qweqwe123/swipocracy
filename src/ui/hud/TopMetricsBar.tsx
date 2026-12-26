import { useEffect, useState } from 'react';
import { METERS } from '../../content/metrics';
import type { MeterDelta, MeterState, SwipePreview } from '../../engine/types';
import { ReignsMeterIcon } from '../../pixel-art/icons';

interface TopMetricsBarProps {
  meters: MeterState;
  preview: SwipePreview | null;
  lastDeltas: MeterDelta;
  lastShiftId: number;
  trophyBonus?: number;
}

export function TopMetricsBar({
  meters,
  preview,
  lastDeltas,
  lastShiftId,
  trophyBonus = 0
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
          const isDepleted = val <= 15;
          const isOverheat = val >= 85;
          const isEdgeDanger = isDepleted || isOverheat;
          const dot = preview?.dots[m.key];
          const delta = flashDeltas[m.key] ?? 0;
          const isPreviewActive = Boolean(dot && dot.size !== 'none');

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
                ) : isPreviewActive && dot ? (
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
                          ? 'w-3.5 h-3.5 shadow-[0_0_10px_rgba(246,242,234,0.85)]'
                          : dot.size === 'large'
                            ? 'w-3 h-3 shadow-[0_0_6px_rgba(246,242,234,0.45)]'
                            : 'w-2 h-2'
                      }`}
                    />
                  )
                ) : null}
              </div>

              {/* Заполняющийся силуэт Reigns */}
              <div
                className={`relative flex items-center justify-center transition-transform duration-150 ${
                  isPreviewActive ? 'scale-105' : ''
                }`}
              >
                {isOverheat && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 rounded-full danger-pulse"
                    style={{
                      boxShadow:
                        '0 -3px 12px rgba(245, 158, 11, 0.6), 0 0 0 1px rgba(255, 71, 87, 0.65), 0 0 14px rgba(255, 71, 87, 0.4)',
                      background:
                        'radial-gradient(circle at 50% 25%, rgba(245, 158, 11, 0.4) 0%, rgba(255, 71, 87, 0.16) 58%, transparent 78%)'
                    }}
                  />
                )}
                {isDepleted && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 rounded-full danger-pulse"
                    style={{
                      boxShadow: '0 0 16px rgba(229, 83, 106, 0.72)',
                      background:
                        'radial-gradient(circle, rgba(229, 83, 106, 0.34) 0%, transparent 72%)'
                    }}
                  />
                )}
                <div
                  className={`relative ${isEdgeDanger || dot?.danger ? 'danger-pulse' : ''}`}
                  style={
                    isOverheat
                      ? { filter: 'drop-shadow(0 0 6px rgba(245, 158, 11, 0.72))' }
                      : isDepleted
                        ? { filter: 'drop-shadow(0 0 6px rgba(229, 83, 106, 0.78))' }
                        : undefined
                  }
                >
                  <ReignsMeterIcon
                    meter={m.key}
                    color={m.color}
                    fillPercent={val}
                    size={34}
                    danger={Boolean(isEdgeDanger || dot?.danger)}
                  />
                </div>
                {m.key === 'economy' && trophyBonus > 0 && (
                  <span
                    title={`Доход от трофеев: +${trophyBonus}`}
                    aria-label={`Доход от трофеев +${trophyBonus}`}
                    className="pointer-events-none absolute -top-0.5 -right-5 px-1 py-[1px] rounded-full bg-[#E6B85C]/22 border border-[#E6B85C]/65 text-[#E6B85C] font-ui text-[8.5px] font-bold leading-none tabular-nums shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                  >
                    +{trophyBonus}
                  </span>
                )}
              </div>

              <div className="mt-1 flex items-center gap-1 leading-none">
                <span className="font-ui text-[10px] font-medium text-[#A39BAE]">
                  {m.label}
                </span>
                <span
                  className={`font-ui text-[10px] font-bold tabular-nums ${
                    isOverheat
                      ? 'text-[#F59E0B]'
                      : isDepleted
                        ? 'text-[#FF4757]'
                        : 'text-[#F6F2EA]/85'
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
