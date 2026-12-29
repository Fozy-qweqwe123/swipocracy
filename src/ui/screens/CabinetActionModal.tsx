import { useEffect, useMemo, useState } from 'react';
import { CONTENT_DB } from '../../content/decks';
import type { CabinetActionId, GameState, NeighborStatus } from '../../engine/types';
import { SmallPixelIcon } from '../../pixel-art/icons';
import { PortraitView } from '../../pixel-art/PortraitView';

export interface CabinetActionModalProps {
  open: boolean;
  gameState: GameState;
  initialNationId?: string | null;
  onClose: () => void;
  onExecute: (action: CabinetActionId, targetId?: string) => void;
}

const BAIZE_SHELL_STYLE = {
  background:
    'radial-gradient(ellipse at 50% 0%, rgba(35, 97, 74, 0.55) 0%, rgba(16, 51, 39, 0) 60%), linear-gradient(180deg, #174534 0%, #113528 52%, #0D271E 100%)'
} as const;

const WALNUT_HEADER_STYLE = {
  background: 'linear-gradient(180deg, #4A301F 0%, #301E13 100%)',
  borderBottom: '1.5px solid #B58B42',
  boxShadow: 'inset 0 1px 0 rgba(242, 211, 140, 0.25), 0 4px 14px rgba(0, 0, 0, 0.35)'
} as const;

const PARCHMENT_DECREE_STYLE = {
  background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
  border: '1px solid #B58B42',
  boxShadow:
    'inset 0 1px 0 rgba(255, 250, 238, 0.9), 0 6px 18px rgba(6, 18, 13, 0.36)'
} as const;

const DISABLED_BTN_STYLE = {
  background: '#DFD2B8',
  border: '1px solid #BEA984',
  color: '#7A6852'
} as const;

const STATUS_META: Record<
  NeighborStatus,
  { label: string; color: string; bg: string; border: string }
> = {
  ally: {
    label: 'Союзник',
    color: '#186E48',
    bg: 'rgba(24, 110, 72, 0.13)',
    border: 'rgba(24, 110, 72, 0.42)'
  },
  trade: {
    label: 'Торговля',
    color: '#8E631D',
    bg: 'rgba(181, 139, 66, 0.15)',
    border: 'rgba(142, 99, 29, 0.42)'
  },
  neutral: {
    label: 'Нейтрал',
    color: '#5E4B39',
    bg: 'rgba(94, 75, 57, 0.11)',
    border: 'rgba(94, 75, 57, 0.34)'
  },
  tense: {
    label: 'Напряжённо',
    color: '#A44F1E',
    bg: 'rgba(194, 98, 39, 0.14)',
    border: 'rgba(164, 79, 30, 0.42)'
  },
  war: {
    label: 'Война',
    color: '#9E2A2B',
    bg: 'rgba(158, 42, 43, 0.14)',
    border: 'rgba(158, 42, 43, 0.48)'
  }
};

function formatLoyalty(val: number): string {
  if (val > 0) return `+${val}`;
  return String(val);
}

export function CabinetActionModal({
  open,
  gameState,
  initialNationId,
  onClose,
  onExecute
}: CabinetActionModalProps) {
  const advisors = useMemo(() => {
    return Object.values(CONTENT_DB.characters)
      .filter((c) => c.id !== gameState.leaderId)
      .sort((a, b) => (gameState.loyalty[a.id] ?? 0) - (gameState.loyalty[b.id] ?? 0));
  }, [gameState.leaderId, gameState.loyalty]);

  const neighbors = useMemo(() => {
    return Object.values(gameState.diplomacy);
  }, [gameState.diplomacy]);

  const [selectedAdvisorId, setSelectedAdvisorId] = useState<string>('');
  const [selectedNeighborId, setSelectedNeighborId] = useState<string>('');

  useEffect(() => {
    if (open && initialNationId) {
      setSelectedNeighborId(initialNationId);
    }
  }, [open, initialNationId]);

  if (!open) return null;

  const activeTraits = gameState.activeTraits ?? [];
  const hasPeacemaker = activeTraits.includes('peacemaker');
  const hasHawk = activeTraits.includes('hawk');

  const isOnCooldown = gameState.cabinetActionCooldown > 0;
  const activeAdvisorId = advisors.some((a) => a.id === selectedAdvisorId)
    ? selectedAdvisorId
    : (advisors[0]?.id ?? '');
  const activeNeighborId = neighbors.some((n) => n.nationId === selectedNeighborId)
    ? selectedNeighborId
    : (neighbors[0]?.nationId ?? '');
  const isSelectedNeighborAtWar = Boolean(
    activeNeighborId && gameState.warTheater?.enemyNationId === activeNeighborId
  );

  return (
    <div
      className="modal-enter baize-felt absolute inset-0 z-50 flex flex-col overflow-hidden"
      style={BAIZE_SHELL_STYLE}
    >
      {/* Шапка: полированный орех, латунь и печать готовности */}
      <div
        className="flex items-center justify-between px-3.5 py-2.5 shrink-0 gap-2"
        style={WALNUT_HEADER_STYLE}
      >
        <div className="min-w-0">
          <h2 className="font-serif-title text-[18px] font-bold text-[#FBF4E5] leading-tight truncate tracking-wide">
            Совет при правителе
          </h2>
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-ui text-[9.5px] font-bold tracking-wide whitespace-nowrap"
              style={
                isOnCooldown
                  ? {
                      color: '#FBE5C8',
                      backgroundColor: 'rgba(158, 42, 43, 0.45)',
                      border: '1px solid #D97A6C'
                    }
                  : {
                      color: '#E8FAEF',
                      backgroundColor: 'rgba(24, 110, 72, 0.55)',
                      border: '1px solid #5AD49B'
                    }
              }
            >
              <span
                className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: isOnCooldown ? '#F5A694' : '#6CE6AE' }}
              />
              {isOnCooldown
                ? `Перезарядка: ${gameState.cabinetActionCooldown} мес.`
                : 'Готово к приказу'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1.5 rounded-full font-ui text-[11px] font-bold text-[#FBF4E5] cursor-pointer hover:brightness-110 active:scale-95 transition-all shrink-0"
          style={{
            background: 'linear-gradient(180deg, #5C3D28 0%, #3A2416 100%)',
            border: '1px solid #C99D4A',
            boxShadow: 'inset 0 1px 0 rgba(242, 211, 140, 0.3), 0 2px 6px rgba(0, 0, 0, 0.35)'
          }}
        >
          Закрыть
        </button>
      </div>

      {/* 4 тисненых пергаментных указа */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-3 py-2.5 space-y-2.5">
        {/* 1. Вызвать на ковёр */}
        <section
          className="parchment-panel rounded-2xl p-3 space-y-2.5"
          style={PARCHMENT_DECREE_STYLE}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="font-serif-title text-[16px] font-bold text-[#241911] leading-snug">
                  Вызвать на ковёр
                </h3>
                <span
                  className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase leading-none"
                  style={{
                    color: '#8E631D',
                    backgroundColor: 'rgba(181, 139, 66, 0.16)',
                    border: '1px solid rgba(142, 99, 29, 0.4)'
                  }}
                >
                  Кадры
                </span>
              </div>
              <p className="font-ui text-[10px] font-semibold text-[#5E4B39] mt-0.5">
                <span className="text-[#186E48] font-bold">+2 лояльность</span> ·{' '}
                <span className="text-[#8E631D] font-bold">−6 Казны</span>
              </p>
            </div>
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(135deg, #F5E2B3 0%, #DFBE74 100%)',
                border: '1px solid #8E631D'
              }}
            >
              <SmallPixelIcon name="star" color="#5C3D12" size={13} />
            </span>
          </div>

          <div
            className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5 pr-6"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, black 82%, transparent 100%)',
              maskImage: 'linear-gradient(to right, black 82%, transparent 100%)'
            }}
          >
            {advisors.map((advisor) => {
              const loy = gameState.loyalty[advisor.id] ?? 0;
              const isSelected = advisor.id === activeAdvisorId;
              const loyColor = loy > 0 ? '#186E48' : loy < 0 ? '#9E2A2B' : '#5E4B39';
              return (
                <button
                  key={advisor.id}
                  type="button"
                  onClick={() => setSelectedAdvisorId(advisor.id)}
                  className="shrink-0 w-[72px] flex flex-col items-center p-1.5 rounded-xl transition-all cursor-pointer"
                  style={
                    isSelected
                      ? {
                          background: 'linear-gradient(180deg, #F7E8C3 0%, #EAD29A 100%)',
                          border: '1.5px solid #8E631D',
                          boxShadow:
                            '0 0 0 1px rgba(142, 99, 29, 0.25), 0 3px 8px rgba(36, 25, 17, 0.16)'
                        }
                      : {
                          background: 'rgba(255, 250, 238, 0.65)',
                          border: '1px solid rgba(181, 139, 66, 0.45)'
                        }
                  }
                >
                  <div
                    className="w-10 h-10 rounded-full overflow-hidden shrink-0"
                    style={{
                      border: isSelected ? '2px solid #8E631D' : '1.5px solid #B58B42',
                      boxShadow: 'inset 0 0 0 1px rgba(251, 244, 229, 0.6)'
                    }}
                  >
                    <PortraitView
                      src={advisor.portraitUrl}
                      alt={advisor.shortName}
                      isAnimated={false}
                      accentHex={advisor.accentHex}
                    />
                  </div>
                  <span className="font-ui text-[9.5px] font-bold text-[#241911] mt-1 truncate w-full text-center">
                    {advisor.shortName}
                  </span>
                  <span
                    className="font-ui text-[10px] font-bold leading-none mt-0.5"
                    style={{ color: loyColor }}
                  >
                    {formatLoyalty(loy)}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={isOnCooldown || !activeAdvisorId}
            onClick={() => onExecute('summon_advisor', activeAdvisorId)}
            className="reigns-btn w-full py-2.5 font-ui text-[11px] font-bold tracking-wider uppercase cursor-pointer"
            style={
              isOnCooldown || !activeAdvisorId
                ? DISABLED_BTN_STYLE
                : {
                    background: 'linear-gradient(180deg, #E3B860 0%, #BD8A32 100%)',
                    border: '1px solid #8E631D',
                    color: '#241911',
                    boxShadow: 'inset 0 1px 0 rgba(255, 247, 220, 0.6), 0 4px 10px rgba(36, 25, 17, 0.22)'
                  }
            }
          >
            Вызвать на ковёр
          </button>
        </section>

        {/* 2. Делегация к соседу */}
        <section
          className="parchment-panel rounded-2xl p-3 space-y-2.5"
          style={PARCHMENT_DECREE_STYLE}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="font-serif-title text-[16px] font-bold text-[#241911] leading-snug">
                  Делегация к соседу
                </h3>
                {hasPeacemaker ? (
                  <span
                    className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase leading-none"
                    style={{
                      color: '#186E48',
                      backgroundColor: 'rgba(24, 110, 72, 0.14)',
                      border: '1px solid rgba(24, 110, 72, 0.45)'
                    }}
                  >
                    Миротворец
                  </span>
                ) : (
                  <span
                    className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase leading-none"
                    style={{
                      color: '#1D5F8F',
                      backgroundColor: 'rgba(29, 95, 143, 0.12)',
                      border: '1px solid rgba(29, 95, 143, 0.38)'
                    }}
                  >
                    Дипломатия
                  </span>
                )}
              </div>
              <p className="font-ui text-[10px] font-semibold text-[#5E4B39] mt-0.5">
                {isSelectedNeighborAtWar && (
                  <span className="text-[#9E2A2B] font-bold">−20% усталости тыла · </span>
                )}
                <span className="text-[#1D5F8F] font-bold">+1 отношения</span> ·{' '}
                <span>{hasPeacemaker ? '−3 Казны · +6 Народа' : '−5 Казны · +4 Народа'}</span>
              </p>
            </div>
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(135deg, #DDECF7 0%, #BBD6EA 100%)',
                border: '1px solid #1D5F8F'
              }}
            >
              <SmallPixelIcon name="history" color="#1D5F8F" size={13} />
            </span>
          </div>

          {neighbors.length > 0 ? (
            <div
              className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5 pr-6"
              style={{
                WebkitMaskImage: 'linear-gradient(to right, black 82%, transparent 100%)',
                maskImage: 'linear-gradient(to right, black 82%, transparent 100%)'
              }}
            >
              {neighbors.map((neighbor) => {
                const isSelected = neighbor.nationId === activeNeighborId;
                const statusInfo = STATUS_META[neighbor.status];
                return (
                  <button
                    key={neighbor.nationId}
                    type="button"
                    onClick={() => setSelectedNeighborId(neighbor.nationId)}
                    className="shrink-0 px-2.5 py-1.5 rounded-xl text-left transition-all cursor-pointer min-w-[98px] max-w-[132px]"
                    style={
                      isSelected
                        ? {
                            background: 'linear-gradient(180deg, #E6F0F8 0%, #CEE2F2 100%)',
                            border: '1.5px solid #1D5F8F',
                            boxShadow: '0 3px 8px rgba(29, 95, 143, 0.16)'
                          }
                        : {
                            background: 'rgba(255, 250, 238, 0.65)',
                            border: '1px solid rgba(181, 139, 66, 0.45)'
                          }
                    }
                  >
                    <div className="font-ui text-[10px] font-bold text-[#241911] truncate">
                      {neighbor.shortName || neighbor.name}
                    </div>
                    <div className="flex items-center justify-between gap-1 mt-1">
                      <span
                        className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase leading-none truncate"
                        style={{
                          color: statusInfo.color,
                          backgroundColor: statusInfo.bg,
                          border: `1px solid ${statusInfo.border}`
                        }}
                      >
                        {statusInfo.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              className="font-body text-[11px] text-[#5E4B39] rounded-xl px-3 py-2"
              style={{
                backgroundColor: 'rgba(255, 250, 238, 0.65)',
                border: '1px solid rgba(181, 139, 66, 0.4)'
              }}
            >
              Нет доступных соседей для переговоров.
            </div>
          )}

          <button
            type="button"
            disabled={isOnCooldown || !activeNeighborId}
            onClick={() => onExecute('diplomatic_envoy', activeNeighborId)}
            className="reigns-btn w-full py-2.5 font-ui text-[11px] font-bold tracking-wider uppercase cursor-pointer"
            style={
              isOnCooldown || !activeNeighborId
                ? DISABLED_BTN_STYLE
                : {
                    background: 'linear-gradient(180deg, #2778B0 0%, #195580 100%)',
                    border: '1px solid #144365',
                    color: '#FBF4E5',
                    boxShadow: 'inset 0 1px 0 rgba(190, 224, 248, 0.4), 0 4px 10px rgba(25, 85, 128, 0.28)'
                  }
            }
          >
            Отправить делегацию
          </button>
        </section>

        {/* 3. Внеплановые учения */}
        <section
          className="parchment-panel rounded-2xl p-3 space-y-2.5"
          style={PARCHMENT_DECREE_STYLE}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="font-serif-title text-[16px] font-bold text-[#241911] leading-snug">
                  Внеплановые учения
                </h3>
                {hasHawk ? (
                  <span
                    className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase leading-none"
                    style={{
                      color: '#9E2A2B',
                      backgroundColor: 'rgba(158, 42, 43, 0.14)',
                      border: '1px solid rgba(158, 42, 43, 0.45)'
                    }}
                  >
                    Ястреб
                  </span>
                ) : (
                  <span
                    className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase leading-none"
                    style={{
                      color: '#9E2A2B',
                      backgroundColor: 'rgba(158, 42, 43, 0.12)',
                      border: '1px solid rgba(158, 42, 43, 0.36)'
                    }}
                  >
                    Армия
                  </span>
                )}
              </div>
              <p className="font-ui text-[10px] font-semibold text-[#5E4B39] mt-0.5">
                <span className="text-[#9E2A2B] font-bold">
                  {hasHawk ? '+10 к Силе' : '+8 к Силе'}
                </span>{' '}
                · +1 фронт (в войне) · −6 Казны · −4 Народа
              </p>
            </div>
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(135deg, #F5D5D5 0%, #E3B0B1 100%)',
                border: '1px solid #9E2A2B'
              }}
            >
              <SmallPixelIcon name="bolt" color="#9E2A2B" size={13} />
            </span>
          </div>

          <button
            type="button"
            disabled={isOnCooldown}
            onClick={() => onExecute('snap_drills')}
            className="reigns-btn w-full py-2.5 font-ui text-[11px] font-bold tracking-wider uppercase cursor-pointer"
            style={
              isOnCooldown
                ? DISABLED_BTN_STYLE
                : {
                    background: 'linear-gradient(180deg, #B53536 0%, #862021 100%)',
                    border: '1px solid #6D191A',
                    color: '#FBF4E5',
                    boxShadow: 'inset 0 1px 0 rgba(255, 198, 198, 0.35), 0 4px 10px rgba(134, 32, 33, 0.3)'
                  }
            }
          >
            Провести учения
          </button>
        </section>

        {/* 4. Тайный аудит */}
        <section
          className="parchment-panel rounded-2xl p-3 space-y-2.5"
          style={PARCHMENT_DECREE_STYLE}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="font-serif-title text-[16px] font-bold text-[#241911] leading-snug">
                  Тайный аудит
                </h3>
                <span
                  className="px-1.5 py-0.5 rounded-full font-ui text-[8px] font-bold uppercase leading-none"
                  style={{
                    color: '#186E48',
                    backgroundColor: 'rgba(24, 110, 72, 0.13)',
                    border: '1px solid rgba(24, 110, 72, 0.4)'
                  }}
                >
                  Контроль
                </span>
              </div>
              <p className="font-ui text-[10px] font-semibold text-[#5E4B39] mt-0.5">
                <span className="text-[#186E48] font-bold">снять 1 скандал</span> или −1 эскалации ·
                −6 Силы · −4 Казны
              </p>
            </div>
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(135deg, #D5EDE1 0%, #B1DAC6 100%)',
                border: '1px solid #186E48'
              }}
            >
              <SmallPixelIcon name="target" color="#186E48" size={13} />
            </span>
          </div>

          <button
            type="button"
            disabled={isOnCooldown}
            onClick={() => onExecute('secret_audit')}
            className="reigns-btn w-full py-2.5 font-ui text-[11px] font-bold tracking-wider uppercase cursor-pointer"
            style={
              isOnCooldown
                ? DISABLED_BTN_STYLE
                : {
                    background: 'linear-gradient(180deg, #1E7D54 0%, #14583B 100%)',
                    border: '1px solid #0E412B',
                    color: '#FBF4E5',
                    boxShadow: 'inset 0 1px 0 rgba(182, 238, 212, 0.35), 0 4px 10px rgba(20, 88, 59, 0.28)'
                  }
            }
          >
            Запустить аудит
          </button>
        </section>
      </div>
    </div>
  );
}
