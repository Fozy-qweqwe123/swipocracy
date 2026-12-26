import { useMemo, useState } from 'react';
import { NATIONS, SOUTH_STRAIT_META, scoreToNeighborStatus } from '../../content/nations';
import type { GameState, NationConfig, NeighborStatus } from '../../engine/types';

export interface WorldMapModalProps {
  open: boolean;
  gameState: GameState;
  onClose: () => void;
  onOpenCabinet?: () => void;
}

const STATUS_META: Record<
  NeighborStatus,
  { label: string; color: string; bg: string; border: string }
> = {
  ally: {
    label: 'Союз',
    color: '#3EC98A',
    bg: 'rgba(62, 201, 138, 0.16)',
    border: 'rgba(62, 201, 138, 0.5)'
  },
  trade: {
    label: 'Торговля',
    color: '#E6B85C',
    bg: 'rgba(230, 184, 92, 0.16)',
    border: 'rgba(230, 184, 92, 0.5)'
  },
  neutral: {
    label: 'Нейтрал',
    color: '#9CA3AF',
    bg: 'rgba(156, 163, 175, 0.14)',
    border: 'rgba(156, 163, 175, 0.42)'
  },
  tense: {
    label: 'Напряжение',
    color: '#FB923C',
    bg: 'rgba(251, 146, 60, 0.16)',
    border: 'rgba(251, 146, 60, 0.5)'
  },
  war: {
    label: 'Война',
    color: '#E5536A',
    bg: 'rgba(229, 83, 106, 0.2)',
    border: 'rgba(229, 83, 106, 0.65)'
  }
};

const STATUS_ORDER: NeighborStatus[] = ['ally', 'trade', 'neutral', 'tense', 'war'];

/** Стилизованные контуры суши вокруг mapPos каждой державы */
const NATION_POLYGONS: Record<string, string> = {
  nation_mediana: '122,94 156,82 192,90 202,118 184,148 144,152 118,132 114,108',
  nation_steppe: '216,120 258,108 296,126 300,156 276,174 226,166 212,142',
  nation_portonord: '30,36 74,18 118,34 114,68 88,88 46,82 22,58',
  nation_mountain: '204,34 252,20 296,42 292,76 262,92 216,84 198,62',
  nation_east_dragon: '234,182 276,176 310,194 306,226 272,234 238,220 226,198',
  nation_west_bloc: '14,128 52,114 88,130 92,164 68,186 28,180 10,154'
};

/** Полуостров / архипелаг Южного Пролива */
const SOUTH_STRAIT_POLYGON = '118,196 146,186 178,188 202,202 192,224 156,228 122,218';

function getStraitColors(controller: GameState['straitController']) {
  if (controller === 'player') {
    return {
      fill: 'rgba(62, 201, 138, 0.28)',
      stroke: '#3EC98A',
      dot: '#3EC98A',
      label: 'Под вашим контролем'
    };
  }
  if (controller === 'enemy') {
    return {
      fill: 'rgba(229, 83, 106, 0.30)',
      stroke: '#E5536A',
      dot: '#E5536A',
      label: 'Контролирует противник'
    };
  }
  return {
    fill: 'rgba(156, 163, 175, 0.20)',
    stroke: '#9CA3AF',
    dot: '#E6B85C',
    label: 'Спорная зона'
  };
}

function formatScore(score: number): string {
  if (score > 0) return `+${score}`;
  return `${score}`;
}

export function WorldMapModal({
  open,
  gameState,
  onClose,
  onOpenCabinet
}: WorldMapModalProps) {
  const playerNationId = gameState.nationId ?? 'nation_mediana';
  const playerNation: NationConfig =
    NATIONS.find((n) => n.id === playerNationId) ?? NATIONS[0];

  const defaultSelectedId = useMemo(() => {
    if (gameState.warTheater?.enemyNationId) {
      return gameState.warTheater.enemyNationId;
    }
    const firstNeighbor = NATIONS.find((n) => n.id !== playerNation.id);
    return firstNeighbor?.id ?? SOUTH_STRAIT_META.id;
  }, [gameState.warTheater?.enemyNationId, playerNation.id]);

  const [selectedId, setSelectedId] = useState<string>(defaultSelectedId);

  if (!open) return null;

  const resolveRelation = (targetId: string): { score: number; status: NeighborStatus } => {
    const existing = gameState.diplomacy[targetId];
    const isWarEnemy = gameState.warTheater?.enemyNationId === targetId;

    if (existing) {
      const score = Math.max(-3, Math.min(3, existing.score));
      const status: NeighborStatus = isWarEnemy ? 'war' : existing.status;
      return { score, status };
    }

    const fallbackScore = Math.max(
      -3,
      Math.min(3, playerNation.initialDiplomacy[targetId] ?? 0)
    );
    return {
      score: fallbackScore,
      status: scoreToNeighborStatus(fallbackScore, isWarEnemy)
    };
  };

  const selectedIsStrait = selectedId === SOUTH_STRAIT_META.id;
  const selectedNation = selectedIsStrait
    ? null
    : NATIONS.find((n) => n.id === selectedId) ?? playerNation;
  const selectedIsPlayer = !selectedIsStrait && selectedNation?.id === playerNation.id;
  const selectedRel = resolveRelation(selectedId);
  const selectedStatusMeta = STATUS_META[selectedRel.status];
  const straitColors = getStraitColors(gameState.straitController);

  const handleCabinetClick = () => {
    onClose();
    onOpenCabinet?.();
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#141218]/98 backdrop-blur-md flex flex-col p-4 overflow-hidden">
      {/* Шапка */}
      <div className="flex items-center justify-between pb-2.5 border-b border-[#F6F2EA]/10 shrink-0 gap-2">
        <div className="min-w-0">
          <h2 className="font-serif-title text-lg font-bold text-[#F6F2EA] leading-tight truncate">
            Карта региона
          </h2>
          <p className="font-ui text-[9.5px] text-[#A39BAE] truncate">
            {playerNation.name}
            {gameState.warTheater ? ` · Война: ${gameState.warTheater.enemyName}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1 rounded-full bg-[#262230] border border-[#F6F2EA]/12 font-ui text-xs font-semibold text-[#F6F2EA] cursor-pointer hover:brightness-110 shrink-0"
        >
          Закрыть
        </button>
      </div>

      {/* Основная прокручиваемая (на случай сверхмалых экранов) область */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar mt-2.5 flex flex-col gap-2.5">
        {/* SVG-карта */}
        <div className="relative rounded-2xl overflow-hidden border border-[#E6B85C]/25 bg-[#131724] shadow-[inset_0_0_24px_rgba(0,0,0,0.65)] shrink-0">
          <svg
            viewBox="0 0 320 240"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Стилизованная карта региона и соседних держав"
          >
            <defs>
              <radialGradient id="seaGlow" cx="50%" cy="48%" r="65%">
                <stop offset="0%" stopColor="#1B2236" />
                <stop offset="100%" stopColor="#0E121D" />
              </radialGradient>
              <filter id="nodeGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Бархатное море */}
            <rect x="0" y="0" width="320" height="240" fill="url(#seaGlow)" />

            {/* Тонкая золотая сетка координат */}
            <g stroke="#E6B85C" strokeOpacity="0.1" strokeWidth="0.6">
              {[40, 80, 120, 160, 200, 240, 280].map((x) => (
                <line key={`vg-${x}`} x1={x} y1="0" x2={x} y2="240" />
              ))}
              {[40, 80, 120, 160, 200].map((y) => (
                <line key={`hg-${y}`} x1="0" y1={y} x2="320" y2={y} />
              ))}
            </g>

            {/* Водные маршруты / декоративные дуги моря */}
            <path
              d="M 28 192 Q 160 168 292 184"
              fill="none"
              stroke="#4BBFE0"
              strokeOpacity="0.1"
              strokeWidth="0.9"
              strokeDasharray="3 5"
            />

            {/* Многоугольники держав */}
            {NATIONS.map((nation) => {
              const isPlayer = nation.id === playerNation.id;
              const isSelected = selectedId === nation.id;
              const rel = resolveRelation(nation.id);
              const fillColor = isPlayer
                ? 'rgba(230, 184, 92, 0.22)'
                : rel.status === 'war'
                  ? 'rgba(229, 83, 106, 0.22)'
                  : `${nation.accentHex}1F`;
              const strokeColor = isSelected
                ? '#F6F2EA'
                : isPlayer
                  ? '#E6B85C'
                  : rel.status === 'war'
                    ? '#E5536A'
                    : nation.accentHex;

              return (
                <polygon
                  key={`poly-${nation.id}`}
                  points={NATION_POLYGONS[nation.id]}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeOpacity={isSelected || isPlayer ? 0.9 : 0.45}
                  strokeWidth={isSelected ? 1.5 : isPlayer ? 1.25 : 0.85}
                  strokeLinejoin="round"
                  className="cursor-pointer transition-opacity"
                  onClick={() => setSelectedId(nation.id)}
                />
              );
            })}

            {/* Полуостров Южного Пролива */}
            <polygon
              points={SOUTH_STRAIT_POLYGON}
              fill={straitColors.fill}
              stroke={selectedIsStrait ? '#F6F2EA' : straitColors.stroke}
              strokeOpacity={selectedIsStrait ? 0.95 : 0.72}
              strokeWidth={selectedIsStrait ? 1.5 : 1}
              strokeDasharray="3 2"
              strokeLinejoin="round"
              className="cursor-pointer"
              onClick={() => setSelectedId(SOUTH_STRAIT_META.id)}
            />

            {/* Соединительные линии от державы игрока к соседям и проливу */}
            {NATIONS.filter((n) => n.id !== playerNation.id).map((nation) => {
              const rel = resolveRelation(nation.id);
              const color = STATUS_META[rel.status].color;
              const isWar = rel.status === 'war';
              const isSelected = selectedId === nation.id;

              return (
                <g key={`link-${nation.id}`}>
                  <line
                    x1={playerNation.mapPos.x}
                    y1={playerNation.mapPos.y}
                    x2={nation.mapPos.x}
                    y2={nation.mapPos.y}
                    stroke={color}
                    strokeWidth={isWar ? 2 : isSelected ? 1.9 : 1.3}
                    strokeOpacity={isWar ? 0.95 : isSelected ? 0.9 : 0.62}
                    strokeDasharray={isWar ? '5 4' : undefined}
                    strokeLinecap="round"
                  >
                    {isWar && (
                      <>
                        <animate
                          attributeName="stroke-dashoffset"
                          from="0"
                          to="-18"
                          dur="1.1s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="stroke-opacity"
                          values="0.5;1;0.5"
                          dur="1.2s"
                          repeatCount="indefinite"
                        />
                      </>
                    )}
                  </line>
                </g>
              );
            })}

            {/* Линия к Южному Проливу */}
            {(() => {
              const straitRel = resolveRelation(SOUTH_STRAIT_META.id);
              const isWar = straitRel.status === 'war';
              const color =
                gameState.straitController === 'player'
                  ? '#3EC98A'
                  : gameState.straitController === 'enemy'
                    ? '#E5536A'
                    : STATUS_META[straitRel.status].color;
              return (
                <line
                  x1={playerNation.mapPos.x}
                  y1={playerNation.mapPos.y}
                  x2={SOUTH_STRAIT_META.mapPos.x}
                  y2={SOUTH_STRAIT_META.mapPos.y}
                  stroke={color}
                  strokeWidth={isWar || selectedIsStrait ? 1.8 : 1.2}
                  strokeOpacity={0.78}
                  strokeDasharray={isWar ? '5 4' : '3 3'}
                >
                  {isWar && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0"
                      to="-18"
                      dur="1.1s"
                      repeatCount="indefinite"
                    />
                  )}
                </line>
              );
            })()}

            {/* Лаконичная роза ветров в левом нижнем углу */}
            <g transform="translate(27, 212)" opacity="0.65">
              <circle r="11" fill="none" stroke="#E6B85C" strokeWidth="0.6" strokeOpacity="0.5" />
              <polygon points="0,-10 2.2,-2 0,0 -2.2,-2" fill="#E6B85C" />
              <polygon points="0,10 2.2,2 0,0 -2.2,2" fill="#E6B85C" fillOpacity="0.4" />
              <polygon points="-10,0 -2,-2 0,0 -2,2" fill="#E6B85C" fillOpacity="0.4" />
              <polygon points="10,0 2,-2 0,0 2,2" fill="#E6B85C" fillOpacity="0.4" />
              <text
                y="-12.5"
                textAnchor="middle"
                fill="#E6B85C"
                fontSize="6.5"
                fontWeight="700"
                className="font-ui"
              >
                С
              </text>
            </g>

            {/* Узлы держав */}
            {NATIONS.map((nation) => {
              const isPlayer = nation.id === playerNation.id;
              const isSelected = selectedId === nation.id;
              const rel = resolveRelation(nation.id);
              const nodeColor = isPlayer ? '#E6B85C' : STATUS_META[rel.status].color;
              const labelY = nation.mapPos.y + 18;
              const labelX =
                nation.id === 'nation_west_bloc'
                  ? 54
                  : nation.id === 'nation_east_dragon'
                    ? 268
                    : nation.mapPos.x;

              return (
                <g
                  key={`node-${nation.id}`}
                  className="cursor-pointer"
                  onClick={() => setSelectedId(nation.id)}
                >
                  {/* Внешнее кольцо выделения */}
                  {(isSelected || isPlayer) && (
                    <circle
                      cx={nation.mapPos.x}
                      cy={nation.mapPos.y}
                      r={isPlayer ? 11 : 10}
                      fill="none"
                      stroke={isSelected ? '#F6F2EA' : '#E6B85C'}
                      strokeWidth={isSelected ? 1.5 : 1.1}
                      strokeOpacity={isSelected ? 0.95 : 0.7}
                      filter={isSelected || isPlayer ? 'url(#nodeGlow)' : undefined}
                    />
                  )}

                  {/* Основной кружок */}
                  <circle
                    cx={nation.mapPos.x}
                    cy={nation.mapPos.y}
                    r={isPlayer ? 7.5 : 6.2}
                    fill="#141218"
                    stroke={nodeColor}
                    strokeWidth={isPlayer ? 2.2 : 1.8}
                  />
                  <circle
                    cx={nation.mapPos.x}
                    cy={nation.mapPos.y}
                    r={isPlayer ? 3.2 : 2.6}
                    fill={nodeColor}
                  />

                  {/* Мини-корона для державы игрока */}
                  {isPlayer && (
                    <path
                      d={`M ${nation.mapPos.x - 5} ${nation.mapPos.y - 12} L ${nation.mapPos.x - 6} ${nation.mapPos.y - 17} L ${nation.mapPos.x - 2.3} ${nation.mapPos.y - 14.3} L ${nation.mapPos.x} ${nation.mapPos.y - 18.5} L ${nation.mapPos.x + 2.3} ${nation.mapPos.y - 14.3} L ${nation.mapPos.x + 6} ${nation.mapPos.y - 17} L ${nation.mapPos.x + 5} ${nation.mapPos.y - 12} Z`}
                      fill="#E6B85C"
                      stroke="#141218"
                      strokeWidth="0.6"
                      strokeLinejoin="round"
                    />
                  )}

                  {/* Невидимая увеличенная зона клика */}
                  <circle cx={nation.mapPos.x} cy={nation.mapPos.y} r="17" fill="transparent" />

                  {/* Короткая подпись */}
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor="middle"
                    fill={isSelected ? '#F6F2EA' : isPlayer ? '#E6B85C' : '#DDD6E5'}
                    fontSize={isPlayer ? '8.5' : '7.8'}
                    fontWeight={isPlayer || isSelected ? '700' : '600'}
                    stroke="#0E111B"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    className="font-ui"
                  >
                    {nation.shortName}
                  </text>
                </g>
              );
            })}

            {/* Узел Южного Пролива */}
            <g
              className="cursor-pointer"
              onClick={() => setSelectedId(SOUTH_STRAIT_META.id)}
            >
              {selectedIsStrait && (
                <circle
                  cx={SOUTH_STRAIT_META.mapPos.x}
                  cy={SOUTH_STRAIT_META.mapPos.y}
                  r="9.5"
                  fill="none"
                  stroke="#F6F2EA"
                  strokeWidth="1.4"
                  filter="url(#nodeGlow)"
                />
              )}
              <circle
                cx={SOUTH_STRAIT_META.mapPos.x}
                cy={SOUTH_STRAIT_META.mapPos.y}
                r="5.5"
                fill="#141218"
                stroke={straitColors.dot}
                strokeWidth="1.8"
              />
              <circle
                cx={SOUTH_STRAIT_META.mapPos.x}
                cy={SOUTH_STRAIT_META.mapPos.y}
                r="2.2"
                fill={straitColors.dot}
              />
              <circle
                cx={SOUTH_STRAIT_META.mapPos.x}
                cy={SOUTH_STRAIT_META.mapPos.y}
                r="16"
                fill="transparent"
              />
              <text
                x={SOUTH_STRAIT_META.mapPos.x}
                y={SOUTH_STRAIT_META.mapPos.y + 15.5}
                textAnchor="middle"
                fill={selectedIsStrait ? '#F6F2EA' : '#D5D0DC'}
                fontSize="7.4"
                fontWeight={selectedIsStrait ? '700' : '600'}
                stroke="#0E111B"
                strokeWidth="2.6"
                strokeLinejoin="round"
                paintOrder="stroke"
                className="font-ui"
              >
                {SOUTH_STRAIT_META.shortName}
              </text>
            </g>
          </svg>
        </div>

        {/* Компактная легенда 5 статусов */}
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-1 shrink-0">
          {STATUS_ORDER.map((status) => (
            <div key={status} className="flex items-center gap-1">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: STATUS_META[status].color }}
              />
              <span className="font-ui text-[9px] text-[#A39BAE] whitespace-nowrap">
                {STATUS_META[status].label}
              </span>
            </div>
          ))}
        </div>

        {/* Карточка выбранного объекта */}
        <div className="reigns-panel p-3 shrink-0 space-y-2">
          {selectedIsStrait ? (
            <>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-serif-title text-[15px] font-bold text-[#F6F2EA] leading-tight truncate">
                    {SOUTH_STRAIT_META.name}
                  </div>
                  <div className="font-ui text-[10px] text-[#A39BAE] truncate mt-0.5">
                    Стратегический пролив · {straitColors.label}
                  </div>
                </div>
                <span
                  className="px-2 py-0.5 rounded-full font-ui text-[9.5px] font-bold border shrink-0 whitespace-nowrap"
                  style={{
                    color: selectedStatusMeta.color,
                    backgroundColor: selectedStatusMeta.bg,
                    borderColor: selectedStatusMeta.border
                  }}
                >
                  {selectedStatusMeta.label}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-ui text-[10px] text-[#A39BAE]">Отношения:</span>
                  <span
                    className="font-ui text-[11px] font-bold"
                    style={{ color: selectedStatusMeta.color }}
                  >
                    {formatScore(selectedRel.score)}
                  </span>
                </div>
                {onOpenCabinet && (
                  <button
                    type="button"
                    onClick={handleCabinetClick}
                    className="reigns-btn px-2.5 py-1.5 bg-[#E6B85C]/18 border border-[#E6B85C]/50 font-ui text-[10px] font-bold text-[#E6B85C] cursor-pointer hover:brightness-110 whitespace-nowrap"
                  >
                    Отправить делегацию →
                  </button>
                )}
              </div>
            </>
          ) : selectedNation ? (
            <>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-serif-title text-[15px] font-bold text-[#F6F2EA] leading-tight truncate">
                    {selectedNation.name}
                  </div>
                  <div className="font-ui text-[10px] text-[#A39BAE] truncate mt-0.5">
                    {selectedNation.regionLabel} · столица {selectedNation.capitalName}
                  </div>
                </div>
                {selectedIsPlayer ? (
                  <span className="px-2 py-0.5 rounded-full font-ui text-[9.5px] font-bold border border-[#E6B85C]/55 bg-[#E6B85C]/15 text-[#E6B85C] shrink-0 whitespace-nowrap">
                    Ваша держава
                  </span>
                ) : (
                  <span
                    className="px-2 py-0.5 rounded-full font-ui text-[9.5px] font-bold border shrink-0 whitespace-nowrap"
                    style={{
                      color: selectedStatusMeta.color,
                      backgroundColor: selectedStatusMeta.bg,
                      borderColor: selectedStatusMeta.border
                    }}
                  >
                    {selectedStatusMeta.label}
                  </span>
                )}
              </div>

              {selectedIsPlayer ? (
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <p className="font-body text-[11px] text-[#D8D0DF] leading-snug line-clamp-2 min-w-0">
                    «{selectedNation.motto}»
                  </p>
                  {onOpenCabinet && (
                    <button
                      type="button"
                      onClick={handleCabinetClick}
                      className="reigns-btn px-2.5 py-1.5 bg-[#E6B85C]/18 border border-[#E6B85C]/50 font-ui text-[10px] font-bold text-[#E6B85C] cursor-pointer hover:brightness-110 shrink-0 whitespace-nowrap"
                    >
                      В Совет →
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="font-ui text-[10px] text-[#A39BAE]">Счёт:</span>
                    <span
                      className="font-ui text-[11px] font-bold"
                      style={{ color: selectedStatusMeta.color }}
                    >
                      {formatScore(selectedRel.score)}
                    </span>
                    <div className="flex items-center gap-0.5 ml-1" aria-hidden="true">
                      {[-3, -2, -1, 0, 1, 2, 3].map((step) => {
                        const active = step === selectedRel.score;
                        const fill =
                          step < 0 ? '#E5536A' : step === 0 ? '#E6B85C' : '#3EC98A';
                        return (
                          <span
                            key={step}
                            className="w-2 h-2 rounded-sm transition-all"
                            style={{
                              backgroundColor: fill,
                              opacity: active ? 1 : 0.22,
                              boxShadow: active ? `0 0 6px ${fill}` : undefined
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                  {onOpenCabinet && (
                    <button
                      type="button"
                      onClick={handleCabinetClick}
                      className="reigns-btn px-2.5 py-1.5 bg-[#E6B85C]/18 border border-[#E6B85C]/50 font-ui text-[10px] font-bold text-[#E6B85C] cursor-pointer hover:brightness-110 shrink-0 whitespace-nowrap"
                    >
                      Отправить делегацию →
                    </button>
                  )}
                </div>
              )}
            </>
          ) : null}
        </div>

        {/* Трофеи под контролем */}
        <div className="reigns-panel px-3 py-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#E6B85C]">
              Трофеи под контролем
            </span>
            <span className="font-ui text-[10px] font-semibold text-[#A39BAE]">
              {gameState.controlledTerritories.length}
            </span>
          </div>
          {gameState.controlledTerritories.length === 0 ? (
            <p className="font-body text-[11px] text-[#A39BAE]">
              Пока нет присоединённых земель
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {gameState.controlledTerritories.map((territory) => (
                <span
                  key={territory}
                  className="px-2 py-0.5 rounded-full bg-[#3EC98A]/15 border border-[#3EC98A]/45 font-ui text-[10px] font-semibold text-[#3EC98A]"
                >
                  {territory}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
