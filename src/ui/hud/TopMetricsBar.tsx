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
  goldenBalanceStreak?: number;
}

/** Крошечная латунная заклёпка по углам архивной таблички */
function BrassRivet({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute w-[5px] h-[5px] rounded-full ${className}`}
      style={{
        background:
          'radial-gradient(circle at 35% 32%, #FFF0C2 0%, #C69B4B 48%, #5E4014 100%)',
        boxShadow: '0 1px 1px rgba(36,25,17,0.55), inset 0 0.5px 0 rgba(255,255,255,0.65)'
      }}
    />
  );
}

export function TopMetricsBar({
  meters,
  preview,
  lastDeltas,
  lastShiftId,
  trophyBonus = 0,
  goldenBalanceStreak = 0
}: TopMetricsBarProps) {
  const [flashDeltas, setFlashDeltas] = useState<MeterDelta>({});
  const [flashKey, setFlashKey] = useState(0);

  useEffect(() => {
    if (lastShiftId === 0) return;
    setFlashDeltas(lastDeltas);
    setFlashKey(lastShiftId);
    const t = window.setTimeout(() => setFlashDeltas({}), 760);
    return () => window.clearTimeout(t);
  }, [lastShiftId, lastDeltas]);

  return (
    <header
      className={`relative z-20 px-2.5 pt-1.5 shrink-0 ${
        goldenBalanceStreak > 0 ? 'pb-2.5' : 'pb-1'
      }`}
    >
      {/* Архивная пергаментная плашка в латунной раме с заклёпками */}
      <div
        className="relative rounded-[12px] px-1.5 pt-0.5 pb-1"
        style={{
          background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
          border: '1.5px solid #B58B42',
          boxShadow:
            '0 6px 18px rgba(0, 0, 0, 0.44), 0 1px 0 rgba(255, 250, 235, 0.2), inset 0 1px 0 rgba(255, 252, 240, 0.9), inset 0 -1.5px 3px rgba(142, 99, 29, 0.22)'
        }}
      >
        {/* Тонкая внутренняя гравированная рамка */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-[9px] border border-[#B58B42]/40"
        />
        <BrassRivet className="top-[5px] left-[5px]" />
        <BrassRivet className="top-[5px] right-[5px]" />
        <BrassRivet className="bottom-[5px] left-[5px]" />
        <BrassRivet className="bottom-[5px] right-[5px]" />

        <div className="relative z-10 grid grid-cols-4 gap-1">
          {METERS.map((m) => {
            const val = meters[m.key];
            const isDepleted = val <= 15;
            const isOverheat = val >= 85;
            const isEdgeDanger = isDepleted || isOverheat;
            const dot = preview?.dots[m.key];
            const delta = flashDeltas[m.key] ?? 0;
            const isBigShift = Math.abs(delta) >= 8;
            const isPreviewActive = Boolean(dot && dot.size !== 'none');

            const shiftAnimClass =
              delta > 0
                ? 'meter-pop-up'
                : delta < 0
                  ? 'meter-shake-down'
                  : '';

            return (
              <div key={m.key} className="flex flex-col items-center min-w-0">
                {/* Плавающие точки предпросмотра + чернильные пилюли дельт */}
                <div className="h-[15px] flex items-center justify-center mb-0.5">
                  {delta !== 0 ? (
                    <span
                      key={`${m.key}-${flashKey}`}
                      className={`delta-float px-1.5 py-[1px] rounded-full font-ui text-[9.5px] font-bold leading-none tabular-nums border ${
                        delta > 0
                          ? 'bg-[#E2F4EA] text-[#186E48] border-[#186E48]/45'
                          : 'bg-[#FBE4E4] text-[#9E2A2B] border-[#9E2A2B]/45'
                      }`}
                    >
                      {delta > 0 ? `+${delta}` : `−${Math.abs(delta)}`}
                    </span>
                  ) : isPreviewActive && dot ? (
                    dot.size === 'hidden' ? (
                      <span
                        className={`font-ui text-[10.5px] font-bold leading-none ${
                          dot.danger ? 'text-[#9E2A2B] danger-pulse' : 'text-[#241911]'
                        }`}
                      >
                        ?
                      </span>
                    ) : dot.sign ? (
                      <span
                        className={`text-[10.5px] leading-none font-bold ${
                          dot.sign === 'up' ? 'text-[#186E48]' : 'text-[#9E2A2B]'
                        } ${dot.danger ? 'danger-pulse' : ''}`}
                      >
                        {dot.sign === 'up' ? '▲' : '▼'}
                      </span>
                    ) : (
                      <span
                        className={`rounded-full transition-all duration-150 ${
                          dot.danger
                            ? 'bg-[#9E2A2B] danger-pulse'
                            : 'bg-[#5E4B39]'
                        } ${
                          dot.size === 'critical'
                            ? 'w-3 h-3 shadow-[0_0_6px_rgba(36,25,17,0.5)]'
                            : dot.size === 'large'
                              ? 'w-2.5 h-2.5 shadow-[0_0_4px_rgba(36,25,17,0.3)]'
                              : 'w-1.5 h-1.5'
                        }`}
                      />
                    )
                  ) : null}
                </div>

                {/* Круглый эмалевый медальон 40px с латунным ободом */}
                <div
                  key={delta !== 0 ? `${m.key}-med-${flashKey}` : `${m.key}-med`}
                  className={`relative w-[40px] h-[40px] flex items-center justify-center transition-transform duration-150 ${shiftAnimClass} ${
                    isPreviewActive ? 'scale-105' : ''
                  }`}
                >
                  {/* Вспышка кольца при крупном сдвиге |delta| >= 8 */}
                  {isBigShift && (
                    <span
                      key={`${m.key}-spark-${flashKey}`}
                      aria-hidden="true"
                      className="spark-burst pointer-events-none absolute -inset-1 rounded-full border-2"
                      style={{
                        borderColor: delta > 0 ? '#186E48' : '#9E2A2B'
                      }}
                    />
                  )}

                  {/* Подсветка перегрева (>=85%) — янтарно-латунное свечение */}
                  {isOverheat && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-[3px] rounded-full danger-pulse"
                      style={{
                        boxShadow:
                          '0 0 0 1.5px rgba(200, 117, 24, 0.72), 0 0 10px rgba(230, 155, 58, 0.58)'
                      }}
                    />
                  )}

                  {/* Подсветка истощения (<=15%) — пульс сургучной печати */}
                  {isDepleted && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-[3px] rounded-full danger-pulse"
                      style={{
                        boxShadow:
                          '0 0 0 1.5px rgba(158, 42, 43, 0.8), 0 0 11px rgba(158, 42, 43, 0.55)'
                      }}
                    />
                  )}

                  {/* Чеканный круглый эмалевый медальон 40px из icons.tsx */}
                  <div
                    className={`relative flex items-center justify-center ${
                      isOverheat ? 'rounded-full' : ''
                    }`}
                    style={
                      isOverheat
                        ? { filter: 'drop-shadow(0 0 6px rgba(217, 138, 36, 0.72))' }
                        : isDepleted
                          ? { filter: 'drop-shadow(0 0 6px rgba(158, 42, 43, 0.78))' }
                          : undefined
                    }
                  >
                    <ReignsMeterIcon
                      meter={m.key}
                      color={m.color}
                      fillPercent={val}
                      size={40}
                      danger={Boolean(isEdgeDanger || dot?.danger)}
                    />
                  </div>

                  {/* Латунная монетка бонуса от трофеев */}
                  {m.key === 'economy' && trophyBonus > 0 && (
                    <span
                      title={`Доход от трофеев: +${trophyBonus}`}
                      aria-label={`Доход от трофеев +${trophyBonus}`}
                      className="pointer-events-none absolute -top-0.5 -right-3 px-1 py-[1.5px] rounded-full font-ui text-[8px] font-extrabold leading-none tabular-nums text-[#241911] border border-[#8E631D]"
                      style={{
                        background: 'linear-gradient(180deg, #F0D284 0%, #C69B4B 100%)',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.35)'
                      }}
                    >
                      +{trophyBonus}
                    </span>
                  )}
                </div>

                {/* Чёткие подписи и табличные значения эспрессо-чернилами */}
                <div className="mt-1 flex items-center gap-0.5 leading-none">
                  <span className="font-ui text-[9px] font-semibold tracking-tight text-[#5E4B39]">
                    {m.label}
                  </span>
                  <span
                    className={`font-ui text-[9.5px] font-bold tabular-nums ${
                      isOverheat
                        ? 'text-[#A6520B]'
                        : isDepleted
                          ? 'text-[#9E2A2B]'
                          : 'text-[#241911]'
                    }`}
                  >
                    {val}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Компактная плашка золотого баланса, аккуратно сидит на нижнем крае */}
        {goldenBalanceStreak > 0 && (
          <div
            className="absolute -bottom-[10px] left-1/2 -translate-x-1/2 z-20 px-2.5 py-[2px] rounded-full border border-[#7A5519] flex items-center gap-1 whitespace-nowrap"
            style={{
              background: 'linear-gradient(180deg, #F0D284 0%, #C69B4B 100%)',
              boxShadow:
                '0 2px 6px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 250, 224, 0.7)'
            }}
          >
            <span className="font-ui text-[8.5px] font-bold text-[#241911] tracking-wide leading-none">
              ⚖ Баланс ×{goldenBalanceStreak}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
