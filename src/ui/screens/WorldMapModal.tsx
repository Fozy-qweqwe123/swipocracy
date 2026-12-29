import { useEffect, useMemo, useState } from 'react';
import { CONTENT_DB } from '../../content/decks';
import { NATIONS, SOUTH_STRAIT_META, scoreToNeighborStatus } from '../../content/nations';
import type {
  GameState,
  MapActionId,
  MegaprojectId,
  NationConfig,
  NeighborPactEvent,
  NeighborStatus
} from '../../engine/types';

export interface WorldMapModalProps {
  open: boolean;
  gameState: GameState;
  onClose: () => void;
  onOpenCabinet?: (targetNationId?: string) => void;
  onDeclareWar?: (enemyNationId: string) => void;
  onMapAction?: (action: MapActionId, targetNationId: string) => void;
  onBuildMegaproject?: (projectId: MegaprojectId) => void;
}

const PACT_META: Record<
  NeighborPactEvent['kind'],
  { label: string; color: string; dash: string }
> = {
  defense: { label: 'Пакт обороны', color: '#3EC98A', dash: '3.2 2.8' },
  trade: { label: 'Торг. союз', color: '#E6B85C', dash: '2.6 2.8' },
  feud: { label: 'Вражда', color: '#E5536A', dash: '1.8 2.4' }
};

function getRegionPos(regionId: string): { x: number; y: number } | null {
  if (regionId === SOUTH_STRAIT_META.id) return SOUTH_STRAIT_META.mapPos;
  const found = NATIONS.find((n) => n.id === regionId);
  return found ? found.mapPos : null;
}

function getPairBend(a: string, b: string): number {
  const key = a < b ? `${a}|${b}` : `${b}|${a}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) | 0;
  }
  return hash % 2 === 0 ? 0.16 : -0.16;
}

function MegaprojectIcon({ icon, color }: { icon: string; color: string }) {
  const stroke = {
    fill: 'none',
    stroke: color,
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const
  };
  switch (icon) {
    case 'bridge':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <path d="M 1.5 11.5 H 14.5" {...stroke} />
          <path d="M 4 11.5 V 4.5 M 12 11.5 V 4.5" {...stroke} />
          <path d="M 1.5 9 Q 4 5 8 8.5 Q 12 5 14.5 9" {...stroke} strokeWidth={1.1} />
        </svg>
      );
    case 'dome':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <path d="M 2.5 11.5 A 5.5 5.5 0 0 1 13.5 11.5 Z" {...stroke} />
          <path d="M 8 3 V 6 M 5.5 6.5 L 10.5 6.5" {...stroke} strokeWidth={1.1} />
        </svg>
      );
    case 'chip':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <rect x="4.5" y="4.5" width="7" height="7" rx="1.2" {...stroke} />
          <path d="M 6.5 2.5 V 4.5 M 9.5 2.5 V 4.5 M 6.5 11.5 V 13.5 M 9.5 11.5 V 13.5 M 2.5 6.5 H 4.5 M 2.5 9.5 H 4.5 M 11.5 6.5 H 13.5 M 11.5 9.5 H 13.5" {...stroke} strokeWidth={1.1} />
        </svg>
      );
    case 'canal':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <path d="M 2 5.5 Q 5 3.5 8 5.5 Q 11 7.5 14 5.5" {...stroke} />
          <path d="M 2 10.5 Q 5 8.5 8 10.5 Q 11 12.5 14 10.5" {...stroke} />
        </svg>
      );
    case 'mountain':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <path d="M 2 12.5 L 6.2 5 L 9.2 9.5 L 11 7 L 14 12.5 Z" {...stroke} />
        </svg>
      );
    case 'anchor':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <circle cx="8" cy="4" r="1.4" {...stroke} />
          <path d="M 8 5.4 V 13 M 5.5 7.5 H 10.5 M 3.5 10 A 4.5 4.5 0 0 0 12.5 10" {...stroke} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <polygon points="8,2 14,8 8,14 2,8" {...stroke} />
        </svg>
      );
  }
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
    color: '#A39BAE',
    bg: 'rgba(163, 155, 174, 0.14)',
    border: 'rgba(163, 155, 174, 0.42)'
  },
  tense: {
    label: 'Напряжение',
    color: '#E88D5C',
    bg: 'rgba(232, 141, 92, 0.16)',
    border: 'rgba(232, 141, 92, 0.5)'
  },
  war: {
    label: 'Война',
    color: '#E5536A',
    bg: 'rgba(229, 83, 106, 0.2)',
    border: 'rgba(229, 83, 106, 0.65)'
  }
};

const STATUS_ORDER: NeighborStatus[] = ['ally', 'trade', 'neutral', 'tense', 'war'];

/** Органические контуры суши и береговые линии (viewBox 320×236) */
const NATION_COAST_PATHS: Record<string, string> = {
  nation_mediana:
    'M 118 106 C 122 86, 144 76, 166 78 C 188 80, 204 94, 202 114 C 200 132, 190 148, 168 152 C 146 156, 124 146, 116 128 C 113 120, 115 113, 118 106 Z',
  nation_portonord:
    'M 28 52 C 26 34, 48 20, 74 18 C 98 16, 120 26, 122 44 C 124 62, 108 78, 86 84 C 66 89, 44 82, 32 68 C 28 63, 28 57, 28 52 Z',
  nation_mountain:
    'M 198 56 C 200 36, 222 20, 248 18 C 276 16, 298 30, 300 50 C 302 70, 286 86, 264 90 C 242 94, 218 88, 204 74 C 199 69, 197 62, 198 56 Z',
  nation_west_bloc:
    'M 18 148 C 16 128, 32 112, 54 112 C 74 112, 92 126, 94 146 C 96 164, 84 180, 62 184 C 42 187, 22 174, 18 156 Z',
  nation_steppe:
    'M 214 138 C 216 120, 236 108, 260 110 C 284 112, 302 124, 302 142 C 302 160, 288 172, 264 174 C 242 176, 222 168, 214 152 Z',
  nation_east_dragon:
    'M 226 196 C 230 182, 250 176, 272 178 C 292 180, 306 192, 304 208 C 302 222, 284 228, 262 226 C 242 224, 224 212, 226 196 Z'
};

/** Берега по обе стороны Южного Пролива */
const SOUTH_STRAIT_PATH =
  'M 118 206 C 118 192, 134 185, 152 186 C 148 196, 148 210, 152 222 C 134 224, 118 218, 118 206 Z M 164 186 C 182 185, 198 192, 200 206 C 201 218, 184 224, 165 222 C 169 210, 169 196, 164 186 Z';

/** Деликатное искривление маршрутов, чтобы линии выглядели как антикварный атлас */
const ROUTE_BEND: Record<string, number> = {
  nation_portonord: -0.16,
  nation_mountain: 0.16,
  nation_steppe: -0.14,
  nation_west_bloc: 0.15,
  nation_east_dragon: 0.12,
  nation_mediana: 0.12,
  nation_south_strait: -0.14
};

function buildCurvePath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  bend: number
): { d: string; mid: { x: number; y: number } } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const cx = (from.x + to.x) / 2 - dy * bend;
  const cy = (from.y + to.y) / 2 + dx * bend;
  return {
    d: `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`,
    mid: {
      x: 0.25 * from.x + 0.5 * cx + 0.25 * to.x,
      y: 0.25 * from.y + 0.5 * cy + 0.25 * to.y
    }
  };
}

function getStraitMeta(controller: GameState['straitController']) {
  if (controller === 'player') {
    return {
      fill: 'rgba(62, 201, 138, 0.26)',
      stroke: '#3EC98A',
      dot: '#3EC98A',
      label: 'Под вашим контролем',
      short: 'Наш'
    };
  }
  if (controller === 'enemy') {
    return {
      fill: 'rgba(229, 83, 106, 0.28)',
      stroke: '#E5536A',
      dot: '#E5536A',
      label: 'Контролирует противник',
      short: 'Врага'
    };
  }
  return {
    fill: 'rgba(230, 184, 92, 0.14)',
    stroke: '#A39BAE',
    dot: '#E6B85C',
    label: 'Спорная зона',
    short: 'Спорный'
  };
}

function formatScore(score: number): string {
  if (score > 0) return `+${score}`;
  return `${score}`;
}

/** Тонкие картографические глифы рельефа внутри каждого региона */
function TerrainGlyph({ nationId, color }: { nationId: string; color: string }) {
  const strokeProps = {
    fill: 'none',
    stroke: color,
    strokeOpacity: 0.42,
    strokeWidth: 0.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const
  };

  switch (nationId) {
    case 'nation_mountain':
      return (
        <g pointerEvents="none">
          <path d="M 224 44 L 233 30 L 241 42 L 248 25 L 258 43 L 265 33 L 273 44" {...strokeProps} />
          <path d="M 244 31 L 248 25 L 252 31" {...strokeProps} strokeOpacity={0.62} />
        </g>
      );
    case 'nation_portonord':
      return (
        <g pointerEvents="none">
          <path d="M 48 49 L 49.5 36 L 52.5 36 L 54 49" {...strokeProps} />
          <line x1="47.5" y1="36" x2="54.5" y2="36" {...strokeProps} />
          <path d="M 44 33 Q 46 31 48 33 M 54 33 Q 56 31 58 33" {...strokeProps} strokeOpacity={0.5} />
          <path d="M 90 48 Q 95 45 100 48 Q 105 51 110 48" {...strokeProps} />
          <path d="M 92 53 Q 97 50 102 53" {...strokeProps} strokeOpacity={0.32} />
        </g>
      );
    case 'nation_steppe':
      return (
        <g pointerEvents="none">
          <path d="M 227 132 Q 241 122 256 129 Q 271 120 286 130" {...strokeProps} />
          <path d="M 234 137 Q 252 130 272 135" {...strokeProps} strokeOpacity={0.28} />
        </g>
      );
    case 'nation_mediana':
      return (
        <g pointerEvents="none">
          <path d="M 129 121 L 129 109 L 132 109 L 132 112 L 135 112 L 135 109 L 138 109 L 138 121" {...strokeProps} />
          <path d="M 181 121 L 181 108 L 184 108 L 184 111 L 187 111 L 187 108 L 190 108 L 190 121" {...strokeProps} />
          <line x1="126" y1="121" x2="140" y2="121" {...strokeProps} strokeOpacity={0.28} />
          <line x1="179" y1="121" x2="193" y2="121" {...strokeProps} strokeOpacity={0.28} />
        </g>
      );
    case 'nation_east_dragon':
      return (
        <g pointerEvents="none">
          <path d="M 240 198 L 254 198 M 242 194 L 252 194 M 244 190 L 250 190 M 247 187 L 247 198" {...strokeProps} />
          <path d="M 282 195 Q 290 185 297 196" {...strokeProps} />
          <path d="M 284 199 Q 291 193 296 199" {...strokeProps} strokeOpacity={0.26} />
        </g>
      );
    case 'nation_west_bloc':
      return (
        <g pointerEvents="none">
          <path d="M 46 125 L 58 125 L 58 133 Q 58 139 52 142 Q 46 139 46 133 Z" {...strokeProps} />
          <line x1="52" y1="125" x2="52" y2="141" {...strokeProps} strokeOpacity={0.28} />
          <path d="M 73 156 Q 78 153 83 156" {...strokeProps} strokeOpacity={0.34} />
        </g>
      );
    default:
      return null;
  }
}

export function WorldMapModal({
  open,
  gameState,
  onClose,
  onOpenCabinet,
  onDeclareWar,
  onMapAction,
  onBuildMegaproject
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
  const [confirmWarId, setConfirmWarId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'region' | 'megaprojects'>('region');

  useEffect(() => {
    if (open) {
      setSelectedId(defaultSelectedId);
      setConfirmWarId(null);
      setActiveTab('region');
    }
  }, [open, defaultSelectedId]);

  const megaprojectDefs = CONTENT_DB.megaprojects ?? [];
  const megaprojectStates = gameState.megaprojects ?? {};
  const completedMegaprojectsCount = megaprojectDefs.filter(
    (mp) => megaprojectStates[mp.id]?.completed || (megaprojectStates[mp.id]?.stage ?? 0) >= 3
  ).length;

  const neighborPacts = gameState.neighborPacts ?? [];
  const recentPactArcs = useMemo(() => {
    const seenPairs = new Set<string>();
    const result: NeighborPactEvent[] = [];
    for (let i = neighborPacts.length - 1; i >= 0; i--) {
      const pact = neighborPacts[i];
      if (!pact || pact.a === pact.b) continue;
      if (pact.a === playerNation.id || pact.b === playerNation.id) continue;
      if (!getRegionPos(pact.a) || !getRegionPos(pact.b)) continue;
      const key = pact.a < pact.b ? `${pact.a}|${pact.b}` : `${pact.b}|${pact.a}`;
      if (seenPairs.has(key)) continue;
      seenPairs.add(key);
      result.push(pact);
      if (result.length >= 6) break;
    }
    return result;
  }, [neighborPacts, playerNation.id]);

  const latestChronicle = useMemo(
    () => neighborPacts.slice(-2).reverse(),
    [neighborPacts]
  );

  if (!open) return null;

  const mapCooldown = gameState.mapActionCooldown ?? 0;
  const mpCooldown = gameState.megaprojectCooldown ?? 0;
  const economyValue = Math.round(gameState.meters.economy);
  const canAffordMegaproject = gameState.meters.economy >= 8;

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

  const neighbors = NATIONS.filter((n) => n.id !== playerNation.id);
  const allyCount = neighbors.filter((n) => resolveRelation(n.id).status === 'ally').length;
  const tradeCount = neighbors.filter((n) => resolveRelation(n.id).status === 'trade').length;
  const warNeighborCount = neighbors.filter((n) => resolveRelation(n.id).status === 'war').length;
  const warCount = Math.max(warNeighborCount, gameState.warTheater ? 1 : 0);

  const selectedIsStrait = selectedId === SOUTH_STRAIT_META.id;
  const selectedNation = selectedIsStrait
    ? null
    : NATIONS.find((n) => n.id === selectedId) ?? playerNation;
  const selectedIsPlayer = !selectedIsStrait && selectedNation?.id === playerNation.id;
  const selectedRel = resolveRelation(selectedId);
  const selectedStatusMeta = STATUS_META[selectedRel.status];
  const straitMeta = getStraitMeta(gameState.straitController);

  const isSelectedAtWar =
    gameState.warTheater?.enemyNationId === selectedId || selectedRel.status === 'war';
  const recentBattleLog =
    gameState.warTheater?.enemyNationId === selectedId
      ? gameState.warTheater.battleLog.slice(-2)
      : [];

  const canDeclareWarOnSelected =
    !selectedIsStrait &&
    !selectedIsPlayer &&
    !isSelectedAtWar &&
    selectedRel.status !== 'ally' &&
    !gameState.warTheater &&
    Boolean(onDeclareWar);

  const selectedTerritoryControlled = Boolean(
    selectedNation?.territoryName &&
      gameState.controlledTerritories.includes(selectedNation.territoryName)
  );

  const handleSelectRegion = (id: string) => {
    setSelectedId(id);
    setConfirmWarId(null);
  };

  const handleCabinetClick = () => {
    const targetId = selectedIsPlayer ? undefined : selectedId;
    onClose();
    onOpenCabinet?.(targetId);
  };

  const handleConfirmDeclareWar = () => {
    if (!onDeclareWar || !confirmWarId) return;
    const enemyId = confirmWarId;
    setConfirmWarId(null);
    onDeclareWar(enemyId);
    onClose();
  };

  return (
    <div className="modal-enter absolute inset-0 z-50 bg-[#141218]/98 backdrop-blur-md flex flex-col p-3.5 overflow-hidden">
      {/* Шапка */}
      <div className="flex items-center justify-between pb-2 border-b border-[#E6B85C]/20 shrink-0 gap-2">
        <div className="min-w-0">
          <h2 className="font-serif-title text-lg font-bold text-[#F6F2EA] leading-tight truncate">
            Атлас региона
          </h2>
          <p className="font-ui text-[9.5px] text-[#A39BAE] truncate">
            {playerNation.name}
            {gameState.warTheater ? ` · Война: ${gameState.warTheater.enemyName}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1 rounded-full bg-[#241E2E] border border-[#E6B85C]/28 font-ui text-xs font-semibold text-[#F6F2EA] cursor-pointer hover:brightness-110 shrink-0"
        >
          Закрыть
        </button>
      </div>

      {/* Основная область */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar mt-2 flex flex-col gap-2">
        {/* Компактная сводка дипломатии */}
        <div className="px-2.5 py-1.5 rounded-xl bg-[#1A1622] border border-[#E6B85C]/20 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-ui text-[9.5px] text-[#DDD6E5] shrink-0">
          <span>
            Союз: <strong className="text-[#3EC98A]">{allyCount}</strong>
          </span>
          <span className="text-[#A39BAE]/50">·</span>
          <span>
            Торговля: <strong className="text-[#E6B85C]">{tradeCount}</strong>
          </span>
          <span className="text-[#A39BAE]/50">·</span>
          <span>
            Война:{' '}
            <strong className={warCount > 0 ? 'text-[#E5536A]' : 'text-[#A39BAE]'}>
              {warCount}
            </strong>
          </span>
          <span className="text-[#A39BAE]/50">·</span>
          <span>
            Пролив:{' '}
            <strong style={{ color: straitMeta.dot }}>{straitMeta.short}</strong>
          </span>
        </div>

        {/* SVG-карта в стиле тёмного таро */}
        <div className="relative rounded-2xl overflow-hidden border border-[#E6B85C]/35 bg-[#100D16] shadow-[inset_0_0_28px_rgba(0,0,0,0.8),0_8px_24px_rgba(0,0,0,0.45)] shrink-0">
          <svg
            viewBox="0 0 320 236"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Стилизованная карта региона и соседних держав"
          >
            <defs>
              <radialGradient id="wm-seaGlow" cx="50%" cy="46%" r="68%">
                <stop offset="0%" stopColor="#1E1929" />
                <stop offset="60%" stopColor="#13101B" />
                <stop offset="100%" stopColor="#0C0912" />
              </radialGradient>
              <linearGradient id="wm-seaSheen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E6B85C" stopOpacity="0.06" />
                <stop offset="50%" stopColor="#E5536A" stopOpacity="0.02" />
                <stop offset="100%" stopColor="#4BBFE0" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="wm-goldFrame" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5D78E" />
                <stop offset="50%" stopColor="#C9963A" />
                <stop offset="100%" stopColor="#E6B85C" />
              </linearGradient>
              <filter id="wm-nodeGlow" x="-70%" y="-70%" width="240%" height="240%">
                <feGaussianBlur stdDeviation="2.1" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="wm-mpGlow" x="-110%" y="-110%" width="320%" height="320%">
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Бархатный фон моря */}
            <rect x="0" y="0" width="320" height="236" fill="url(#wm-seaGlow)" />
            <rect x="0" y="0" width="320" height="236" fill="url(#wm-seaSheen)" />

            {/* Тонкая астрологическая / картографическая сетка */}
            <g stroke="#E6B85C" strokeOpacity="0.08" strokeWidth="0.5">
              <circle cx="160" cy="118" r="64" fill="none" strokeDasharray="2 5" />
              <circle cx="160" cy="118" r="108" fill="none" strokeDasharray="1.5 6" />
              <line x1="160" y1="8" x2="160" y2="228" />
              <line x1="8" y1="118" x2="312" y2="118" />
            </g>

            {/* Декоративные морские волны */}
            <g fill="none" stroke="#E6B85C" strokeOpacity="0.11" strokeWidth="0.65" strokeLinecap="round">
              <path d="M 18 96 Q 28 92 38 96 Q 48 100 58 96" />
              <path d="M 122 36 Q 134 32 146 36 Q 158 40 170 36" />
              <path d="M 140 166 Q 152 162 164 166 Q 176 170 188 166" />
              <path d="M 74 202 Q 86 198 98 202 Q 108 205 116 202" />
              <path d="M 188 102 Q 202 98 214 102" />
              <path d="M 18 190 Q 26 187 34 190" />
            </g>

            {/* Двойная золотая рамка таро */}
            <rect
              x="3"
              y="3"
              width="314"
              height="230"
              rx="10"
              fill="none"
              stroke="url(#wm-goldFrame)"
              strokeWidth="1.1"
              strokeOpacity="0.65"
            />
            <rect
              x="6.5"
              y="6.5"
              width="307"
              height="223"
              rx="7.5"
              fill="none"
              stroke="#E6B85C"
              strokeWidth="0.55"
              strokeOpacity="0.32"
            />

            {/* Деликатные угловые орнаменты */}
            <g fill="none" stroke="#E6B85C" strokeWidth="0.9" strokeOpacity="0.72">
              {/* Левый верхний */}
              <path d="M 11 19 L 11 11 L 19 11" />
              <circle cx="11" cy="11" r="1.4" fill="#E6B85C" />
              {/* Правый верхний */}
              <path d="M 301 11 L 309 11 L 309 19" />
              <circle cx="309" cy="11" r="1.4" fill="#E6B85C" />
              {/* Левый нижний */}
              <path d="M 11 217 L 11 225 L 19 225" />
              <circle cx="11" cy="225" r="1.4" fill="#E6B85C" />
              {/* Правый нижний */}
              <path d="M 301 225 L 309 225 L 309 217" />
              <circle cx="309" cy="225" r="1.4" fill="#E6B85C" />
            </g>

            {/* Органические силуэты суши держав */}
            {NATIONS.map((nation) => {
              const isPlayer = nation.id === playerNation.id;
              const isSelected = selectedId === nation.id;
              const rel = resolveRelation(nation.id);
              const fillColor = isPlayer
                ? 'rgba(230, 184, 92, 0.2)'
                : rel.status === 'war'
                  ? 'rgba(229, 83, 106, 0.22)'
                  : rel.status === 'ally'
                    ? 'rgba(62, 201, 138, 0.14)'
                    : `${nation.accentHex}18`;
              const strokeColor = isSelected
                ? '#F6F2EA'
                : isPlayer
                  ? '#E6B85C'
                  : rel.status === 'war'
                    ? '#E5536A'
                    : nation.accentHex;
              const d = NATION_COAST_PATHS[nation.id];

              return (
                <g key={`land-${nation.id}`}>
                  {/* Мягкий береговой ореол */}
                  <path
                    d={d}
                    fill="none"
                    stroke={isPlayer ? '#E6B85C' : rel.status === 'war' ? '#E5536A' : '#E6B85C'}
                    strokeOpacity={isSelected || isPlayer ? 0.22 : 0.09}
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  {/* Основная суша */}
                  <path
                    d={d}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeOpacity={isSelected || isPlayer ? 0.92 : 0.48}
                    strokeWidth={isSelected ? 1.4 : isPlayer ? 1.2 : 0.85}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-opacity"
                    onClick={() => handleSelectRegion(nation.id)}
                  />
                  {/* Тонкий глиф рельефа */}
                  <TerrainGlyph
                    nationId={nation.id}
                    color={isPlayer ? '#E6B85C' : rel.status === 'war' ? '#FF889A' : nation.accentHex}
                  />
                </g>
              );
            })}

            {/* Пролив: два берега + узкий канал */}
            <g>
              <path
                d={SOUTH_STRAIT_PATH}
                fill="none"
                stroke={straitMeta.stroke}
                strokeOpacity="0.16"
                strokeWidth="3"
              />
              <path
                d={SOUTH_STRAIT_PATH}
                fill={straitMeta.fill}
                stroke={selectedIsStrait ? '#F6F2EA' : straitMeta.stroke}
                strokeOpacity={selectedIsStrait ? 0.95 : 0.72}
                strokeWidth={selectedIsStrait ? 1.4 : 0.95}
                strokeDasharray="3 2"
                strokeLinejoin="round"
                className="cursor-pointer"
                onClick={() => handleSelectRegion(SOUTH_STRAIT_META.id)}
              />
              {/* Течения пролива */}
              <g
                pointerEvents="none"
                fill="none"
                stroke={straitMeta.dot}
                strokeOpacity="0.55"
                strokeWidth="0.75"
                strokeLinecap="round"
              >
                <path d="M 155 190 Q 158 193 155 196 Q 153 198 156 200" />
                <path d="M 161 191 Q 163 194 160 197" strokeOpacity="0.38" />
              </g>
            </g>

            {/* Тонкие пунктирные дуги пактов и вражды между соседями */}
            {recentPactArcs.length > 0 && (
              <g pointerEvents="none">
                {recentPactArcs.map((pact) => {
                  const posA = getRegionPos(pact.a);
                  const posB = getRegionPos(pact.b);
                  if (!posA || !posB) return null;
                  const meta = PACT_META[pact.kind];
                  const curve = buildCurvePath(posA, posB, getPairBend(pact.a, pact.b));
                  return (
                    <path
                      key={`npc-pact-${pact.id}`}
                      d={curve.d}
                      fill="none"
                      stroke={meta.color}
                      strokeWidth="0.95"
                      strokeOpacity="0.48"
                      strokeDasharray={meta.dash}
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>
            )}

            {/* Изогнутые дипломатические маршруты к соседям */}
            {neighbors.map((nation) => {
              const rel = resolveRelation(nation.id);
              const color = STATUS_META[rel.status].color;
              const isWar = rel.status === 'war';
              const isTradeOrAlly = rel.status === 'ally' || rel.status === 'trade';
              const isSelected = selectedId === nation.id;
              const curve = buildCurvePath(
                playerNation.mapPos,
                nation.mapPos,
                ROUTE_BEND[nation.id] ?? 0.14
              );
              const pathId = `wm-route-${nation.id}`;

              return (
                <g key={`link-${nation.id}`}>
                  <path
                    id={pathId}
                    d={curve.d}
                    fill="none"
                    stroke={color}
                    strokeWidth={isWar ? 2 : isSelected ? 1.85 : 1.25}
                    strokeOpacity={isWar ? 0.95 : isSelected ? 0.88 : 0.56}
                    strokeDasharray={isWar ? '4.5 3.5' : rel.status === 'neutral' ? '2.5 3.5' : undefined}
                    strokeLinecap="round"
                  >
                    {isWar && (
                      <>
                        <animate
                          attributeName="stroke-dashoffset"
                          from="0"
                          to="-16"
                          dur="1s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="stroke-opacity"
                          values="0.48;1;0.48"
                          dur="1.2s"
                          repeatCount="indefinite"
                        />
                      </>
                    )}
                  </path>

                  {/* Мягкая бегущая точка по союзным / торговым маршрутам */}
                  {isTradeOrAlly && (
                    <circle r={rel.status === 'ally' ? 1.9 : 1.5} fill={color} opacity="0.9">
                      <animateMotion
                        dur={rel.status === 'ally' ? '3.8s' : '5s'}
                        repeatCount="indefinite"
                        path={curve.d}
                      />
                    </circle>
                  )}

                  {/* Бейдж ⚔ на линии фронта */}
                  {isWar && (
                    <g transform={`translate(${curve.mid.x.toFixed(1)}, ${curve.mid.y.toFixed(1)})`}>
                      <circle r="7.5" fill="#2A0F18" stroke="#E5536A" strokeWidth="1.2">
                        <animate
                          attributeName="r"
                          values="7;8.3;7"
                          dur="1.2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <text
                        y="2.7"
                        textAnchor="middle"
                        fill="#FF9EB0"
                        fontSize="8"
                        fontWeight="700"
                      >
                        ⚔
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Маршрут к Южному Проливу */}
            {(() => {
              const straitRel = resolveRelation(SOUTH_STRAIT_META.id);
              const isWar =
                gameState.warTheater?.enemyNationId === SOUTH_STRAIT_META.id ||
                straitRel.status === 'war';
              const color = isWar
                ? '#E5536A'
                : gameState.straitController === 'player'
                  ? '#3EC98A'
                  : gameState.straitController === 'enemy'
                    ? '#E5536A'
                    : STATUS_META[straitRel.status].color;
              const curve = buildCurvePath(
                playerNation.mapPos,
                SOUTH_STRAIT_META.mapPos,
                ROUTE_BEND[SOUTH_STRAIT_META.id]
              );
              return (
                <g>
                  <path
                    d={curve.d}
                    fill="none"
                    stroke={color}
                    strokeWidth={isWar ? 2 : selectedIsStrait ? 1.75 : 1.15}
                    strokeOpacity={isWar ? 0.95 : 0.72}
                    strokeDasharray={isWar ? '4.5 3.5' : '3 3'}
                    strokeLinecap="round"
                  >
                    {isWar && (
                      <>
                        <animate
                          attributeName="stroke-dashoffset"
                          from="0"
                          to="-16"
                          dur="1s"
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
                  </path>
                  {isWar && (
                    <g transform={`translate(${curve.mid.x.toFixed(1)}, ${curve.mid.y.toFixed(1)})`}>
                      <circle r="7.5" fill="#2A0F18" stroke="#E5536A" strokeWidth="1.2">
                        <animate
                          attributeName="r"
                          values="7;8.3;7"
                          dur="1.2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <text y="2.7" textAnchor="middle" fill="#FF9EB0" fontSize="8" fontWeight="700">
                        ⚔
                      </text>
                    </g>
                  )}
                </g>
              );
            })()}

            {/* Изящная роза ветров в левом нижнем углу */}
            <g transform="translate(30, 206)" opacity="0.76" pointerEvents="none">
              <circle r="13.5" fill="#120E19" fillOpacity="0.65" stroke="#E6B85C" strokeWidth="0.6" strokeOpacity="0.45" />
              <circle r="10.5" fill="none" stroke="#E6B85C" strokeWidth="0.45" strokeOpacity="0.32" strokeDasharray="1.5 2.5" />
              {/* Диагональные лучи */}
              <polygon points="-7,-7 -1.2,-1.2 0,0 -1.2,0" fill="#E6B85C" fillOpacity="0.32" />
              <polygon points="7,-7 1.2,0 0,0 1.2,-1.2" fill="#E6B85C" fillOpacity="0.32" />
              <polygon points="7,7 1.2,1.2 0,0 0,1.2" fill="#E6B85C" fillOpacity="0.32" />
              <polygon points="-7,7 0,1.2 0,0 -1.2,1.2" fill="#E6B85C" fillOpacity="0.32" />
              {/* Главные лучи */}
              <polygon points="0,-11.5 2.2,-2.2 0,0 -2.2,-2.2" fill="#E6B85C" />
              <polygon points="0,11.5 2.2,2.2 0,0 -2.2,2.2" fill="#E6B85C" fillOpacity="0.42" />
              <polygon points="-11.5,0 -2.2,-2.2 0,0 -2.2,2.2" fill="#E6B85C" fillOpacity="0.42" />
              <polygon points="11.5,0 2.2,-2.2 0,0 2.2,2.2" fill="#E6B85C" fillOpacity="0.42" />
              <circle r="1.4" fill="#F5D78E" />
              <text
                y="-15"
                textAnchor="middle"
                fill="#E6B85C"
                fontSize="5.8"
                fontWeight="700"
                className="font-ui"
              >
                С
              </text>
              <text
                x="16.5"
                y="2"
                textAnchor="middle"
                fill="#E6B85C"
                fillOpacity="0.6"
                fontSize="4.8"
                fontWeight="600"
                className="font-ui"
              >
                В
              </text>
            </g>

            {/* Узлы держав */}
            {NATIONS.map((nation) => {
              const isPlayer = nation.id === playerNation.id;
              const isSelected = selectedId === nation.id;
              const rel = resolveRelation(nation.id);
              const nodeColor = isPlayer ? '#E6B85C' : STATUS_META[rel.status].color;
              const labelY =
                nation.id === 'nation_east_dragon'
                  ? 220.5
                  : nation.mapPos.y + 17.5;
              const labelX =
                nation.id === 'nation_west_bloc'
                  ? 55
                  : nation.id === 'nation_east_dragon'
                    ? 265
                    : nation.mapPos.x;

              return (
                <g
                  key={`node-${nation.id}`}
                  className="cursor-pointer"
                  onClick={() => handleSelectRegion(nation.id)}
                >
                  {(isSelected || isPlayer) && (
                    <circle
                      cx={nation.mapPos.x}
                      cy={nation.mapPos.y}
                      r={isPlayer ? 11 : 10}
                      fill="none"
                      stroke={isSelected ? '#F6F2EA' : '#E6B85C'}
                      strokeWidth={isSelected ? 1.5 : 1.1}
                      strokeOpacity={isSelected ? 0.95 : 0.72}
                      filter="url(#wm-nodeGlow)"
                    />
                  )}

                  <circle
                    cx={nation.mapPos.x}
                    cy={nation.mapPos.y}
                    r={isPlayer ? 7.2 : 5.8}
                    fill="#141218"
                    stroke={nodeColor}
                    strokeWidth={isPlayer ? 2.1 : 1.7}
                  />
                  <circle
                    cx={nation.mapPos.x}
                    cy={nation.mapPos.y}
                    r={isPlayer ? 3.1 : 2.5}
                    fill={nodeColor}
                  />

                  {isPlayer && (
                    <path
                      d={`M ${nation.mapPos.x - 4.8} ${nation.mapPos.y - 11.5} L ${nation.mapPos.x - 5.8} ${nation.mapPos.y - 16.5} L ${nation.mapPos.x - 2.2} ${nation.mapPos.y - 13.8} L ${nation.mapPos.x} ${nation.mapPos.y - 18} L ${nation.mapPos.x + 2.2} ${nation.mapPos.y - 13.8} L ${nation.mapPos.x + 5.8} ${nation.mapPos.y - 16.5} L ${nation.mapPos.x + 4.8} ${nation.mapPos.y - 11.5} Z`}
                      fill="#E6B85C"
                      stroke="#141218"
                      strokeWidth="0.6"
                      strokeLinejoin="round"
                    />
                  )}

                  <circle cx={nation.mapPos.x} cy={nation.mapPos.y} r="17" fill="transparent" />

                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor="middle"
                    fill={isSelected ? '#F6F2EA' : isPlayer ? '#E6B85C' : '#E2DBE9'}
                    fontSize={isPlayer ? '8.2' : nation.id === 'nation_east_dragon' ? '7.2' : '7.5'}
                    fontWeight={isPlayer || isSelected ? '700' : '600'}
                    stroke="#0C0912"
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
              onClick={() => handleSelectRegion(SOUTH_STRAIT_META.id)}
            >
              {selectedIsStrait && (
                <circle
                  cx={SOUTH_STRAIT_META.mapPos.x}
                  cy={SOUTH_STRAIT_META.mapPos.y}
                  r="9.2"
                  fill="none"
                  stroke="#F6F2EA"
                  strokeWidth="1.4"
                  filter="url(#wm-nodeGlow)"
                />
              )}
              <circle
                cx={SOUTH_STRAIT_META.mapPos.x}
                cy={SOUTH_STRAIT_META.mapPos.y}
                r="5.2"
                fill="#141218"
                stroke={straitMeta.dot}
                strokeWidth="1.75"
              />
              <circle
                cx={SOUTH_STRAIT_META.mapPos.x}
                cy={SOUTH_STRAIT_META.mapPos.y}
                r="2.1"
                fill={straitMeta.dot}
              />
              <circle
                cx={SOUTH_STRAIT_META.mapPos.x}
                cy={SOUTH_STRAIT_META.mapPos.y}
                r="16"
                fill="transparent"
              />
              <text
                x={SOUTH_STRAIT_META.mapPos.x}
                y={222.5}
                textAnchor="middle"
                fill={selectedIsStrait ? '#F6F2EA' : '#D5D0DC'}
                fontSize="7.1"
                fontWeight={selectedIsStrait ? '700' : '600'}
                stroke="#0C0912"
                strokeWidth="2.6"
                strokeLinejoin="round"
                paintOrder="stroke"
                className="font-ui"
              >
                {SOUTH_STRAIT_META.shortName}
              </text>
            </g>

            {/* Ориентиры мегапроектов */}
            {megaprojectDefs.map((mp) => {
              const progress = megaprojectStates[mp.id];
              const stage = Math.max(0, Math.min(3, progress?.stage ?? 0));
              const isCompleted = Boolean(progress?.completed || stage >= 3);

              return (
                <g
                  key={`mp-pin-${mp.id}`}
                  transform={`translate(${mp.mapPos.x}, ${mp.mapPos.y})`}
                  className="cursor-pointer"
                  onClick={() => setActiveTab('megaprojects')}
                >
                  <title>{`${mp.name} (${stage}/3)`}</title>
                  <circle r="8" fill="transparent" />
                  {stage === 0 ? (
                    <circle
                      r="1.7"
                      fill={mp.accentHex}
                      fillOpacity="0.34"
                      stroke="#E6B85C"
                      strokeOpacity="0.28"
                      strokeWidth="0.55"
                    />
                  ) : isCompleted ? (
                    <g filter="url(#wm-mpGlow)">
                      <circle
                        r="7.4"
                        fill="#E6B85C"
                        fillOpacity="0.16"
                      >
                        <animate
                          attributeName="r"
                          values="6.8;8.6;6.8"
                          dur="2.8s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="fill-opacity"
                          values="0.12;0.28;0.12"
                          dur="2.8s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <polygon
                        points="0,-5.8 5.8,0 0,5.8 -5.8,0"
                        fill="#E6B85C"
                        stroke="#FFF1C2"
                        strokeWidth="0.85"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 0 -3.2 L 0.9 -0.9 L 3.2 0 L 0.9 0.9 L 0 3.2 L -0.9 0.9 L -3.2 0 L -0.9 -0.9 Z"
                        fill="#FFF8DC"
                      />
                    </g>
                  ) : (
                    <g>
                      <circle
                        r={stage === 1 ? 4.8 : 5.5}
                        fill="#141218"
                        fillOpacity="0.85"
                        stroke="#E6B85C"
                        strokeWidth="1"
                        strokeDasharray={stage === 1 ? '2.2 2.5' : '4 1.6'}
                        strokeOpacity={stage === 1 ? 0.78 : 0.95}
                      />
                      <circle r="1.9" fill={mp.accentHex} fillOpacity="0.95" />
                      {stage === 2 && (
                        <circle
                          r="2.9"
                          fill="none"
                          stroke="#E6B85C"
                          strokeWidth="0.5"
                          strokeOpacity="0.7"
                        />
                      )}
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Компактная легенда статусов */}
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 px-1 shrink-0">
          {STATUS_ORDER.map((status) => (
            <div key={status} className="flex items-center gap-1">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: STATUS_META[status].color }}
              />
              <span className="font-ui text-[8.8px] text-[#A39BAE] whitespace-nowrap">
                {STATUS_META[status].label}
              </span>
            </div>
          ))}
        </div>

        {/* Переключатель вкладок: Регион / Мегапроекты */}
        <div
          className="grid grid-cols-2 gap-1 p-0.5 rounded-xl bg-[#1A1622] border border-[#E6B85C]/22 shrink-0"
          role="tablist"
          aria-label="Разделы атласа"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'region'}
            onClick={() => setActiveTab('region')}
            className={`px-2 py-1.5 rounded-[10px] font-ui text-[10px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'region'
                ? 'bg-[#E6B85C]/20 border border-[#E6B85C]/55 text-[#E6B85C]'
                : 'border border-transparent text-[#A39BAE] hover:text-[#F6F2EA]'
            }`}
          >
            Регион
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'megaprojects'}
            onClick={() => setActiveTab('megaprojects')}
            className={`px-2 py-1.5 rounded-[10px] font-ui text-[10px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
              activeTab === 'megaprojects'
                ? 'bg-[#E6B85C]/20 border border-[#E6B85C]/55 text-[#E6B85C]'
                : 'border border-transparent text-[#A39BAE] hover:text-[#F6F2EA]'
            }`}
          >
            <span>Мегапроекты</span>
            <span
              className={`px-1.5 py-px rounded-full text-[8.5px] font-bold leading-tight ${
                activeTab === 'megaprojects'
                  ? 'bg-[#E6B85C]/25 text-[#FFF1C2]'
                  : 'bg-[#262230] text-[#C8C1D1]'
              }`}
            >
              {completedMegaprojectsCount}/{megaprojectDefs.length}
            </span>
          </button>
        </div>

        {activeTab === 'region' ? (
          <>
            {/* Карточка выбранного региона */}
            <div className="reigns-panel p-3 shrink-0 space-y-2 border-[#E6B85C]/20">
              {selectedIsStrait ? (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-serif-title text-[15px] font-bold text-[#F6F2EA] leading-tight truncate">
                        {SOUTH_STRAIT_META.name}
                      </div>
                      <div className="font-ui text-[9.5px] text-[#A39BAE] truncate mt-0.5">
                        Стратегический пролив · {straitMeta.label}
                      </div>
                    </div>
                    <span
                      className="px-2 py-0.5 rounded-full font-ui text-[9px] font-bold border shrink-0 whitespace-nowrap"
                      style={{
                        color: selectedStatusMeta.color,
                        backgroundColor: selectedStatusMeta.bg,
                        borderColor: selectedStatusMeta.border
                      }}
                    >
                      {selectedStatusMeta.label}
                    </span>
                  </div>

                  <p className="font-body text-[11px] text-[#D8D0DF] leading-snug">
                    Ключ к морским пошлинам и флотской логистике всего региона.
                  </p>

                  {/* Шкала отношений (-3..+3) */}
                  <div className="flex items-center gap-1.5">
                    <span className="font-ui text-[10px] text-[#A39BAE]">Отношения:</span>
                    <span
                      className="font-ui text-[10.5px] font-bold"
                      style={{ color: selectedStatusMeta.color }}
                    >
                      {formatScore(selectedRel.score)}
                    </span>
                    <div className="flex items-center gap-1 ml-0.5" aria-hidden="true">
                      {[-3, -2, -1, 0, 1, 2, 3].map((step) => {
                        const active = step === selectedRel.score;
                        const fill = step < 0 ? '#E5536A' : step === 0 ? '#E6B85C' : '#3EC98A';
                        return (
                          <span
                            key={step}
                            className="w-2 h-2 rounded-full transition-all"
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

                  {/* Сводка боёв, если война идёт за пролив */}
                  {recentBattleLog.length > 0 && (
                    <div className="rounded-xl bg-[#24131B]/90 border border-[#E5536A]/40 px-2.5 py-2 space-y-1">
                      <div className="font-ui text-[8.5px] font-bold uppercase tracking-[0.12em] text-[#FF889A]">
                        Сводки фронта
                      </div>
                      {recentBattleLog.map((entry, idx) => (
                        <p
                          key={`${idx}-${entry}`}
                          className="font-body text-[10.5px] text-[#F2DDE2] leading-snug"
                        >
                          • {entry}
                        </p>
                      ))}
                    </div>
                  )}

                  {onOpenCabinet && (
                    <div className="pt-0.5 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={handleCabinetClick}
                        className="reigns-btn px-3 py-1.5 bg-[#E6B85C]/18 border border-[#E6B85C]/50 font-ui text-[10px] font-bold text-[#E6B85C] cursor-pointer hover:brightness-110 whitespace-nowrap"
                      >
                        {isSelectedAtWar ? 'Мирные переговоры →' : 'Делегация →'}
                      </button>
                    </div>
                  )}
                </>
              ) : selectedNation ? (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-serif-title text-[15px] font-bold text-[#F6F2EA] leading-tight truncate">
                        {selectedNation.name}
                      </div>
                      <div className="font-ui text-[9.5px] text-[#A39BAE] truncate mt-0.5">
                        {selectedNation.regionLabel} · столица {selectedNation.capitalName}
                      </div>
                    </div>
                    {selectedIsPlayer ? (
                      <span className="px-2 py-0.5 rounded-full font-ui text-[9px] font-bold border border-[#E6B85C]/55 bg-[#E6B85C]/15 text-[#E6B85C] shrink-0 whitespace-nowrap">
                        Ваша держава
                      </span>
                    ) : (
                      <span
                        className="px-2 py-0.5 rounded-full font-ui text-[9px] font-bold border shrink-0 whitespace-nowrap"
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

                  {/* Девиз и трофей */}
                  <div className="space-y-1">
                    <p className="font-body text-[11px] text-[#D8D0DF] leading-snug">
                      «{selectedNation.motto}»
                    </p>
                    {!selectedIsPlayer && selectedNation.territoryName && (
                      <div className="flex items-center gap-1.5 font-ui text-[9.5px]">
                        <span className="text-[#A39BAE]">Трофей победы:</span>
                        <span
                          className={`font-semibold ${
                            selectedTerritoryControlled ? 'text-[#3EC98A]' : 'text-[#E6B85C]'
                          }`}
                        >
                          {selectedTerritoryControlled ? '✓ ' : ''}
                          {selectedNation.territoryName}
                        </span>
                      </div>
                    )}
                  </div>

                  {selectedIsPlayer ? (
                    onOpenCabinet && (
                      <div className="pt-0.5 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={handleCabinetClick}
                          className="reigns-btn px-3 py-1.5 bg-[#E6B85C]/18 border border-[#E6B85C]/50 font-ui text-[10px] font-bold text-[#E6B85C] cursor-pointer hover:brightness-110 shrink-0 whitespace-nowrap"
                        >
                          В Совет →
                        </button>
                      </div>
                    )
                  ) : (
                    <>
                      {/* 7-точечная шкала отношений */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <span className="font-ui text-[10px] text-[#A39BAE]">Отношения:</span>
                          <span
                            className="font-ui text-[10.5px] font-bold"
                            style={{ color: selectedStatusMeta.color }}
                          >
                            {formatScore(selectedRel.score)}
                          </span>
                          <div className="flex items-center gap-1 ml-0.5" aria-hidden="true">
                            {[-3, -2, -1, 0, 1, 2, 3].map((step) => {
                              const active = step === selectedRel.score;
                              const fill =
                                step < 0 ? '#E5536A' : step === 0 ? '#E6B85C' : '#3EC98A';
                              return (
                                <span
                                  key={step}
                                  className="w-2 h-2 rounded-full transition-all"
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

                        {onMapAction && mapCooldown > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[#E88D5C]/15 border border-[#E88D5C]/45 font-ui text-[8.5px] font-bold text-[#E88D5C] whitespace-nowrap">
                            КД {mapCooldown}м
                          </span>
                        )}
                      </div>

                      {/* Последние 2 записи журнала войны */}
                      {recentBattleLog.length > 0 && (
                        <div className="rounded-xl bg-[#24131B]/90 border border-[#E5536A]/40 px-2.5 py-2 space-y-1">
                          <div className="font-ui text-[8.5px] font-bold uppercase tracking-[0.12em] text-[#FF889A]">
                            Сводки фронта
                          </div>
                          {recentBattleLog.map((entry, idx) => (
                            <p
                              key={`${idx}-${entry}`}
                              className="font-body text-[10.5px] text-[#F2DDE2] leading-snug"
                            >
                              • {entry}
                            </p>
                          ))}
                        </div>
                      )}

                      {/* Компактные дипломатические действия и война */}
                      <div className="pt-0.5">
                        {confirmWarId === selectedId ? (
                          <div className="flex items-center gap-1.5 w-full justify-between">
                            <span className="font-ui text-[9.5px] font-semibold text-[#FF889A] truncate">
                              Начать войну?
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={handleConfirmDeclareWar}
                                className="reigns-btn px-2.5 py-1.5 bg-[#E5536A] border border-[#FF9EB0]/60 font-ui text-[10px] font-bold text-[#F6F2EA] cursor-pointer hover:brightness-110 whitespace-nowrap"
                              >
                                Да, в бой!
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmWarId(null)}
                                className="reigns-btn px-2.5 py-1.5 bg-[#262230] border border-[#F6F2EA]/18 font-ui text-[10px] font-semibold text-[#DDD6E5] cursor-pointer hover:brightness-110 whitespace-nowrap"
                              >
                                Отмена
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center gap-1.5">
                            {onMapAction && !isSelectedAtWar && (
                              <button
                                type="button"
                                disabled={mapCooldown > 0}
                                onClick={() => onMapAction('trade_pact', selectedId)}
                                className="reigns-btn px-2 py-1 bg-[#E6B85C]/14 border border-[#E6B85C]/40 font-ui text-[9.5px] font-bold text-[#E6B85C] cursor-pointer whitespace-nowrap"
                              >
                                {mapCooldown > 0 ? `Торг. (${mapCooldown}м)` : 'Торг. пакт'}
                              </button>
                            )}
                            {onMapAction && (
                              <button
                                type="button"
                                disabled={mapCooldown > 0}
                                onClick={() => onMapAction('spy_network', selectedId)}
                                className="reigns-btn px-2 py-1 bg-[#4BBFE0]/14 border border-[#4BBFE0]/42 font-ui text-[9.5px] font-bold text-[#7AD6EE] cursor-pointer whitespace-nowrap"
                              >
                                {mapCooldown > 0 ? `Шпионаж (${mapCooldown}м)` : 'Шпионаж'}
                              </button>
                            )}
                            {onMapAction && !isSelectedAtWar && selectedRel.status !== 'ally' && (
                              <button
                                type="button"
                                disabled={mapCooldown > 0}
                                onClick={() => onMapAction('ultimatum', selectedId)}
                                className="reigns-btn px-2 py-1 bg-[#E88D5C]/14 border border-[#E88D5C]/45 font-ui text-[9.5px] font-bold text-[#F2AE88] cursor-pointer whitespace-nowrap"
                              >
                                {mapCooldown > 0 ? `Ульт. (${mapCooldown}м)` : 'Ультиматум'}
                              </button>
                            )}
                            {onOpenCabinet && (
                              <button
                                type="button"
                                onClick={handleCabinetClick}
                                className="reigns-btn px-2.5 py-1 bg-[#E6B85C]/18 border border-[#E6B85C]/50 font-ui text-[9.5px] font-bold text-[#E6B85C] cursor-pointer whitespace-nowrap"
                              >
                                {isSelectedAtWar ? 'Мирные переговоры →' : 'Делегация →'}
                              </button>
                            )}
                            {canDeclareWarOnSelected && (
                              <button
                                type="button"
                                onClick={() => setConfirmWarId(selectedId)}
                                className="reigns-btn px-2.5 py-1 bg-[#E5536A]/18 border border-[#E5536A]/55 font-ui text-[9.5px] font-bold text-[#FF889A] cursor-pointer whitespace-nowrap"
                              >
                                ⚔ Война
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </>
              ) : null}
            </div>

            {/* Хроника соседей (последние 2 NPC-пакта/вражды) */}
            {latestChronicle.length > 0 && (
              <div className="reigns-panel px-3 py-2 shrink-0 space-y-1 border-[#E6B85C]/18">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[9px] font-bold uppercase tracking-[0.12em] text-[#E6B85C]">
                    Хроника соседей
                  </span>
                  <span className="font-ui text-[8.5px] text-[#A39BAE]">
                    {neighborPacts.length}
                  </span>
                </div>
                <div className="space-y-1">
                  {latestChronicle.map((pact) => {
                    const meta = PACT_META[pact.kind];
                    return (
                      <div
                        key={pact.id}
                        className="flex items-start justify-between gap-2 font-body text-[10px] leading-snug text-[#DCD4E4]"
                      >
                        <div className="flex items-start gap-1.5 min-w-0">
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0 mt-1"
                            style={{ backgroundColor: meta.color }}
                          />
                          <span className="min-w-0 break-words">{pact.label}</span>
                        </div>
                        <span className="font-ui text-[8.5px] text-[#A39BAE] shrink-0 whitespace-nowrap mt-0.5">
                          {pact.turn} м.
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Трофеи под контролем */}
            <div className="reigns-panel px-3 py-2 shrink-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-ui text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#E6B85C]">
                  Трофеи под контролем
                </span>
                <span className="font-ui text-[9.5px] font-semibold text-[#A39BAE]">
                  {gameState.controlledTerritories.length}
                </span>
              </div>
              {gameState.controlledTerritories.length === 0 ? (
                <p className="font-body text-[10.5px] text-[#A39BAE]">
                  Пока нет присоединённых земель
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {gameState.controlledTerritories.map((territory) => (
                    <span
                      key={territory}
                      className="px-2 py-0.5 rounded-full bg-[#3EC98A]/15 border border-[#3EC98A]/45 font-ui text-[9.5px] font-semibold text-[#3EC98A]"
                    >
                      {territory}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          /* Вкладка «Мегапроекты» */
          <div className="space-y-2 shrink-0 pb-1">
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="font-ui text-[9.5px] text-[#A39BAE]">
                Казна:{' '}
                <strong
                  className={canAffordMegaproject ? 'text-[#E6B85C]' : 'text-[#E5536A]'}
                >
                  {economyValue}
                </strong>
                <span className="text-[#A39BAE]/75"> · порог 8</span>
              </span>
              <span
                className="px-2 py-0.5 rounded-full font-ui text-[8.5px] font-bold border whitespace-nowrap"
                style={
                  mpCooldown > 0
                    ? {
                        color: '#E88D5C',
                        backgroundColor: 'rgba(232,141,92,0.14)',
                        borderColor: 'rgba(232,141,92,0.45)'
                      }
                    : {
                        color: '#3EC98A',
                        backgroundColor: 'rgba(62,201,138,0.14)',
                        borderColor: 'rgba(62,201,138,0.45)'
                      }
                }
              >
                {mpCooldown > 0 ? `КД ${mpCooldown}м` : 'Стройка готова'}
              </span>
            </div>

            <div className="space-y-1.5">
              {megaprojectDefs.map((mp) => {
                const progress = megaprojectStates[mp.id];
                const stage = Math.max(0, Math.min(3, progress?.stage ?? 0));
                const isCompleted = Boolean(progress?.completed || stage >= 3);
                const buildDisabled =
                  isCompleted || mpCooldown > 0 || !canAffordMegaproject || !onBuildMegaproject;

                return (
                  <div
                    key={mp.id}
                    className={`reigns-panel px-2.5 py-2 flex items-center justify-between gap-2 ${
                      isCompleted ? 'border-[#3EC98A]/35' : 'border-[#E6B85C]/16'
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: mp.accentHex }}
                        />
                        <MegaprojectIcon icon={mp.icon} color={mp.accentHex} />
                        <span className="font-serif-title text-[13px] font-bold text-[#F6F2EA] truncate">
                          {mp.name}
                        </span>
                      </div>

                      <p className="font-body text-[9.5px] text-[#CFC7D8] leading-snug truncate">
                        {mp.bonusText}
                      </p>

                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center gap-1" aria-hidden="true">
                          {[1, 2, 3].map((pip) => (
                            <span
                              key={pip}
                              className="w-3.5 h-1 rounded-full transition-colors"
                              style={{
                                backgroundColor:
                                  pip <= stage
                                    ? isCompleted
                                      ? '#3EC98A'
                                      : '#E6B85C'
                                    : 'rgba(246, 242, 234, 0.14)'
                              }}
                            />
                          ))}
                        </div>
                        <span className="font-ui text-[8.5px] font-semibold text-[#A39BAE]">
                          {stage}/3
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {isCompleted ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-full bg-[#3EC98A]/16 border border-[#3EC98A]/45 font-ui text-[9px] font-bold text-[#3EC98A] whitespace-nowrap">
                          Построено ✓
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={buildDisabled}
                          onClick={() => onBuildMegaproject?.(mp.id)}
                          className="reigns-btn px-2 py-1.5 bg-[#E6B85C]/18 border border-[#E6B85C]/50 font-ui text-[9px] font-bold text-[#E6B85C] cursor-pointer whitespace-nowrap leading-tight"
                        >
                          {mpCooldown > 0 ? `КД ${mpCooldown}м` : 'Строить (−6 Казны)'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
