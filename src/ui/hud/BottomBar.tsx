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

function DockRivet({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute w-[4.5px] h-[4.5px] rounded-full ${className}`}
      style={{
        background:
          'radial-gradient(circle at 35% 32%, #FFF0C2 0%, #C69B4B 48%, #5E4014 100%)',
        boxShadow: '0 1px 1px rgba(0,0,0,0.65)'
      }}
    />
  );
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
    <footer className="walnut-dock relative z-20 px-2.5 pt-2 pb-2.5 shrink-0">
      <DockRivet className="top-[5px] left-[6px]" />
      <DockRivet className="top-[5px] right-[6px]" />
      <DockRivet className="bottom-[5px] left-[6px]" />
      <DockRivet className="bottom-[5px] right-[6px]" />

      {/* Невидимый фон для закрытия шторки по тапу мимо и блокировки перетаскивания карты */}
      {openDrawer !== 'none' && (
        <div
          aria-hidden="true"
          onClick={() => setOpenDrawer('none')}
          onPointerDown={(e) => e.stopPropagation()}
          className="fixed inset-0 z-20 touch-none"
        />
      )}

      {/* Всплывающая пергаментная карточка-шторка с эспрессо-чернилами */}
      {openDrawer !== 'none' && (
        <div
          className="absolute bottom-full left-2.5 right-2.5 mb-2 p-3 rounded-[12px] text-left z-30"
          style={{
            background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
            border: '1.5px solid #B58B42',
            boxShadow:
              '0 14px 32px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 252, 240, 0.92)'
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] rounded-[9px] border border-[#B58B42]/40"
          />
          <div className="relative z-10">
            {openDrawer === 'buff' && (buff || activeTraits.length > 0) && (
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-ui text-xs font-bold text-[#8E631D]">
                    {buff ? `Аппарат: ${buff.name}` : 'Репутация правителя'}
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenDrawer('none')}
                    aria-label="Закрыть"
                    className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full flex items-center justify-center bg-[#E6D5B4] border border-[#B58B42]/70 text-[#241911] hover:bg-[#DEC9A0] text-[11px] font-bold cursor-pointer shrink-0"
                  >
                    ✕
                  </button>
                </div>
                {buff && (
                  <div className="font-body text-[11.5px] text-[#241911] leading-snug">
                    {buff.description}
                  </div>
                )}
                {activeTraits.length > 0 && (
                  <div className="pt-2 border-t border-[#B58B42]/40 space-y-1.5">
                    <div className="font-ui text-[9.5px] font-bold uppercase tracking-wider text-[#5E4B39]">
                      Черты репутации
                    </div>
                    {activeTraits.map((trait) => (
                      <div key={trait.id} className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="font-ui text-[8.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full border border-[#8E631D]/60 bg-[#E8D8B8] text-[#241911]">
                            {trait.badge}
                          </span>
                          <span className="font-ui text-[11px] font-bold text-[#241911]">
                            {trait.name}
                          </span>
                        </div>
                        <div className="font-body text-[11px] text-[#5E4B39] leading-snug">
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
                  <div className="font-ui text-xs font-bold text-[#8E631D]">
                    Назревающие последствия
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenDrawer('none')}
                    aria-label="Закрыть"
                    className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full flex items-center justify-center bg-[#E6D5B4] border border-[#B58B42]/70 text-[#241911] hover:bg-[#DEC9A0] text-[11px] font-bold cursor-pointer shrink-0"
                  >
                    ✕
                  </button>
                </div>
                <div className="space-y-1">
                  {gameState.delayedEvents.map((e) => (
                    <div key={e.id} className="font-body text-[11.5px] text-[#241911] leading-snug">
                      • {e.tickerStages[0] ?? 'Событие'}{' '}
                      <span className="text-[#8E631D] font-ui font-bold text-[10px]">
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
                    <span className="font-ui text-xs font-bold text-[#8E631D]">Задачи срока</span>
                    <span className="font-ui text-[10px] font-bold text-[#186E48]">
                      {completedCount}/{objectives.length}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenDrawer('none')}
                    aria-label="Закрыть"
                    className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full flex items-center justify-center bg-[#E6D5B4] border border-[#B58B42]/70 text-[#241911] hover:bg-[#DEC9A0] text-[11px] font-bold cursor-pointer shrink-0"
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
                            className={`font-ui text-[11px] font-bold flex items-center gap-1 ${
                              obj.completed ? 'text-[#186E48]' : 'text-[#241911]'
                            }`}
                          >
                            {obj.completed && <SmallPixelIcon name="check" color="#186E48" size={12} />}
                            {obj.title}
                          </span>
                          <span className="font-ui text-[9.5px] font-semibold text-[#5E4B39] shrink-0 tabular-nums">
                            {obj.completed ? `+${obj.rewardPoints}` : `${obj.progress}/${obj.target}`}
                          </span>
                        </div>
                        <div className="font-body text-[10.5px] text-[#5E4B39] leading-tight">
                          {obj.description}
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#DCC9A6] overflow-hidden mt-0.5 border border-[#B58B42]/35">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${obj.completed ? 100 : pct}%`,
                              backgroundColor: obj.completed ? '#186E48' : '#B58B42'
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
                  <div className="font-ui text-xs font-bold text-[#8E631D]">
                    {selectedPolicy.def.name}
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenDrawer('none')}
                    aria-label="Закрыть"
                    className="w-6 h-6 -mt-0.5 -mr-0.5 rounded-full flex items-center justify-center bg-[#E6D5B4] border border-[#B58B42]/70 text-[#241911] hover:bg-[#DEC9A0] text-[11px] font-bold cursor-pointer shrink-0"
                  >
                    ✕
                  </button>
                </div>
                <div className="font-body text-[11.5px] text-[#241911] leading-snug">
                  {selectedPolicy.def.description}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Полоса активных указов/политик на пергаментных чипах */}
      {activePolicies.length > 0 && (
        <div
          className="flex items-center gap-1 overflow-x-auto no-scrollbar mb-1.5 pr-3"
          style={{
            maskImage: 'linear-gradient(90deg, #000 0, #000 calc(100% - 14px), transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, #000 0, #000 calc(100% - 14px), transparent 100%)'
          }}
        >
          {activePolicies.map(({ inst, def }) => (
            <button
              key={inst.modifierId}
              type="button"
              onClick={() => toggle(inst.modifierId)}
              className={`flex items-center gap-1 px-2 h-[22px] rounded-full border shrink-0 cursor-pointer transition-all ${
                openDrawer === inst.modifierId
                  ? 'border-[#F0D284] shadow-[0_0_8px_rgba(240,210,132,0.45)]'
                  : 'border-[#B58B42]'
              }`}
              style={{
                background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)'
              }}
            >
              <span className="font-ui text-[9px] font-bold text-[#241911] whitespace-nowrap">
                {def.shortLabel}
              </span>
              {inst.remainingTurns !== null && (
                <span className="font-ui text-[8.5px] font-extrabold text-[#8E631D] tabular-nums">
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
              className={`flex items-center gap-1 px-2 h-9 rounded-full border shrink-0 cursor-pointer transition-all ${
                openDrawer === 'buff'
                  ? 'border-[#F0D284] shadow-[0_0_8px_rgba(240,210,132,0.4)]'
                  : 'border-[#C69B4B]/70'
              }`}
              style={{
                background: 'linear-gradient(180deg, #4E3320 0%, #2C1C11 100%)',
                boxShadow: 'inset 0 1px 0 rgba(248, 240, 223, 0.2)'
              }}
            >
              <SmallPixelIcon name="star" color="#F0D284" size={11} />
              <span className="font-ui text-[9.5px] font-bold text-[#F8F0DF] tracking-wide whitespace-nowrap">
                {buff.shortLabel}
              </span>
            </button>
          )}

          {objectives.length > 0 && (
            <button
              type="button"
              onClick={() => toggle('objectives')}
              className={`flex items-center gap-1 px-2 h-9 rounded-full border shrink-0 cursor-pointer transition-all ${
                openDrawer === 'objectives'
                  ? 'border-[#7BD6A7]'
                  : completedCount === objectives.length
                    ? 'border-[#3EC98A]/80'
                    : 'border-[#C69B4B]/55'
              }`}
              style={{
                background:
                  completedCount === objectives.length
                    ? 'linear-gradient(180deg, #1E6A47 0%, #13462F 100%)'
                    : 'linear-gradient(180deg, #4A311F 0%, #2A1B10 100%)'
              }}
              title="Задачи срока"
            >
              <SmallPixelIcon
                name="target"
                color={completedCount === objectives.length ? '#9CF0C3' : '#F0D284'}
                size={12}
              />
              <span
                className={`font-ui text-[10px] font-bold tabular-nums ${
                  completedCount === objectives.length ? 'text-[#EBFBF2]' : 'text-[#F8F0DF]'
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
              className={`flex items-center gap-1 px-2 h-9 rounded-full border shrink-0 cursor-pointer transition-all ${
                openDrawer === 'consequences'
                  ? 'border-[#F0D284]'
                  : 'border-[#C69B4B]/65'
              }`}
              style={{
                background: 'linear-gradient(180deg, #5C2C20 0%, #361811 100%)'
              }}
              title="Отложенные последствия"
            >
              <SmallPixelIcon name="history" color="#F0D284" size={12} />
              <span className="font-ui text-[10px] font-bold text-[#F8F0DF] tabular-nums">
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
              className="flex items-center gap-1 px-1.5 h-9 rounded-full border border-[#C69B4B]/65 bg-[#2B1B11] text-[#F0D284] shrink-0 cursor-pointer transition-colors"
            >
              <span className="font-ui text-[8.5px] font-bold uppercase tracking-wider whitespace-nowrap">
                {trait.badge}
              </span>
            </button>
          ))}
        </div>

        {/* Кнопка Совета + блестящая латунная плашка Козыря */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setCabinetOpen(true)}
            className="reigns-btn px-2.5 h-9 rounded-full flex items-center gap-1 shrink-0 cursor-pointer font-ui text-[9.5px] font-bold tracking-wider border"
            style={
              cabinetReady
                ? {
                    background: 'linear-gradient(180deg, #1E6D49 0%, #134730 100%)',
                    borderColor: '#C69B4B',
                    color: '#F8F0DF',
                    boxShadow: 'inset 0 1px 0 rgba(255,250,235,0.22), 0 2px 6px rgba(0,0,0,0.4)'
                  }
                : {
                    background: 'linear-gradient(180deg, #3A271A 0%, #24170E 100%)',
                    borderColor: 'rgba(198,155,75,0.3)',
                    color: '#D9C7A8'
                  }
            }
            title="Совет при правителе (активные приказы)"
          >
            <SmallPixelIcon
              name="briefcase"
              color={cabinetReady ? '#F0D284' : '#BFA886'}
              size={12}
            />
            <span>{cabinetReady ? 'СОВЕТ' : `${cabinetCd}м`}</span>
          </button>
          {trump && (
            <button
              type="button"
              onClick={() => useTrump()}
              disabled={!trumpReady}
              className={`reigns-btn px-2.5 h-9 rounded-full flex items-center gap-1 shrink-0 cursor-pointer font-ui text-[9.5px] font-extrabold tracking-wide border ${
                trumpReady
                  ? 'gold-shimmer text-[#241911] border-[#6E4E1B]'
                  : 'text-[#D9C7A8] border-[#C69B4B]/28'
              }`}
              style={
                !trumpReady
                  ? { background: 'linear-gradient(180deg, #3A271A 0%, #24170E 100%)' }
                  : { boxShadow: '0 2px 8px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,252,235,0.6)' }
              }
              title={trump.description}
            >
              <SmallPixelIcon
                name="bolt"
                color={trumpReady ? '#241911' : '#BFA886'}
                size={12}
              />
              <span className="whitespace-nowrap">{trumpReady ? trump.shortName : `${cd}м`}</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
