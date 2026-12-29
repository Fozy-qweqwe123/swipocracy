import { useState } from 'react';
import type { WarTheaterState } from '../../engine/types';

export interface WarFrontBarProps {
  warTheater: WarTheaterState;
  onOfferPeace: (action: 'claim_strait' | 'sign_peace' | 'victory_end') => void;
  onOpenMap?: () => void;
}

const FRONTLINE_TICKS = [-3, -2, -1, 0, 1, 2, 3] as const;

export function WarFrontBar({
  warTheater,
  onOfferPeace,
  onOpenMap
}: WarFrontBarProps) {
  const [showExhaustionTip, setShowExhaustionTip] = useState(false);
  const clampedFront = Math.max(-3, Math.min(3, Math.round(warTheater.frontline)));
  const frontLabel = `${clampedFront > 0 ? '+' : ''}${clampedFront}`;
  const isDecisiveWin = clampedFront >= 3;
  const isCriticalLoss = clampedFront <= -3;

  const frontStatusContent = (
    <>
      <span className="font-ui text-[10px] font-bold text-[#F8F0DF] truncate min-w-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)]">
        ⚔ {warTheater.enemyName}
      </span>

      <div
        className="flex items-center gap-[2px] px-1 py-[2px] rounded-[4px] bg-[#21090B]/65 border border-[#C69B4B]/45 shrink-0"
        role="img"
        aria-label={`Линия фронта ${frontLabel}`}
      >
        {FRONTLINE_TICKS.map((tick) => {
          const isActive = tick === clampedFront;
          const color =
            tick > 0 ? '#3EC98A' : tick === 0 ? '#E6C67A' : '#E5536A';
          return (
            <span
              key={tick}
              className={`w-[5.5px] h-[9px] rounded-[1.5px] transition-all duration-300 ${
                isActive
                  ? 'border border-[#F8F0DF] scale-y-125'
                  : 'border border-transparent'
              }`}
              style={{
                backgroundColor: color,
                opacity: isActive ? 1 : 0.3,
                boxShadow: isActive ? `0 0 6px ${color}` : undefined
              }}
            />
          );
        })}
      </div>
    </>
  );

  const leftArea = onOpenMap ? (
    <button
      type="button"
      onClick={onOpenMap}
      title="Открыть карту региона"
      className="flex items-center gap-1.5 min-w-0 flex-1 text-left cursor-pointer hover:brightness-115 active:opacity-85 bg-transparent border-0 p-0"
    >
      {frontStatusContent}
    </button>
  ) : (
    <div className="flex items-center gap-1.5 min-w-0 flex-1">
      {frontStatusContent}
    </div>
  );

  return (
    <div
      className="relative z-10 border-b px-2.5 py-1.5 shrink-0"
      style={{
        borderBottomColor: isDecisiveWin ? '#E6C67A' : '#C69B4B',
        background: isDecisiveWin
          ? 'linear-gradient(180deg, #6E4F1D 0%, #442E10 100%)'
          : isCriticalLoss
            ? 'linear-gradient(180deg, #8F1E22 0%, #560F12 100%)'
            : 'linear-gradient(180deg, #742023 0%, #4B1215 100%)',
        boxShadow:
          'inset 0 1px 0 rgba(248, 240, 223, 0.2), 0 4px 10px rgba(0, 0, 0, 0.36)'
      }}
    >
      {/* Основная строка фронта */}
      <div className="flex items-center justify-between gap-1.5 min-h-[24px]">
        {leftArea}

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowExhaustionTip((v) => !v)}
            aria-expanded={showExhaustionTip}
            title="Пояснение об усталости от войны"
            className="font-ui text-[9px] font-semibold text-[#F8F0DF] hover:text-[#F0D284] underline decoration-dotted decoration-[#E6C67A]/70 underline-offset-2 whitespace-nowrap cursor-pointer bg-transparent border-0 p-0"
          >
            Уст. {warTheater.warExhaustion}%
          </button>

          {isDecisiveWin ? (
            <span className="px-1.5 py-0.5 rounded-full bg-[#2B1B0B]/70 border border-[#F0D284] font-ui text-[9px] font-bold text-[#F0D284] whitespace-nowrap">
              {frontLabel}
            </span>
          ) : isCriticalLoss ? (
            <button
              type="button"
              onClick={() => onOfferPeace('sign_peace')}
              className="px-2 py-0.5 rounded-full bg-[#9E2A2B] text-[#FBF4E5] border border-[#F0D284]/85 font-ui text-[9.5px] font-bold shadow-[0_2px_8px_rgba(0,0,0,0.45)] cursor-pointer hover:brightness-110 active:scale-95 whitespace-nowrap"
            >
              Перемирие
            </button>
          ) : warTheater.frontline >= 2 || warTheater.warExhaustion >= 55 ? (
            <button
              type="button"
              onClick={() => onOfferPeace('sign_peace')}
              className="px-2.5 py-0.5 rounded-full bg-[#186E48] border border-[#C69B4B]/80 text-[#FBF4E5] font-ui text-[9.5px] font-bold shadow-[0_2px_6px_rgba(0,0,0,0.35)] cursor-pointer hover:brightness-110 active:scale-95 whitespace-nowrap"
            >
              Мир
            </button>
          ) : (
            <span className="px-1.5 py-0.5 rounded-full bg-[#2B0C0E]/75 border border-[#C69B4B]/65 font-ui text-[9px] font-bold text-[#F8F0DF] whitespace-nowrap">
              Фронт {frontLabel}
            </span>
          )}
        </div>
      </div>

      {/* Пергаментное пояснение про усталость от войны */}
      {showExhaustionTip && (
        <div
          className="mt-1.5 px-2.5 py-1.5 rounded-[8px] border border-[#B58B42] flex items-start justify-between gap-2 shadow-md"
          style={{
            background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)'
          }}
        >
          <p className="font-body text-[10px] text-[#241911] font-medium leading-[1.3]">
            От 75% усталости тыл теряет −2 Народ и −2 Казны/мес. · Делегация в Совете снимает −20%.
          </p>
          <button
            type="button"
            onClick={() => setShowExhaustionTip(false)}
            aria-label="Скрыть пояснение"
            className="w-4 h-4 rounded-full bg-[#E5D4B3] text-[#241911] hover:bg-[#D9C298] text-[9px] font-bold leading-none flex items-center justify-center cursor-pointer shrink-0 border border-[#B58B42]/60"
          >
            ✕
          </button>
        </div>
      )}

      {/* Вторая строка только при решающем перевесе (+3) */}
      {isDecisiveWin && (
        <div className="flex items-center justify-between gap-2 mt-1.5 pt-1.5 border-t border-[#F0D284]/35">
          <span className="font-ui text-[9px] font-bold text-[#F8F0DF] truncate min-w-0">
            Прорыв фронта! Выберите исход:
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onOfferPeace('claim_strait')}
              className="px-2.5 py-0.5 rounded-full text-[#241911] border border-[#6E4E1B] font-ui text-[9.5px] font-extrabold uppercase tracking-wide shadow-[0_2px_8px_rgba(0,0,0,0.4)] cursor-pointer hover:brightness-110 active:scale-95 whitespace-nowrap"
              style={{
                background: 'linear-gradient(180deg, #F0D284 0%, #C69B4B 100%)'
              }}
            >
              Трофей!
            </button>
            <button
              type="button"
              onClick={() => onOfferPeace('victory_end')}
              className="px-2.5 py-0.5 rounded-full bg-[#186E48] border border-[#E6C67A]/80 text-[#FBF4E5] font-ui text-[9.5px] font-bold uppercase tracking-wide shadow-[0_2px_6px_rgba(0,0,0,0.35)] cursor-pointer hover:brightness-110 active:scale-95 whitespace-nowrap"
            >
              Триумф
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
