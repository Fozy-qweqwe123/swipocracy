import { useEffect, useState } from 'react';
import { CONTENT_DB } from '../../content/decks';
import { REPUTATION_TRAITS } from '../../content/reputation';
import type { Character, GameState } from '../../engine/types';
import { SmallPixelIcon } from '../../pixel-art/icons';
import { useGameStore } from '../../store/useGameStore';

interface BottomBarProps {
  gameState: GameState;
  speaker?: Character;
  isSelfDeepfake?: boolean;
}

export function BottomBar({ gameState }: BottomBarProps) {
  const { useTrump, setCabinetOpen } = useGameStore();
  const [openDrawer, setOpenDrawer] = useState<'none' | 'buff' | 'consequences' | 'objectives' | string>('none');
  const cabinetCd = gameState.cabinetActionCooldown ?? 0;
  const cabinetReady = cabinetCd <= 0;

  useEffect(() => {
    setOpenDrawer('none');
  }, [gameState.turn, gameState.lastShiftId]);

  const leader = CONTENT_DB.leaders.find((l) => l.id === gameState.leaderId);
  const nation = gameState.nationId
    ? CONTENT_DB.nations.find((n) => n.id === gameState.nationId)
    : undefined;
  const activeBuffMod = gameState.activeModifiers
    .map((m) => CONTENT_DB.modifiers[m.modifierId])
    .find((m) => m?.kind === 'leader_buff');
  const buff =
    activeBuffMod ??
    (gameState.mode === 'nation' && nation
      ? CONTENT_DB.modifiers[nation.selectionBuffModifierId]
      : leader
        ? CONTENT_DB.modifiers[leader.selectionBuffModifierId]
        : null);
  const trump = CONTENT_DB.trumps[gameState.activeTrump.trumpId];
  const cd = gameState.activeTrump.cooldownRemaining;
  const trumpReady = cd <= 0;

  const activePolicies = gameState.activeModifiers
    .filter((inst) => CONTENT_DB.modifiers[inst.modifierId]?.kind !== 'leader_buff')
    .map((inst) => ({ inst, def: CONTENT_DB.modifiers[inst.modifierId] }))
    .filter((entry) => Boolean(entry.def))
    .slice(0, 3);

  const activeTraits = (gameState.activeTraits ?? [])
    .map((traitId) => REPUTATION_TRAITS[traitId])
    .filter(Boolean);

  const hasPendingConsequences = gameState.delayedEvents.length > 0;
  const objectives = gameState.objectives ?? [];
  const completedCount = objectives.filter((o) => o.completed).length;

  const toggle = (key: string) => setOpenDrawer((prev) => (prev === key ? 'none' : key));

  const selectedPolicy = activePolicies.find((p) => p.inst.modifierId === openDrawer);

  return (
    <footer className="relative z-20 px-3 pt-2 pb-2.5 bg-[#141219]/95 border-t border-[#F6F2EA]/10 shrink-0">
      {/* Невидимый фон для закрытия шторки по тапу мимо и блокировки перетаскивания карты */}
      {openDrawer !== 'none' && (
        <div
          aria-hidden="true"
          onClick={() => setOpenDrawer('none')}
          onPointerDown={(e) => e.stopPropagation()}
          className="fixed inset-0 z-20 touch-none"
        />
      )}

      {openDrawer !== 'none' && (
        <div className="absolute bottom-full left-3 right-3 mb-2 p-3 rounded-2xl bg-[#24202E]/98 border border-[#E6B85C]/45 shadow-2xl text-left z-30 backdrop-blur-md">
          {openDrawer === 'buff' && (buff || activeTraits.length > 0) && (
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="font-ui text-xs font-bold text-[#E6B85C]">
                  {buff ? `Бафф: ${buff.name}` : 'Репутация правителя'}
                </div>
                <button
                  type="button"
                  onClick={() => setOpenDrawer('none')}
                  aria-label="Закрыть"
                  className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full flex items-center justify-center bg-[#141218]/70 text-[#A39BAE] hover:text-[#F6F2EA] text-xs cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>
              {buff && (
                <div className="font-body text-[11.5px] text-[#F6F2EA]/90 leading-snug">
                  {buff.description}
                </div>
              )}
              {activeTraits.length > 0 && (
                <div className="pt-2 border-t border-[#F6F2EA]/10 space-y-1.5">
                  <div className="font-ui text-[9.5px] font-bold uppercase tracking-wider text-[#A39BAE]">
                    Черты репутации
                  </div>
                  {activeTraits.map((trait) => (
                    <div key={trait.id} className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="font-ui text-[8.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full border"
                          style={{
                            color: trait.accentHex,
                            borderColor: `${trait.accentHex}66`,
                            backgroundColor: `${trait.accentHex}18`
                          }}
                        >
                          {trait.badge}
                        </span>
                        <span className="font-ui text-[11px] font-semibold text-[#F6F2EA]">
                          {trait.name}
                        </span>
                      </div>
                      <div className="font-body text-[11px] text-[#D8D0C5]/85 leading-snug">
                        {trait.description}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {openDrawer === 'consequences' && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="font-ui text-xs font-bold text-[#E6B85C]">
                  Назревающие последствия
                </div>
                <button
                  type="button"
                  onClick={() => setOpenDrawer('none')}
                  aria-label="Закрыть"
                  className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full flex items-center justify-center bg-[#141218]/70 text-[#A39BAE] hover:text-[#F6F2EA] text-xs cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-1">
                {gameState.delayedEvents.map((e) => (
                  <div key={e.id} className="font-body text-[11.5px] text-[#F6F2EA]/90 leading-snug">
                    • {e.tickerStages[0] ?? 'Событие'}{' '}
                    <span className="text-[#E6B85C] font-ui text-[10px]">
                      (через {Math.max(1, e.triggerTurn - gameState.turn)} мес.)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {openDrawer === 'objectives' && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-ui text-xs font-bold text-[#E6B85C]">Задачи срока</span>
                  <span className="font-ui text-[10px] font-bold text-[#3EC98A]">
                    {completedCount}/{objectives.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenDrawer('none')}
                  aria-label="Закрыть"
                  className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full flex items-center justify-center bg-[#141218]/70 text-[#A39BAE] hover:text-[#F6F2EA] text-xs cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-2">
                {objectives.map((obj) => {
                  const pct = Math.min(100, Math.round((obj.progress / Math.max(1, obj.target)) * 100));
                  return (
                    <div key={obj.id} className="space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-ui text-[11px] font-semibold flex items-center gap-1 ${
                            obj.completed ? 'text-[#3EC98A]' : 'text-[#F6F2EA]'
                          }`}
                        >
                          {obj.completed && <SmallPixelIcon name="check" color="#3EC98A" size={12} />}
                          {obj.title}
                        </span>
                        <span className="font-ui text-[9.5px] text-[#A39BAE] shrink-0">
                          {obj.completed ? `+${obj.rewardPoints}` : `${obj.progress}/${obj.target}`}
                        </span>
                      </div>
                      <div className="font-body text-[10.5px] text-[#A39BAE] leading-tight">
                        {obj.description}
                      </div>
                      <div className="w-full h-1 rounded-full bg-[#121017] overflow-hidden mt-0.5">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${obj.completed ? 100 : pct}%`,
                            backgroundColor: obj.completed ? '#3EC98A' : '#E6B85C'
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {selectedPolicy && (
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <div className="font-ui text-xs font-bold text-[#E6B85C]">
                  {selectedPolicy.def.name}
                </div>
                <button
                  type="button"
                  onClick={() => setOpenDrawer('none')}
                  aria-label="Закрыть"
                  className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full flex items-center justify-center bg-[#141218]/70 text-[#A39BAE] hover:text-[#F6F2EA] text-xs cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>
              <div className="font-body text-[11.5px] text-[#F6F2EA]/90 leading-snug">
                {selectedPolicy.def.description}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Выделенная полоса активных законов/политик — никогда не прячется под СОВЕТ */}
      {activePolicies.length > 0 && (
        <div
          className="flex items-center gap-1 overflow-x-auto no-scrollbar mb-1.5 pr-3"
          style={{
            maskImage: 'linear-gradient(90deg, #000 0, #000 calc(100% - 16px), transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, #000 0, #000 calc(100% - 16px), transparent 100%)'
          }}
        >
          {activePolicies.map(({ inst, def }) => (
            <button
              key={inst.modifierId}
              type="button"
              onClick={() => toggle(inst.modifierId)}
              className={`flex items-center gap-1 px-2 h-6 rounded-full border shrink-0 cursor-pointer transition-colors ${
                openDrawer === inst.modifierId
                  ? 'bg-[#2E273B] border-[#E6B85C]/70'
                  : 'bg-[#1E1A26] border-[#F6F2EA]/15'
              }`}
            >
              <span className="font-ui text-[9px] font-medium text-[#F6F2EA]/90 whitespace-nowrap">
                {def.shortLabel}
              </span>
              {inst.remainingTurns !== null && (
                <span className="font-ui text-[9px] text-[#E6B85C] tabular-nums">
                  {inst.remainingTurns}м
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1 min-w-0 overflow-x-auto no-scrollbar">
          {buff && (
            <button
              type="button"
              onClick={() => toggle('buff')}
              className={`flex items-center gap-1 px-2 h-9 rounded-full border shrink-0 cursor-pointer transition-colors ${
                openDrawer === 'buff'
                  ? 'bg-[#2E273B] border-[#E6B85C]'
                  : 'bg-[#24202E] border-[#E6B85C]/40'
              }`}
            >
              <SmallPixelIcon name="star" color="#E6B85C" size={11} />
              <span className="font-ui text-[9.5px] font-semibold text-[#F6F2EA] tracking-wide">
                {buff.shortLabel}
              </span>
            </button>
          )}

          {objectives.length > 0 && (
            <button
              type="button"
              onClick={() => toggle('objectives')}
              className={`flex items-center gap-1 px-2 h-9 rounded-full border shrink-0 cursor-pointer transition-colors ${
                openDrawer === 'objectives'
                  ? 'bg-[#202B27] border-[#3EC98A]'
                  : completedCount === objectives.length
                    ? 'bg-[#182620] border-[#3EC98A]/60'
                    : 'bg-[#1E1A26] border-[#F6F2EA]/15'
              }`}
              title="Задачи срока"
            >
              <SmallPixelIcon
                name="target"
                color={completedCount === objectives.length ? '#3EC98A' : '#E6B85C'}
                size={12}
              />
              <span
                className={`font-ui text-[10px] font-bold tabular-nums ${
                  completedCount === objectives.length ? 'text-[#3EC98A]' : 'text-[#F6F2EA]'
                }`}
              >
                {completedCount}/{objectives.length}
              </span>
            </button>
          )}

          {hasPendingConsequences && (
            <button
              type="button"
              onClick={() => toggle('consequences')}
              className={`flex items-center gap-1 px-2 h-9 rounded-full border shrink-0 cursor-pointer transition-colors ${
                openDrawer === 'consequences'
                  ? 'bg-[#362432] border-[#E6B85C]'
                  : 'bg-[#2A2029] border-[#E6B85C]/35'
              }`}
              title="Отложенные последствия"
            >
              <SmallPixelIcon name="history" color="#E6B85C" size={12} />
              <span className="font-ui text-[10px] font-bold text-[#E6B85C] tabular-nums">
                {gameState.delayedEvents.length}
              </span>
            </button>
          )}

          {activeTraits.map((trait) => (
            <button
              key={trait.id}
              type="button"
              onClick={() => toggle('buff')}
              title={`${trait.name}: ${trait.description}`}
              className="flex items-center gap-1 px-1.5 h-9 rounded-full border shrink-0 cursor-pointer transition-colors"
              style={{
                backgroundColor: `${trait.accentHex}18`,
                borderColor: `${trait.accentHex}66`,
                color: trait.accentHex
              }}
            >
              <span className="font-ui text-[8.5px] font-bold uppercase tracking-wider whitespace-nowrap">
                {trait.badge}
              </span>
            </button>
          ))}
        </div>

        {/* Кнопка Совета + Козыря */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setCabinetOpen(true)}
            className={`reigns-btn px-2.5 h-9 rounded-full flex items-center gap-1 shrink-0 cursor-pointer font-ui text-[9.5px] font-bold tracking-wider border ${
              cabinetReady
                ? 'bg-[#202B27] border-[#3EC98A]/55 text-[#3EC98A]'
                : 'bg-[#211D2A] border-[#F6F2EA]/10 text-[#A39BAE]'
            }`}
            title="Совет при правителе (активные приказы)"
          >
            <SmallPixelIcon
              name="briefcase"
              color={cabinetReady ? '#3EC98A' : '#A39BAE'}
              size={12}
            />
            <span>{cabinetReady ? 'СОВЕТ' : `${cabinetCd}м`}</span>
          </button>
          {trump && (
            <button
              type="button"
              onClick={() => useTrump()}
              disabled={!trumpReady}
              className={`reigns-btn px-3 h-9 rounded-full flex items-center gap-1 shrink-0 cursor-pointer font-ui text-[10px] font-bold tracking-wider ${
                trumpReady
                  ? 'gold-shimmer text-[#141218]'
                  : 'bg-[#211D2A] text-[#A39BAE] border border-[#F6F2EA]/10'
              }`}
              title={trump.description}
            >
              <SmallPixelIcon
                name="bolt"
                color={trumpReady ? '#141218' : '#A39BAE'}
                size={12}
              />
              <span>{trumpReady ? trump.shortName : `${cd}м`}</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
