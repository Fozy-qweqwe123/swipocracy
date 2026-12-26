import type { WarTheaterState } from '../../engine/types';

export interface WarFrontBarProps {
  warTheater: WarTheaterState;
  onOfferPeace: (action: 'claim_strait' | 'sign_peace' | 'victory_end') => void;
}

const FRONTLINE_TICKS = [-3, -2, -1, 0, 1, 2, 3] as const;

export function WarFrontBar({ warTheater, onOfferPeace }: WarFrontBarProps) {
  const clampedFront = Math.max(-3, Math.min(3, Math.round(warTheater.frontline)));
  const frontLabel = `${clampedFront > 0 ? '+' : ''}${clampedFront}`;

  return (
    <div className="bg-[#24131B]/95 border-b border-[#E5536A]/45 px-3 py-1.5 flex items-center justify-between gap-2 shrink-0 min-h-[36px]">
      {/* Слева: противник и 7 делений шкалы фронта */}
      <div className="flex items-center gap-1.5 min-w-0 flex-1">
        <span className="font-ui text-[10px] font-bold text-[#F6F2EA] truncate min-w-0">
          ⚔ {warTheater.enemyName}
        </span>

        <div
          className="flex items-center gap-[2px] shrink-0"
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
                className={`w-[7px] h-[11px] rounded-[2px] transition-all ${
                  isActive ? 'border border-[#F6F2EA] scale-y-115' : 'border border-transparent'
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
      </div>

      {/* Справа: усталость и кнопка действия / бейдж */}
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="font-ui text-[9.5px] font-semibold text-[#F6F2EA]/80 whitespace-nowrap">
          Уст. {warTheater.warExhaustion}%
        </span>

        {warTheater.frontline >= 3 ? (
          <button
            type="button"
            onClick={() => onOfferPeace('claim_strait')}
            className="px-2 py-0.5 rounded-full bg-[#E6B85C] text-[#141218] font-ui text-[9.5px] font-bold uppercase tracking-wide shadow-[0_0_10px_rgba(230,184,92,0.45)] cursor-pointer hover:brightness-110 whitespace-nowrap"
          >
            Трофей!
          </button>
        ) : warTheater.frontline >= 2 || warTheater.warExhaustion >= 55 ? (
          <button
            type="button"
            onClick={() => onOfferPeace('sign_peace')}
            className="px-2 py-0.5 rounded-full bg-[#3EC98A]/20 border border-[#3EC98A]/60 text-[#3EC98A] font-ui text-[9.5px] font-bold cursor-pointer hover:brightness-110 whitespace-nowrap"
          >
            Мир
          </button>
        ) : (
          <span className="px-1.5 py-0.5 rounded-full bg-[#141218]/65 border border-[#E5536A]/45 font-ui text-[9.5px] font-bold text-[#FF889A] whitespace-nowrap">
            Фронт {frontLabel}
          </span>
        )}
      </div>
    </div>
  );
}
