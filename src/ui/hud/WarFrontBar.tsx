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
      <span className="font-ui text-[10px] font-bold text-[#F6F2EA] truncate min-w-0">
        ⚔ {warTheater.enemyName}
      </span>

      <div
        className="flex items-center gap-[1.5px] shrink-0"
        role="img"
        aria-label={`Линия фронта ${frontLabel}`}
      >
        {FRONTLINE_TICKS.map((tick) => {
          const isActive = tick === clampedFront;
          const color =
            tick > 0 ? '#3EC98A' : tick === 0 ? '#E6B85C' : '#E5536A';
          return (
            <span
              key={tick}
              className={`w-[5.5px] h-[10px] rounded-[2px] transition-all ${
                isActive
                  ? 'border border-[#F6F2EA] scale-y-115'
                  : 'border border-transparent'
              }`}
              style={{
                backgroundColor: color,
                opacity: isActive ? 1 : 0.28,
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
      className={`border-b px-2.5 py-1.5 shrink-0 ${
        isDecisiveWin
          ? 'bg-gradient-to-r from-[#261D14]/98 via-[#211A24]/98 to-[#261D14]/98 border-[#E6B85C]/60'
          : isCriticalLoss
            ? 'bg-gradient-to-r from-[#2F1119]/98 via-[#241118]/98 to-[#2F1119]/98 border-[#E5536A]/75'
            : 'bg-gradient-to-r from-[#24131B]/95 via-[#1C1219]/95 to-[#24131B]/95 border-[#E5536A]/45'
      }`}
    >
      {/* Основная строка фронта */}
      <div className="flex items-center justify-between gap-1.5 min-h-[24px]">
        {leftArea}

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setShowExhaustionTip((v) => !v)}
            aria-expanded={showExhaustionTip}
            title="Пояснение об усталости от войны"
            className="font-ui text-[9px] font-semibold text-[#F6F2EA]/85 hover:text-[#E6B85C] underline decoration-dotted decoration-[#F6F2EA]/40 underline-offset-2 whitespace-nowrap cursor-pointer bg-transparent border-0 p-0"
          >
            Уст. {warTheater.warExhaustion}%
          </button>

          {isDecisiveWin ? (
            <span className="px-1.5 py-0.5 rounded-full bg-[#E6B85C]/20 border border-[#E6B85C]/65 font-ui text-[9px] font-bold text-[#E6B85C] whitespace-nowrap">
              {frontLabel}
            </span>
          ) : isCriticalLoss ? (
            <button
              type="button"
              onClick={() => onOfferPeace('sign_peace')}
              className="px-2 py-0.5 rounded-full bg-[#E5536A] text-[#F6F2EA] border border-[#FF9EB0]/60 font-ui text-[9.5px] font-bold shadow-[0_0_10px_rgba(229,83,106,0.5)] cursor-pointer hover:brightness-110 active:scale-95 whitespace-nowrap"
            >
              Перемирие
            </button>
          ) : warTheater.frontline >= 2 || warTheater.warExhaustion >= 55 ? (
            <button
              type="button"
              onClick={() => onOfferPeace('sign_peace')}
              className="px-2 py-0.5 rounded-full bg-[#3EC98A]/20 border border-[#3EC98A]/60 text-[#3EC98A] font-ui text-[9.5px] font-bold cursor-pointer hover:brightness-110 active:scale-95 whitespace-nowrap"
            >
              Мир
            </button>
          ) : (
            <span className="px-1.5 py-0.5 rounded-full bg-[#141218]/70 border border-[#E5536A]/45 font-ui text-[9px] font-bold text-[#FF889A] whitespace-nowrap">
              Фронт {frontLabel}
            </span>
          )}
        </div>
      </div>

      {/* Пояснение про усталость от войны по клику на «Уст. XX%» */}
      {showExhaustionTip && (
        <div className="mt-1.5 pt-1.5 border-t border-[#F6F2EA]/12 flex items-start justify-between gap-2">
          <p className="font-body text-[10px] text-[#E6DFD3]/88 leading-[1.3]">
            От 75% усталости тыл теряет −2 Народ и −2 Казны/мес. · Делегация в Совете снимает −20%.
          </p>
          <button
            type="button"
            onClick={() => setShowExhaustionTip(false)}
            aria-label="Скрыть пояснение"
            className="text-[#A39BAE] hover:text-[#F6F2EA] text-[10px] leading-none px-1 cursor-pointer shrink-0 bg-transparent border-0"
          >
            ✕
          </button>
        </div>
      )}

      {/* Вторая строка только при решающем перевесе (+3), чтобы две кнопки не обрезались на 360px */}
      {isDecisiveWin && (
        <div className="flex items-center justify-between gap-2 mt-1.5 pt-1.5 border-t border-[#E6B85C]/20">
          <span className="font-ui text-[9px] font-semibold text-[#E6B85C] truncate min-w-0">
            Прорыв фронта! Выберите исход:
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onOfferPeace('claim_strait')}
              className="px-2.5 py-0.5 rounded-full bg-[#E6B85C] text-[#141218] font-ui text-[9.5px] font-bold uppercase tracking-wide shadow-[0_0_10px_rgba(230,184,92,0.45)] cursor-pointer hover:brightness-110 active:scale-95 whitespace-nowrap"
            >
              Трофей!
            </button>
            <button
              type="button"
              onClick={() => onOfferPeace('victory_end')}
              className="px-2.5 py-0.5 rounded-full bg-[#3EC98A]/20 border border-[#3EC98A]/70 text-[#3EC98A] font-ui text-[9.5px] font-bold uppercase tracking-wide cursor-pointer hover:brightness-110 active:scale-95 whitespace-nowrap"
            >
              Триумф
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
