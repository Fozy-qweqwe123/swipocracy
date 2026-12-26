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

const STATUS_META: Record<NeighborStatus, { label: string; color: string; bg: string }> = {
  ally: { label: 'Союзник', color: '#3EC98A', bg: 'rgba(62,201,138,0.16)' },
  trade: { label: 'Торговля', color: '#4BBFE0', bg: 'rgba(75,191,224,0.16)' },
  neutral: { label: 'Нейтрал', color: '#A39BAE', bg: 'rgba(163,155,174,0.16)' },
  tense: { label: 'Напряжённо', color: '#E88D5C', bg: 'rgba(232,141,92,0.18)' },
  war: { label: 'Война', color: '#E5536A', bg: 'rgba(229,83,106,0.2)' }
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
    <div className="modal-enter absolute inset-0 z-50 bg-[#141218]/96 backdrop-blur-md flex flex-col p-4 overflow-hidden">
      {/* Шапка */}
      <div className="flex items-center justify-between pb-3 border-b border-[#F6F2EA]/10 shrink-0">
        <div className="min-w-0">
          <h2 className="font-serif-title text-xl font-bold text-[#F6F2EA] leading-tight truncate">
            Совет при правителе
          </h2>
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: isOnCooldown ? '#E88D5C' : '#3EC98A' }}
            />
            <span
              className="font-ui text-[10.5px] font-semibold tracking-wide"
              style={{ color: isOnCooldown ? '#E88D5C' : '#3EC98A' }}
            >
              {isOnCooldown
                ? `Перезарядка: ${gameState.cabinetActionCooldown} мес.`
                : 'Готово к приказу'}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1.5 rounded-full bg-[#262230] border border-[#F6F2EA]/12 font-ui text-xs font-semibold text-[#F6F2EA] cursor-pointer shrink-0 hover:brightness-110"
        >
          Закрыть
        </button>
      </div>

      {/* Список 4 действий */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar mt-3 space-y-2.5 pb-1">
        {/* 1. Вызвать на ковёр */}
        <section className="reigns-panel p-3 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-serif-title text-[16px] font-bold text-[#F6F2EA] leading-snug">
                Вызвать на ковёр
              </h3>
              <p className="font-ui text-[10px] font-semibold text-[#E6B85C] mt-0.5">
                +2 к лояльности · −6 Казны
              </p>
            </div>
            <span className="w-7 h-7 rounded-full bg-[#E6B85C]/15 border border-[#E6B85C]/35 flex items-center justify-center shrink-0">
              <SmallPixelIcon name="star" color="#E6B85C" size={13} />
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
              const loyColor = loy > 0 ? '#3EC98A' : loy < 0 ? '#E5536A' : '#A39BAE';
              return (
                <button
                  key={advisor.id}
                  type="button"
                  onClick={() => setSelectedAdvisorId(advisor.id)}
                  className={`shrink-0 w-[72px] flex flex-col items-center p-1.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#2A2436] border-[#E6B85C] shadow-[0_0_0_1px_rgba(230,184,92,0.35)]'
                      : 'bg-[#17141F] border-[#F6F2EA]/10 hover:border-[#F6F2EA]/25'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-[#F6F2EA]/15 shrink-0">
                    <PortraitView
                      src={advisor.portraitUrl}
                      alt={advisor.shortName}
                      isAnimated={false}
                      accentHex={advisor.accentHex}
                    />
                  </div>
                  <span className="font-ui text-[9.5px] font-semibold text-[#F6F2EA] mt-1 truncate w-full text-center">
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
            className={`reigns-btn w-full py-2.5 font-ui text-[11px] font-bold tracking-wider uppercase cursor-pointer ${
              isOnCooldown || !activeAdvisorId
                ? 'bg-[#24202E] text-[#A39BAE] border border-[#F6F2EA]/10'
                : 'gold-shimmer text-[#141218]'
            }`}
          >
            Вызвать на ковёр
          </button>
        </section>

        {/* 2. Делегация к соседу */}
        <section className="reigns-panel p-3 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="font-serif-title text-[16px] font-bold text-[#F6F2EA] leading-snug">
                  Делегация к соседу
                </h3>
                {hasPeacemaker && (
                  <span className="px-1.5 py-0.5 rounded-full font-ui text-[8.5px] font-bold uppercase leading-none text-[#3EC98A] bg-[#3EC98A]/16 border border-[#3EC98A]/45">
                    Миротворец
                  </span>
                )}
              </div>
              <p className="font-ui text-[10px] font-semibold text-[#4BBFE0] mt-0.5">
                {isSelectedNeighborAtWar ? '−20% усталости тыла · ' : ''}
                {hasPeacemaker
                  ? '+1 к отношениям · −3 Казны · +6 к Народу'
                  : '+1 к отношениям · −5 Казны · +4 к Народу'}
              </p>
            </div>
            <span className="w-7 h-7 rounded-full bg-[#4BBFE0]/15 border border-[#4BBFE0]/35 flex items-center justify-center shrink-0">
              <SmallPixelIcon name="history" color="#4BBFE0" size={13} />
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
                    className={`shrink-0 px-2.5 py-1.5 rounded-xl border text-left transition-all cursor-pointer min-w-[98px] max-w-[132px] ${
                      isSelected
                        ? 'bg-[#2A2436] border-[#E6B85C] shadow-[0_0_0_1px_rgba(230,184,92,0.35)]'
                        : 'bg-[#17141F] border-[#F6F2EA]/10 hover:border-[#F6F2EA]/25'
                    }`}
                  >
                    <div className="font-ui text-[10px] font-bold text-[#F6F2EA] truncate">
                      {neighbor.shortName || neighbor.name}
                    </div>
                    <div className="flex items-center justify-between gap-1 mt-1">
                      <span
                        className="px-1.5 py-0.5 rounded-full font-ui text-[8.5px] font-bold uppercase leading-none truncate"
                        style={{
                          color: statusInfo.color,
                          backgroundColor: statusInfo.bg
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
            <div className="font-body text-[11px] text-[#A39BAE] bg-[#17141F] rounded-xl px-3 py-2 border border-[#F6F2EA]/10">
              Нет доступных соседей для переговоров.
            </div>
          )}

          <button
            type="button"
            disabled={isOnCooldown || !activeNeighborId}
            onClick={() => onExecute('diplomatic_envoy', activeNeighborId)}
            className={`reigns-btn w-full py-2.5 font-ui text-[11px] font-bold tracking-wider uppercase cursor-pointer ${
              isOnCooldown || !activeNeighborId
                ? 'bg-[#24202E] text-[#A39BAE] border border-[#F6F2EA]/10'
                : 'bg-[#4BBFE0] text-[#141218]'
            }`}
          >
            Отправить делегацию
          </button>
        </section>

        {/* 3. Внеплановые учения */}
        <section className="reigns-panel p-3 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="font-serif-title text-[16px] font-bold text-[#F6F2EA] leading-snug">
                  Внеплановые учения
                </h3>
                {hasHawk && (
                  <span className="px-1.5 py-0.5 rounded-full font-ui text-[8.5px] font-bold uppercase leading-none text-[#E5536A] bg-[#E5536A]/18 border border-[#E5536A]/45">
                    Ястреб
                  </span>
                )}
              </div>
              <p className="font-ui text-[10px] font-semibold text-[#E5536A] mt-0.5">
                {hasHawk
                  ? '+10 к Силе · +1 фронт (в войне) · −6 Казны · −4 Народа'
                  : '+8 к Силе · +1 фронт (в войне) · −6 Казны · −4 Народа'}
              </p>
            </div>
            <span className="w-7 h-7 rounded-full bg-[#E5536A]/15 border border-[#E5536A]/35 flex items-center justify-center shrink-0">
              <SmallPixelIcon name="bolt" color="#E5536A" size={13} />
            </span>
          </div>

          <button
            type="button"
            disabled={isOnCooldown}
            onClick={() => onExecute('snap_drills')}
            className={`reigns-btn w-full py-2.5 font-ui text-[11px] font-bold tracking-wider uppercase cursor-pointer ${
              isOnCooldown
                ? 'bg-[#24202E] text-[#A39BAE] border border-[#F6F2EA]/10'
                : 'bg-[#E5536A] text-[#F6F2EA]'
            }`}
          >
            Провести учения
          </button>
        </section>

        {/* 4. Тайный аудит */}
        <section className="reigns-panel p-3 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-serif-title text-[16px] font-bold text-[#F6F2EA] leading-snug">
                Тайный аудит
              </h3>
              <p className="font-ui text-[10px] font-semibold text-[#E88D5C] mt-0.5">
                снять 1 скандал или −1 к эскалации кризиса · −6 Силы · −4 Казны
              </p>
            </div>
            <span className="w-7 h-7 rounded-full bg-[#E88D5C]/15 border border-[#E88D5C]/35 flex items-center justify-center shrink-0">
              <SmallPixelIcon name="target" color="#E88D5C" size={13} />
            </span>
          </div>

          <button
            type="button"
            disabled={isOnCooldown}
            onClick={() => onExecute('secret_audit')}
            className={`reigns-btn w-full py-2.5 font-ui text-[11px] font-bold tracking-wider uppercase cursor-pointer ${
              isOnCooldown
                ? 'bg-[#24202E] text-[#A39BAE] border border-[#F6F2EA]/10'
                : 'bg-[#E88D5C] text-[#141218]'
            }`}
          >
            Запустить аудит
          </button>
        </section>
      </div>
    </div>
  );
}
