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
import { assetUrl } from '../../utils/assetUrl';

export interface WorldMapModalProps {
  open: boolean;
  gameState: GameState;
  onClose: () => void;
  onOpenCabinet?: (targetNationId?: string) => void;
  onDeclareWar?: (enemyNationId: string) => void;
  onMapAction?: (action: MapActionId, targetNationId: string) => void;
  onBuildMegaproject?: (projectId: MegaprojectId) => void;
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

const PARCHMENT_CARD_STYLE = {
  background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
  border: '1px solid #B58B42',
  boxShadow:
    'inset 0 1px 0 rgba(255, 250, 238, 0.88), 0 6px 16px rgba(6, 18, 13, 0.34)'
} as const;

const WALNUT_ACTIVE_PILL_STYLE = {
  background: 'linear-gradient(180deg, #4B3221 0%, #2F1E13 100%)',
  border: '1px solid #C99D4A',
  color: '#FBF4E5',
  boxShadow: 'inset 0 1px 0 rgba(242, 211, 140, 0.32), 0 2px 6px rgba(36, 25, 17, 0.28)'
} as const;

const PACT_META: Record<
  NeighborPactEvent['kind'],
  { label: string; color: string; dash: string }
> = {
  defense: { label: 'Пакт обороны', color: '#186E48', dash: '3.2 2.6' },
  trade: { label: 'Торг. союз', color: '#8E631D', dash: '2.6 2.6' },
  feud: { label: 'Вражда', color: '#9E2A2B', dash: '2 2.4' }
};

/** Архивные чернильные цвета для светлого пергамента */
const STATUS_META: Record<
  NeighborStatus,
  {
    label: string;
    ink: string;
    pinFill: string;
    overlayFill: string;
    badgeBg: string;
    badgeBorder: string;
  }
> = {
  ally: {
    label: 'Союз',
    ink: '#186E48',
    pinFill: '#1D8256',
    overlayFill: 'rgba(24, 110, 72, 0.14)',
    badgeBg: 'rgba(24, 110, 72, 0.13)',
    badgeBorder: 'rgba(24, 110, 72, 0.45)'
  },
  trade: {
    label: 'Торговля',
    ink: '#8E631D',
    pinFill: '#B8842B',
    overlayFill: 'rgba(181, 139, 66, 0.14)',
    badgeBg: 'rgba(181, 139, 66, 0.16)',
    badgeBorder: 'rgba(142, 99, 29, 0.45)'
  },
  neutral: {
    label: 'Нейтрал',
    ink: '#5E4B39',
    pinFill: '#7D6954',
    overlayFill: 'rgba(94, 75, 57, 0.08)',
    badgeBg: 'rgba(94, 75, 57, 0.11)',
    badgeBorder: 'rgba(94, 75, 57, 0.35)'
  },
  tense: {
    label: 'Напряжение',
    ink: '#A44F1E',
    pinFill: '#C26227',
    overlayFill: 'rgba(194, 98, 39, 0.15)',
    badgeBg: 'rgba(194, 98, 39, 0.14)',
    badgeBorder: 'rgba(164, 79, 30, 0.45)'
  },
  war: {
    label: 'Война',
    ink: '#9E2A2B',
    pinFill: '#9E2A2B',
    overlayFill: 'rgba(158, 42, 43, 0.2)',
    badgeBg: 'rgba(158, 42, 43, 0.14)',
    badgeBorder: 'rgba(158, 42, 43, 0.55)'
  }
};

const STATUS_ORDER: NeighborStatus[] = ['ally', 'trade', 'neutral', 'tense', 'war'];

/** Полупрозрачные контуры регионов поверх иллюстрированной карты (viewBox 320×236) */
const NATION_COAST_PATHS: Record<string, string> = {
  nation_mediana:
    'M 124 106 C 128 88, 147 79, 167 81 C 187 83, 200 96, 198 115 C 196 132, 187 146, 167 149 C 148 152, 129 143, 122 126 C 119 119, 121 112, 124 106 Z',
  nation_portonord:
    'M 30 52 C 28 34, 48 21, 74 19 C 98 17, 118 27, 120 44 C 122 62, 107 78, 85 83 C 65 88, 44 80, 34 67 C 30 62, 30 57, 30 52 Z',
  nation_mountain:
    'M 199 56 C 201 37, 222 22, 248 20 C 276 18, 297 31, 299 50 C 301 69, 286 85, 264 89 C 242 93, 219 86, 205 73 C 200 68, 198 62, 199 56 Z',
  nation_west_bloc:
    'M 19 149 C 17 131, 32 117, 52 117 C 71 117, 87 130, 89 148 C 91 164, 79 178, 59 181 C 41 184, 23 172, 19 156 Z',
  nation_steppe:
    'M 215 138 C 217 121, 236 109, 260 111 C 283 113, 301 125, 301 142 C 301 159, 287 171, 264 173 C 242 175, 223 167, 215 151 Z',
  nation_east_dragon:
    'M 235 204 C 236 190, 250 183, 270 183 C 290 183, 304 190, 305 204 C 306 218, 292 226, 270 226 C 248 226, 234 218, 235 204 Z'
};

/** Берега по обе стороны Южного Пролива */
const SOUTH_STRAIT_PATH =
  'M 122 206 C 122 193, 136 187, 152 188 C 149 197, 149 210, 152 221 C 136 222, 122 217, 122 206 Z M 164 188 C 180 187, 194 193, 196 206 C 197 217, 182 222, 165 221 C 168 210, 168 197, 164 188 Z';

const ROUTE_BEND: Record<string, number> = {
  nation_portonord: -0.15,
  nation_mountain: 0.15,
  nation_steppe: -0.14,
  nation_west_bloc: 0.14,
  nation_east_dragon: 0.12,
  nation_mediana: 0.12,
  nation_south_strait: -0.12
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
      fill: 'rgba(24, 110, 72, 0.2)',
      stroke: '#186E48',
      dot: '#186E48',
      label: 'Под вашим контролем',
      short: 'Наш'
    };
  }
  if (controller === 'enemy') {
    return {
      fill: 'rgba(158, 42, 43, 0.22)',
      stroke: '#9E2A2B',
      dot: '#9E2A2B',
      label: 'Контролирует противник',
      short: 'Врага'
    };
  }
  return {
    fill: 'rgba(181, 139, 66, 0.16)',
    stroke: '#8E631D',
    dot: '#8E631D',
    label: 'Спорная зона',
    short: 'Спорный'
  };
}

function formatScore(score: number): string {
  if (score > 0) return `+${score}`;
  return `${score}`;
}

/** Приближённая ширина пергаментной плашки под названием державы */
function estimateLabelWidth(text: string, fontSize: number): number {
  return Math.max(30, Math.round(text.length * fontSize * 0.62 + 10));
}

function MegaprojectIcon({ icon, color }: { icon: string; color: string }) {
  const stroke = {
    fill: 'none',
    stroke: color,
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const
  };
  switch (icon) {
    case 'bridge':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <path d="M 1.5 11.5 H 14.5" {...stroke} />
          <path d="M 4 11.5 V 4.5 M 12 11.5 V 4.5" {...stroke} />
          <path d="M 1.5 9 Q 4 5 8 8.5 Q 12 5 14.5 9" {...stroke} strokeWidth={1.15} />
        </svg>
      );
    case 'dome':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <path d="M 2.5 11.5 A 5.5 5.5 0 0 1 13.5 11.5 Z" {...stroke} />
          <path d="M 8 3 V 6 M 5.5 6.5 L 10.5 6.5" {...stroke} strokeWidth={1.15} />
        </svg>
      );
    case 'chip':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <rect x="4.5" y="4.5" width="7" height="7" rx="1.2" {...stroke} />
          <path
            d="M 6.5 2.5 V 4.5 M 9.5 2.5 V 4.5 M 6.5 11.5 V 13.5 M 9.5 11.5 V 13.5 M 2.5 6.5 H 4.5 M 2.5 9.5 H 4.5 M 11.5 6.5 H 13.5 M 11.5 9.5 H 13.5"
            {...stroke}
            strokeWidth={1.15}
          />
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
  const canAffordMegaproject = gameState.meters.economy >= 10;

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

  const defensePactEligible = !isSelectedAtWar && selectedRel.score >= 1;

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
    <div
      className="modal-enter baize-felt absolute inset-0 z-50 flex flex-col overflow-hidden"
      style={BAIZE_SHELL_STYLE}
    >
      {/* Шапка: полированный орех и латунь */}
      <div
        className="flex items-center justify-between px-3.5 py-2.5 shrink-0 gap-2"
        style={WALNUT_HEADER_STYLE}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{
                background: 'linear-gradient(135deg, #F5D993 0%, #B58B42 100%)',
                boxShadow: '0 0 6px rgba(226, 190, 111, 0.55)'
              }}
              aria-hidden="true"
            />
            <h2 className="font-serif-title text-[18px] font-bold text-[#FBF4E5] leading-tight truncate tracking-wide">
              Атлас региона
            </h2>
          </div>
          <p className="font-ui text-[9.5px] text-[#E6D6B8] truncate mt-0.5">
            {playerNation.name}
            {gameState.warTheater ? ` · Война: ${gameState.warTheater.enemyName}` : ''}
          </p>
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

      {/* Основная прокручиваемая область */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-2.5 py-2 flex flex-col gap-2">
        {/* Пергаментная сводка дипломатии */}
        <div
          className="parchment-panel px-2.5 py-1.5 rounded-xl flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-ui text-[9.5px] text-[#241911] shrink-0"
          style={PARCHMENT_CARD_STYLE}
        >
          <span>
            Союз: <strong style={{ color: '#186E48' }}>{allyCount}</strong>
          </span>
          <span className="text-[#8E631D]/55">•</span>
          <span>
            Торговля: <strong style={{ color: '#8E631D' }}>{tradeCount}</strong>
          </span>
          <span className="text-[#8E631D]/55">•</span>
          <span>
            Война:{' '}
            <strong style={{ color: warCount > 0 ? '#9E2A2B' : '#5E4B39' }}>
              {warCount}
            </strong>
          </span>
          <span className="text-[#8E631D]/55">•</span>
          <span>
            Пролив:{' '}
            <strong style={{ color: straitMeta.dot }}>{straitMeta.short}</strong>
          </span>
        </div>

        {/* Музейная иллюстрированная SVG-карта на архивном пергаменте */}
        <div
          className="relative rounded-2xl overflow-hidden shrink-0"
          style={{
            border: '2px solid #9C732C',
            boxShadow:
              '0 10px 24px rgba(5, 16, 11, 0.55), inset 0 0 0 1px rgba(226, 190, 111, 0.65)',
            backgroundColor: '#E8D9B8'
          }}
        >
          <svg
            viewBox="0 0 320 236"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Иллюстрированная карта региона и соседних держав"
          >
            <defs>
              {/* Тёплая сепия-виньетка по краям */}
              <radialGradient id="wm-vignette" cx="50%" cy="50%" r="64%">
                <stop offset="62%" stopColor="#3B2414" stopOpacity="0" />
                <stop offset="88%" stopColor="#3B2414" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#26160B" stopOpacity="0.34" />
              </radialGradient>

              <linearGradient id="wm-brassBorder" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E2BE6F" />
                <stop offset="48%" stopColor="#9C732C" />
                <stop offset="100%" stopColor="#E2BE6F" />
              </linearGradient>

              <linearGradient id="wm-waxSeal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C13B3C" />
                <stop offset="60%" stopColor="#9E2A2B" />
                <stop offset="100%" stopColor="#6D191A" />
              </linearGradient>

              <linearGradient id="wm-brassPin" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5DA95" />
                <stop offset="55%" stopColor="#C9983E" />
                <stop offset="100%" stopColor="#8E631D" />
              </linearGradient>

              <filter id="wm-pinShadow" x="-60%" y="-60%" width="220%" height="220%">
                <feDropShadow dx="0" dy="1.2" stdDeviation="1.1" floodColor="#241911" floodOpacity="0.45" />
              </filter>

              <filter id="wm-waxShadow" x="-70%" y="-70%" width="240%" height="240%">
                <feDropShadow dx="0" dy="1.4" stdDeviation="1.3" floodColor="#241911" floodOpacity="0.55" />
              </filter>
            </defs>

            {/* Фон: гравированный архивный атлас */}
            <image
              href={assetUrl('sprites/map/atlas_parchment_bg.jpg')}
              x="0"
              y="0"
              width="320"
              height="236"
              preserveAspectRatio="xMidYMid slice"
            />

            {/* Деликатная сепия-виньетка для глубины */}
            <rect x="0" y="0" width="320" height="236" fill="url(#wm-vignette)" pointerEvents="none" />

            {/* Двойная антикварная латунная рамка */}
            <rect
              x="2.5"
              y="2.5"
              width="315"
              height="231"
              rx="8"
              fill="none"
              stroke="url(#wm-brassBorder)"
              strokeWidth="1.6"
              pointerEvents="none"
            />
            <rect
              x="6"
              y="6"
              width="308"
              height="224"
              rx="5.5"
              fill="none"
              stroke="#E2BE6F"
              strokeWidth="0.65"
              strokeOpacity="0.78"
              pointerEvents="none"
            />

            {/* Мягкие полупрозрачные контуры регионов поверх карты */}
            {NATIONS.map((nation) => {
              const isPlayer = nation.id === playerNation.id;
              const isSelected = selectedId === nation.id;
              const rel = resolveRelation(nation.id);
              const meta = STATUS_META[rel.status];
              const fillColor = isPlayer
                ? 'rgba(226, 190, 111, 0.2)'
                : meta.overlayFill;
              const strokeColor = isSelected
                ? '#241911'
                : isPlayer
                  ? '#8E631D'
                  : rel.status === 'war'
                    ? '#9E2A2B'
                    : meta.ink;
              const d = NATION_COAST_PATHS[nation.id];

              return (
                <g key={`land-${nation.id}`}>
                  {isSelected && (
                    <path
                      d={d}
                      fill="none"
                      stroke="#FBF4E5"
                      strokeOpacity="0.75"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                      pointerEvents="none"
                    />
                  )}
                  <path
                    d={d}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeOpacity={isSelected ? 0.92 : isPlayer ? 0.72 : 0.42}
                    strokeWidth={isSelected ? 1.45 : isPlayer ? 1.25 : 0.85}
                    strokeDasharray={isPlayer || isSelected || rel.status === 'war' ? undefined : '3 2.2'}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-opacity"
                    onClick={() => handleSelectRegion(nation.id)}
                  />
                </g>
              );
            })}

            {/* Зона Южного Пролива */}
            <g>
              {selectedIsStrait && (
                <path
                  d={SOUTH_STRAIT_PATH}
                  fill="none"
                  stroke="#FBF4E5"
                  strokeOpacity="0.78"
                  strokeWidth="3"
                  pointerEvents="none"
                />
              )}
              <path
                d={SOUTH_STRAIT_PATH}
                fill={straitMeta.fill}
                stroke={selectedIsStrait ? '#241911' : straitMeta.stroke}
                strokeOpacity={selectedIsStrait ? 0.92 : 0.62}
                strokeWidth={selectedIsStrait ? 1.4 : 0.95}
                strokeDasharray="3 2"
                strokeLinejoin="round"
                className="cursor-pointer"
                onClick={() => handleSelectRegion(SOUTH_STRAIT_META.id)}
              />
            </g>

            {/* Тонкие пунктирные дуги автономных пактов соседей */}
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
                      strokeWidth="1.05"
                      strokeOpacity="0.52"
                      strokeDasharray={meta.dash}
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>
            )}

            {/* Изогнутые дипломатические чернильные маршруты от игрока */}
            {neighbors.map((nation) => {
              const rel = resolveRelation(nation.id);
              const meta = STATUS_META[rel.status];
              const isWar = rel.status === 'war';
              const isTradeOrAlly = rel.status === 'ally' || rel.status === 'trade';
              const isSelected = selectedId === nation.id;
              const curve = buildCurvePath(
                playerNation.mapPos,
                nation.mapPos,
                ROUTE_BEND[nation.id] ?? 0.14
              );

              return (
                <g key={`link-${nation.id}`}>
                  {/* Тонкая пергаментная подложка под линией для контраста */}
                  <path
                    d={curve.d}
                    fill="none"
                    stroke="#FBF4E5"
                    strokeWidth={isWar ? 3.2 : isSelected ? 2.9 : 2.1}
                    strokeOpacity={isWar ? 0.55 : isSelected ? 0.58 : 0.35}
                    strokeLinecap="round"
                    pointerEvents="none"
                  />

                  <path
                    d={curve.d}
                    fill="none"
                    stroke={meta.ink}
                    strokeWidth={isWar ? 2 : isSelected ? 1.8 : 1.25}
                    strokeOpacity={isWar ? 0.95 : isSelected ? 0.92 : 0.68}
                    strokeDasharray={
                      isWar ? '4.5 3.2' : rel.status === 'neutral' ? '2.5 3' : undefined
                    }
                    strokeLinecap="round"
                    pointerEvents="none"
                  >
                    {isWar && (
                      <animate
                        attributeName="stroke-dashoffset"
                        from="0"
                        to="-15.4"
                        dur="1.05s"
                        repeatCount="indefinite"
                      />
                    )}
                  </path>

                  {/* Бегущая точка по торговым / союзным маршрутам */}
                  {isTradeOrAlly && (
                    <g pointerEvents="none">
                      <circle r={rel.status === 'ally' ? 2.6 : 2.2} fill="#FBF4E5" opacity="0.9">
                        <animateMotion
                          dur={rel.status === 'ally' ? '3.8s' : '5s'}
                          repeatCount="indefinite"
                          path={curve.d}
                        />
                      </circle>
                      <circle r={rel.status === 'ally' ? 1.8 : 1.5} fill={meta.ink}>
                        <animateMotion
                          dur={rel.status === 'ally' ? '3.8s' : '5s'}
                          repeatCount="indefinite"
                          path={curve.d}
                        />
                      </circle>
                    </g>
                  )}

                  {/* Сургучная печать ⚔ на линии фронта */}
                  {isWar && (
                    <g
                      transform={`translate(${curve.mid.x.toFixed(1)}, ${curve.mid.y.toFixed(1)})`}
                      filter="url(#wm-waxShadow)"
                      pointerEvents="none"
                    >
                      <circle r="8.2" fill="url(#wm-waxSeal)" stroke="#E2BE6F" strokeWidth="0.9">
                        <animate
                          attributeName="r"
                          values="7.6;8.9;7.6"
                          dur="1.25s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle
                        r="6.2"
                        fill="none"
                        stroke="#FBF4E5"
                        strokeOpacity="0.45"
                        strokeWidth="0.55"
                      />
                      <text
                        y="2.7"
                        textAnchor="middle"
                        fill="#FBF4E5"
                        fontSize="7.6"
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
              const strokeInk = isWar
                ? '#9E2A2B'
                : gameState.straitController === 'player'
                  ? '#186E48'
                  : gameState.straitController === 'enemy'
                    ? '#9E2A2B'
                    : '#5E4B39';
              const curve = buildCurvePath(
                playerNation.mapPos,
                SOUTH_STRAIT_META.mapPos,
                ROUTE_BEND[SOUTH_STRAIT_META.id]
              );
              return (
                <g pointerEvents="none">
                  <path
                    d={curve.d}
                    fill="none"
                    stroke="#FBF4E5"
                    strokeWidth={isWar ? 3 : 2.1}
                    strokeOpacity="0.48"
                    strokeLinecap="round"
                  />
                  <path
                    d={curve.d}
                    fill="none"
                    stroke={strokeInk}
                    strokeWidth={isWar ? 1.95 : selectedIsStrait ? 1.65 : 1.15}
                    strokeOpacity={isWar ? 0.94 : 0.72}
                    strokeDasharray={isWar ? '4.5 3.2' : '3 2.8'}
                    strokeLinecap="round"
                  >
                    {isWar && (
                      <animate
                        attributeName="stroke-dashoffset"
                        from="0"
                        to="-15.4"
                        dur="1.05s"
                        repeatCount="indefinite"
                      />
                    )}
                  </path>
                  {isWar && (
                    <g
                      transform={`translate(${curve.mid.x.toFixed(1)}, ${curve.mid.y.toFixed(1)})`}
                      filter="url(#wm-waxShadow)"
                    >
                      <circle r="8.2" fill="url(#wm-waxSeal)" stroke="#E2BE6F" strokeWidth="0.9">
                        <animate
                          attributeName="r"
                          values="7.6;8.9;7.6"
                          dur="1.25s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <text y="2.7" textAnchor="middle" fill="#FBF4E5" fontSize="7.6" fontWeight="700">
                        ⚔
                      </text>
                    </g>
                  )}
                </g>
              );
            })()}

            {/* Анимированная латунная роза ветров в левом нижнем углу */}
            <g transform="translate(33, 200)" pointerEvents="none" filter="url(#wm-pinShadow)">
              <circle
                r="15.5"
                fill="#FBF4E5"
                fillOpacity="0.88"
                stroke="#9C732C"
                strokeWidth="1.1"
              />
              <circle
                r="12.5"
                fill="none"
                stroke="#B58B42"
                strokeWidth="0.55"
                strokeDasharray="1.6 2"
              />
              <g className="compass-sway" style={{ transformOrigin: '0px 0px' }}>
                <polygon points="-7.2,-7.2 -1.3,-1.3 0,0 -1.3,0" fill="#8E631D" fillOpacity="0.48" />
                <polygon points="7.2,-7.2 1.3,0 0,0 1.3,-1.3" fill="#8E631D" fillOpacity="0.48" />
                <polygon points="7.2,7.2 1.3,1.3 0,0 0,1.3" fill="#8E631D" fillOpacity="0.48" />
                <polygon points="-7.2,7.2 0,1.3 0,0 -1.3,1.3" fill="#8E631D" fillOpacity="0.48" />
                {/* Главные лучи */}
                <polygon points="0,-11.2 2.2,-2.2 0,0 -2.2,-2.2" fill="#9E2A2B" />
                <polygon points="0,11.2 2.2,2.2 0,0 -2.2,2.2" fill="#5E4B39" fillOpacity="0.85" />
                <polygon points="-11.2,0 -2.2,-2.2 0,0 -2.2,2.2" fill="#8E631D" fillOpacity="0.8" />
                <polygon points="11.2,0 2.2,-2.2 0,0 2.2,2.2" fill="#8E631D" fillOpacity="0.8" />
                <circle r="1.8" fill="#E2BE6F" stroke="#241911" strokeWidth="0.5" />
              </g>
              <text
                y="-17.5"
                textAnchor="middle"
                fill="#241911"
                fontSize="5.6"
                fontWeight="800"
                className="font-ui"
              >
                С
              </text>
              <text
                x="18.2"
                y="2"
                textAnchor="middle"
                fill="#5E4B39"
                fontSize="4.8"
                fontWeight="700"
                className="font-ui"
              >
                В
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
                  <circle r="8.5" fill="transparent" />
                  {stage === 0 ? (
                    <circle
                      r="2.2"
                      fill="#FBF4E5"
                      fillOpacity="0.72"
                      stroke="#8E631D"
                      strokeOpacity="0.6"
                      strokeWidth="0.75"
                    />
                  ) : isCompleted ? (
                    <g filter="url(#wm-pinShadow)">
                      <polygon
                        points="0,-5.8 5.8,0 0,5.8 -5.8,0"
                        fill="url(#wm-brassPin)"
                        stroke="#241911"
                        strokeWidth="0.7"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 0 -2.9 L 0.85 -0.85 L 2.9 0 L 0.85 0.85 L 0 2.9 L -0.85 0.85 L -2.9 0 L -0.85 -0.85 Z"
                        fill="#FBF4E5"
                      />
                    </g>
                  ) : (
                    <g filter="url(#wm-pinShadow)">
                      <circle
                        r="4.8"
                        fill="#FBF4E5"
                        stroke="#8E631D"
                        strokeWidth="1.05"
                        strokeDasharray={stage === 1 ? '2.2 2.2' : '4 1.4'}
                      />
                      <circle r="1.9" fill={stage === 2 ? '#186E48' : '#8E631D'} />
                    </g>
                  )}
                </g>
              );
            })}

            {/* Скульптурные латунные/сургучные булавки столиц и пергаментные плашки */}
            {NATIONS.map((nation) => {
              const isPlayer = nation.id === playerNation.id;
              const isSelected = selectedId === nation.id;
              const rel = resolveRelation(nation.id);
              const meta = STATUS_META[rel.status];
              const isWar = !isPlayer && rel.status === 'war';

              const labelText = nation.shortName;
              const fontSize = isPlayer ? 7.2 : nation.id === 'nation_east_dragon' ? 6.5 : 6.7;
              const pillW = estimateLabelWidth(labelText, fontSize);
              const pillH = 10.2;
              const labelX =
                nation.id === 'nation_west_bloc'
                  ? 56
                  : nation.id === 'nation_east_dragon'
                    ? 270
                    : nation.mapPos.x;
              const labelY =
                nation.id === 'nation_east_dragon'
                  ? 218.5
                  : nation.mapPos.y + 15.8;

              return (
                <g
                  key={`node-${nation.id}`}
                  className="cursor-pointer"
                  onClick={() => handleSelectRegion(nation.id)}
                >
                  {/* Двойное кольцо выделения */}
                  {isSelected && (
                    <circle
                      cx={nation.mapPos.x}
                      cy={nation.mapPos.y}
                      r={isPlayer ? 11.4 : 10.2}
                      fill="none"
                      stroke="#241911"
                      strokeWidth="1.4"
                      strokeOpacity="0.92"
                    />
                  )}
                  {(isSelected || isPlayer) && (
                    <circle
                      cx={nation.mapPos.x}
                      cy={nation.mapPos.y}
                      r={isPlayer ? 9.8 : 8.7}
                      fill="none"
                      stroke={isPlayer ? '#E2BE6F' : '#FBF4E5'}
                      strokeWidth="1.2"
                      strokeOpacity="0.95"
                    />
                  )}

                  {/* Скульптурная булавка */}
                  <g filter="url(#wm-pinShadow)">
                    <circle
                      cx={nation.mapPos.x}
                      cy={nation.mapPos.y}
                      r={isPlayer ? 7.2 : 6}
                      fill={isWar ? 'url(#wm-waxSeal)' : isPlayer ? 'url(#wm-brassPin)' : '#FBF4E5'}
                      stroke={isWar ? '#FBF4E5' : isPlayer ? '#241911' : '#9C732C'}
                      strokeWidth={isPlayer ? 1.15 : 1.1}
                    />
                    <circle
                      cx={nation.mapPos.x}
                      cy={nation.mapPos.y}
                      r={isPlayer ? 3 : 2.6}
                      fill={isWar ? '#FBF4E5' : isPlayer ? '#241911' : meta.pinFill}
                    />
                  </g>

                  {/* Корона над столицей игрока */}
                  {isPlayer && (
                    <path
                      d={`M ${nation.mapPos.x - 4.8} ${nation.mapPos.y - 10.8} L ${nation.mapPos.x - 5.8} ${nation.mapPos.y - 15.6} L ${nation.mapPos.x - 2.1} ${nation.mapPos.y - 13} L ${nation.mapPos.x} ${nation.mapPos.y - 17} L ${nation.mapPos.x + 2.1} ${nation.mapPos.y - 13} L ${nation.mapPos.x + 5.8} ${nation.mapPos.y - 15.6} L ${nation.mapPos.x + 4.8} ${nation.mapPos.y - 10.8} Z`}
                      fill="url(#wm-brassPin)"
                      stroke="#241911"
                      strokeWidth="0.65"
                      strokeLinejoin="round"
                    />
                  )}

                  {/* Удобная зона нажатия */}
                  <circle cx={nation.mapPos.x} cy={nation.mapPos.y} r="17" fill="transparent" />

                  {/* Пергаментная плашка-подложка под эспрессо-подписью */}
                  <g filter="url(#wm-pinShadow)">
                    <rect
                      x={labelX - pillW / 2}
                      y={labelY - pillH / 2}
                      width={pillW}
                      height={pillH}
                      rx="3.5"
                      fill={isSelected ? '#241911' : isPlayer ? '#3A2416' : '#FBF4E5'}
                      fillOpacity={isSelected || isPlayer ? 0.94 : 0.93}
                      stroke={isSelected || isPlayer ? '#E2BE6F' : isWar ? '#9E2A2B' : '#B58B42'}
                      strokeWidth={isSelected ? 0.95 : 0.7}
                    />
                    <text
                      x={labelX}
                      y={labelY + 2.3}
                      textAnchor="middle"
                      fill={isSelected || isPlayer ? '#FBF4E5' : '#241911'}
                      fontSize={fontSize}
                      fontWeight={isPlayer || isSelected ? '700' : '600'}
                      className="font-ui"
                    >
                      {labelText}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Узел Южного Пролива */}
            {(() => {
              const labelW = estimateLabelWidth(SOUTH_STRAIT_META.shortName, 6.4);
              const labelY = 221.5;
              return (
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
                      stroke="#241911"
                      strokeWidth="1.35"
                    />
                  )}
                  <g filter="url(#wm-pinShadow)">
                    <circle
                      cx={SOUTH_STRAIT_META.mapPos.x}
                      cy={SOUTH_STRAIT_META.mapPos.y}
                      r="5.4"
                      fill="#FBF4E5"
                      stroke={straitMeta.stroke}
                      strokeWidth="1.35"
                    />
                    <circle
                      cx={SOUTH_STRAIT_META.mapPos.x}
                      cy={SOUTH_STRAIT_META.mapPos.y}
                      r="2.2"
                      fill={straitMeta.dot}
                    />
                  </g>
                  <circle
                    cx={SOUTH_STRAIT_META.mapPos.x}
                    cy={SOUTH_STRAIT_META.mapPos.y}
                    r="16"
                    fill="transparent"
                  />
                  <g filter="url(#wm-pinShadow)">
                    <rect
                      x={SOUTH_STRAIT_META.mapPos.x - labelW / 2}
                      y={labelY - 4.8}
                      width={labelW}
                      height="9.6"
                      rx="3"
                      fill={selectedIsStrait ? '#241911' : '#FBF4E5'}
                      fillOpacity="0.93"
                      stroke={selectedIsStrait ? '#E2BE6F' : '#B58B42'}
                      strokeWidth="0.7"
                    />
                    <text
                      x={SOUTH_STRAIT_META.mapPos.x}
                      y={labelY + 2.2}
                      textAnchor="middle"
                      fill={selectedIsStrait ? '#FBF4E5' : '#241911'}
                      fontSize="6.4"
                      fontWeight={selectedIsStrait ? '700' : '600'}
                      className="font-ui"
                    >
                      {SOUTH_STRAIT_META.shortName}
                    </text>
                  </g>
                </g>
              );
            })()}
          </svg>
        </div>

        {/* Пергаментная легенда статусов */}
        <div
          className="parchment-panel flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 px-2.5 py-1 rounded-xl shrink-0"
          style={PARCHMENT_CARD_STYLE}
        >
          {STATUS_ORDER.map((status) => (
            <div key={status} className="flex items-center gap-1">
              <span
                className="w-2 h-2 rounded-full shrink-0 border border-[#241911]/25"
                style={{ backgroundColor: STATUS_META[status].pinFill }}
              />
              <span className="font-ui text-[8.8px] font-semibold text-[#5E4B39] whitespace-nowrap">
                {STATUS_META[status].label}
              </span>
            </div>
          ))}
        </div>

        {/* Переключатель вкладок: Регион / Мегапроекты */}
        <div
          className="parchment-panel grid grid-cols-2 gap-1 p-1 rounded-xl shrink-0"
          style={PARCHMENT_CARD_STYLE}
          role="tablist"
          aria-label="Разделы атласа"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'region'}
            onClick={() => setActiveTab('region')}
            className={`px-2 py-1.5 rounded-[9px] font-ui text-[10.5px] font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'region' ? '' : 'text-[#5E4B39] hover:text-[#241911]'
            }`}
            style={activeTab === 'region' ? WALNUT_ACTIVE_PILL_STYLE : undefined}
          >
            Регион
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'megaprojects'}
            onClick={() => setActiveTab('megaprojects')}
            className={`px-2 py-1.5 rounded-[9px] font-ui text-[10.5px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
              activeTab === 'megaprojects' ? '' : 'text-[#5E4B39] hover:text-[#241911]'
            }`}
            style={activeTab === 'megaprojects' ? WALNUT_ACTIVE_PILL_STYLE : undefined}
          >
            <span>Мегапроекты</span>
            <span
              className="px-1.5 py-px rounded-full text-[8.5px] font-bold leading-tight"
              style={
                activeTab === 'megaprojects'
                  ? { backgroundColor: 'rgba(226, 190, 111, 0.28)', color: '#F5DA95' }
                  : { backgroundColor: 'rgba(94, 75, 57, 0.14)', color: '#5E4B39' }
              }
            >
              {completedMegaprojectsCount}/{megaprojectDefs.length}
            </span>
          </button>
        </div>

        {activeTab === 'region' ? (
          <>
            {/* Пергаментное досье выбранного региона */}
            <div
              className="parchment-panel p-3 rounded-2xl shrink-0 space-y-2.5"
              style={PARCHMENT_CARD_STYLE}
            >
              {selectedIsStrait ? (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-serif-title text-[16px] font-bold text-[#241911] leading-tight truncate">
                        {SOUTH_STRAIT_META.name}
                      </div>
                      <div className="font-ui text-[9.5px] font-medium text-[#5E4B39] truncate mt-0.5">
                        Стратегический пролив · {straitMeta.label}
                      </div>
                    </div>
                    <span
                      className="px-2 py-0.5 rounded-full font-ui text-[9px] font-bold border shrink-0 whitespace-nowrap"
                      style={{
                        color: selectedStatusMeta.ink,
                        backgroundColor: selectedStatusMeta.badgeBg,
                        borderColor: selectedStatusMeta.badgeBorder
                      }}
                    >
                      {selectedStatusMeta.label}
                    </span>
                  </div>

                  <p className="font-body text-[11px] text-[#3F2F22] leading-snug">
                    Ключ к морским пошлинам и флотской логистике всего региона.
                  </p>

                  {/* 7-точечная шкала отношений */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-ui text-[10px] font-semibold text-[#5E4B39]">
                      Отношения:
                    </span>
                    <span
                      className="font-ui text-[10.5px] font-bold"
                      style={{ color: selectedStatusMeta.ink }}
                    >
                      {formatScore(selectedRel.score)}
                    </span>
                    <div className="flex items-center gap-1 ml-0.5" aria-hidden="true">
                      {[-3, -2, -1, 0, 1, 2, 3].map((step) => {
                        const active = step === selectedRel.score;
                        const fill = step < 0 ? '#9E2A2B' : step === 0 ? '#8E631D' : '#186E48';
                        return (
                          <span
                            key={step}
                            className="w-2.5 h-2.5 rounded-full transition-all border"
                            style={{
                              backgroundColor: active ? fill : 'transparent',
                              borderColor: fill,
                              opacity: active ? 1 : 0.35,
                              boxShadow: active ? '0 0 0 1.5px rgba(251, 244, 229, 0.9)' : undefined
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {recentBattleLog.length > 0 && (
                    <div
                      className="rounded-xl px-2.5 py-2 space-y-1"
                      style={{
                        backgroundColor: 'rgba(158, 42, 43, 0.09)',
                        border: '1px solid rgba(158, 42, 43, 0.4)'
                      }}
                    >
                      <div className="font-ui text-[8.5px] font-bold uppercase tracking-[0.12em] text-[#9E2A2B]">
                        Сводки фронта
                      </div>
                      {recentBattleLog.map((entry, idx) => (
                        <p
                          key={`${idx}-${entry}`}
                          className="font-body text-[10.5px] text-[#3B1919] leading-snug"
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
                        className="reigns-btn px-3 py-1.5 font-ui text-[10px] font-bold text-[#241911] cursor-pointer whitespace-nowrap"
                        style={{
                          background: 'linear-gradient(180deg, #E3B860 0%, #BD8A32 100%)',
                          border: '1px solid #8E631D'
                        }}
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
                      <div className="font-serif-title text-[16px] font-bold text-[#241911] leading-tight truncate">
                        {selectedNation.name}
                      </div>
                      <div className="font-ui text-[9.5px] font-medium text-[#5E4B39] truncate mt-0.5">
                        {selectedNation.regionLabel} · столица {selectedNation.capitalName}
                      </div>
                    </div>
                    {selectedIsPlayer ? (
                      <span
                        className="px-2 py-0.5 rounded-full font-ui text-[9px] font-bold border shrink-0 whitespace-nowrap"
                        style={{
                          color: '#3A2416',
                          backgroundColor: 'rgba(181, 139, 66, 0.24)',
                          borderColor: '#8E631D'
                        }}
                      >
                        Ваша держава
                      </span>
                    ) : (
                      <span
                        className="px-2 py-0.5 rounded-full font-ui text-[9px] font-bold border shrink-0 whitespace-nowrap"
                        style={{
                          color: selectedStatusMeta.ink,
                          backgroundColor: selectedStatusMeta.badgeBg,
                          borderColor: selectedStatusMeta.badgeBorder
                        }}
                      >
                        {selectedStatusMeta.label}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <p className="font-body text-[11px] italic text-[#3F2F22] leading-snug">
                      «{selectedNation.motto}»
                    </p>
                    {!selectedIsPlayer && selectedNation.territoryName && (
                      <div className="flex items-center gap-1.5 font-ui text-[9.5px]">
                        <span className="text-[#5E4B39]">Трофей победы:</span>
                        <span
                          className="font-bold"
                          style={{
                            color: selectedTerritoryControlled ? '#186E48' : '#8E631D'
                          }}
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
                          className="reigns-btn px-3 py-1.5 font-ui text-[10px] font-bold text-[#241911] cursor-pointer whitespace-nowrap"
                          style={{
                            background: 'linear-gradient(180deg, #E3B860 0%, #BD8A32 100%)',
                            border: '1px solid #8E631D'
                          }}
                        >
                          В Совет →
                        </button>
                      </div>
                    )
                  ) : (
                    <>
                      {/* Шкала отношений + индикатор перезарядки */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <span className="font-ui text-[10px] font-semibold text-[#5E4B39]">
                            Отношения:
                          </span>
                          <span
                            className="font-ui text-[10.5px] font-bold"
                            style={{ color: selectedStatusMeta.ink }}
                          >
                            {formatScore(selectedRel.score)}
                          </span>
                          <div className="flex items-center gap-1 ml-0.5" aria-hidden="true">
                            {[-3, -2, -1, 0, 1, 2, 3].map((step) => {
                              const active = step === selectedRel.score;
                              const fill =
                                step < 0 ? '#9E2A2B' : step === 0 ? '#8E631D' : '#186E48';
                              return (
                                <span
                                  key={step}
                                  className="w-2.5 h-2.5 rounded-full transition-all border"
                                  style={{
                                    backgroundColor: active ? fill : 'transparent',
                                    borderColor: fill,
                                    opacity: active ? 1 : 0.35
                                  }}
                                />
                              );
                            })}
                          </div>
                        </div>

                        {onMapAction && mapCooldown > 0 && (
                          <span
                            className="px-1.5 py-0.5 rounded-full font-ui text-[8.5px] font-bold whitespace-nowrap"
                            style={{
                              color: '#9E2A2B',
                              backgroundColor: 'rgba(158, 42, 43, 0.12)',
                              border: '1px solid rgba(158, 42, 43, 0.38)'
                            }}
                          >
                            КД {mapCooldown}м
                          </span>
                        )}
                      </div>

                      {recentBattleLog.length > 0 && (
                        <div
                          className="rounded-xl px-2.5 py-2 space-y-1"
                          style={{
                            backgroundColor: 'rgba(158, 42, 43, 0.09)',
                            border: '1px solid rgba(158, 42, 43, 0.4)'
                          }}
                        >
                          <div className="font-ui text-[8.5px] font-bold uppercase tracking-[0.12em] text-[#9E2A2B]">
                            Сводки фронта
                          </div>
                          {recentBattleLog.map((entry, idx) => (
                            <p
                              key={`${idx}-${entry}`}
                              className="font-body text-[10.5px] text-[#3B1919] leading-snug"
                            >
                              • {entry}
                            </p>
                          ))}
                        </div>
                      )}

                      {/* Дипломатические действия с точными ценами из gameReducer.ts */}
                      <div className="pt-0.5">
                        {confirmWarId === selectedId ? (
                          <div
                            className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2"
                            style={{
                              backgroundColor: 'rgba(158, 42, 43, 0.1)',
                              border: '1px solid rgba(158, 42, 43, 0.48)'
                            }}
                          >
                            <span className="font-ui text-[10px] font-bold text-[#9E2A2B] truncate">
                              Объявить войну?
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={handleConfirmDeclareWar}
                                className="reigns-btn px-2.5 py-1.5 font-ui text-[10px] font-bold text-[#FBF4E5] cursor-pointer whitespace-nowrap"
                                style={{
                                  background: 'linear-gradient(180deg, #B53536 0%, #862021 100%)',
                                  border: '1px solid #6D191A'
                                }}
                              >
                                Да, в бой!
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmWarId(null)}
                                className="reigns-btn px-2.5 py-1.5 font-ui text-[10px] font-semibold text-[#241911] cursor-pointer whitespace-nowrap"
                                style={{
                                  background: '#EFE2C6',
                                  border: '1px solid #B58B42'
                                }}
                              >
                                Отмена
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            {onMapAction && (
                              <div className="grid grid-cols-2 gap-1.5">
                                {!isSelectedAtWar && (
                                  <button
                                    type="button"
                                    disabled={mapCooldown > 0}
                                    onClick={() => onMapAction('trade_pact', selectedId)}
                                    className="reigns-btn px-2 py-1.5 text-left cursor-pointer min-w-0"
                                    style={
                                      mapCooldown > 0
                                        ? {
                                            background: '#E3D6BC',
                                            border: '1px solid #C2AE8A',
                                            color: '#7A6852'
                                          }
                                        : {
                                            background:
                                              'linear-gradient(180deg, #F6E6BD 0%, #EAD196 100%)',
                                            border: '1px solid #A47B2B',
                                            color: '#241911'
                                          }
                                    }
                                  >
                                    <div className="font-ui text-[10px] font-bold leading-tight truncate">
                                      {mapCooldown > 0 ? `Торг. пакт (${mapCooldown}м)` : 'Торг. пакт'}
                                    </div>
                                    <div className="font-ui text-[8.5px] font-semibold text-[#5E4B39] leading-tight mt-0.5 truncate">
                                      +5 Каз, −4 Сил
                                    </div>
                                  </button>
                                )}

                                {!isSelectedAtWar && (
                                  <button
                                    type="button"
                                    disabled={mapCooldown > 0 || !defensePactEligible}
                                    onClick={() => onMapAction('defense_pact', selectedId)}
                                    className="reigns-btn px-2 py-1.5 text-left cursor-pointer min-w-0"
                                    style={
                                      mapCooldown > 0 || !defensePactEligible
                                        ? {
                                            background: '#E3D6BC',
                                            border: '1px solid #C2AE8A',
                                            color: '#7A6852'
                                          }
                                        : {
                                            background:
                                              'linear-gradient(180deg, #DCEFE4 0%, #C2E2D0 100%)',
                                            border: '1px solid #186E48',
                                            color: '#133C29'
                                          }
                                    }
                                  >
                                    <div className="font-ui text-[10px] font-bold leading-tight truncate">
                                      {mapCooldown > 0 ? `Оборона (${mapCooldown}м)` : 'Оборона'}
                                    </div>
                                    <div
                                      className="font-ui text-[8.5px] font-semibold leading-tight mt-0.5 truncate"
                                      style={{
                                        color: defensePactEligible && mapCooldown === 0 ? '#186E48' : '#7A6852'
                                      }}
                                    >
                                      {defensePactEligible ? '−5 Каз, щит' : 'нужно отн. +1'}
                                    </div>
                                  </button>
                                )}

                                <button
                                  type="button"
                                  disabled={mapCooldown > 0}
                                  onClick={() => onMapAction('spy_network', selectedId)}
                                  className="reigns-btn px-2 py-1.5 text-left cursor-pointer min-w-0"
                                  style={
                                    mapCooldown > 0
                                      ? {
                                          background: '#E3D6BC',
                                          border: '1px solid #C2AE8A',
                                          color: '#7A6852'
                                        }
                                      : {
                                          background:
                                            'linear-gradient(180deg, #DCEAF5 0%, #C3DAEC 100%)',
                                          border: '1px solid #1D5F8F',
                                          color: '#133955'
                                        }
                                  }
                                >
                                  <div className="font-ui text-[10px] font-bold leading-tight truncate">
                                    {mapCooldown > 0 ? `Шпионаж (${mapCooldown}м)` : 'Шпионаж'}
                                  </div>
                                  <div
                                    className="font-ui text-[8.5px] font-semibold leading-tight mt-0.5 truncate"
                                    style={{ color: mapCooldown === 0 ? '#1D5F8F' : '#7A6852' }}
                                  >
                                    −6 Каз, −3 Нар
                                  </div>
                                </button>

                                {!isSelectedAtWar && selectedRel.status !== 'ally' && (
                                  <button
                                    type="button"
                                    disabled={mapCooldown > 0}
                                    onClick={() => onMapAction('ultimatum', selectedId)}
                                    className="reigns-btn px-2 py-1.5 text-left cursor-pointer min-w-0"
                                    style={
                                      mapCooldown > 0
                                        ? {
                                            background: '#E3D6BC',
                                            border: '1px solid #C2AE8A',
                                            color: '#7A6852'
                                          }
                                        : {
                                            background:
                                              'linear-gradient(180deg, #F5DFCE 0%, #EBC7AD 100%)',
                                            border: '1px solid #A44F1E',
                                            color: '#4F240D'
                                          }
                                    }
                                  >
                                    <div className="font-ui text-[10px] font-bold leading-tight truncate">
                                      {mapCooldown > 0 ? `Ультиматум (${mapCooldown}м)` : 'Ультиматум'}
                                    </div>
                                    <div
                                      className="font-ui text-[8.5px] font-semibold leading-tight mt-0.5 truncate"
                                      style={{ color: mapCooldown === 0 ? '#7D3B14' : '#7A6852' }}
                                    >
                                      +7 Каз, +4 Сил, −6 Нар
                                    </div>
                                  </button>
                                )}
                              </div>
                            )}

                            {/* Нижний ряд: Делегация + 2-tap Война */}
                            <div className="flex items-center gap-1.5 pt-0.5">
                              {onOpenCabinet && (
                                <button
                                  type="button"
                                  onClick={handleCabinetClick}
                                  className="reigns-btn flex-1 px-2.5 py-2 font-ui text-[10px] font-bold text-[#241911] cursor-pointer whitespace-nowrap truncate"
                                  style={{
                                    background: 'linear-gradient(180deg, #E3B860 0%, #BD8A32 100%)',
                                    border: '1px solid #8E631D'
                                  }}
                                >
                                  {isSelectedAtWar ? 'Мирные переговоры →' : 'Делегация →'}
                                </button>
                              )}
                              {canDeclareWarOnSelected && (
                                <button
                                  type="button"
                                  onClick={() => setConfirmWarId(selectedId)}
                                  className="reigns-btn px-3 py-2 font-ui text-[10px] font-bold text-[#FBF4E5] cursor-pointer whitespace-nowrap shrink-0"
                                  style={{
                                    background: 'linear-gradient(180deg, #B53536 0%, #862021 100%)',
                                    border: '1px solid #6D191A'
                                  }}
                                >
                                  ⚔ Война
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </>
              ) : null}
            </div>

            {/* Хроника соседей */}
            {latestChronicle.length > 0 && (
              <div
                className="parchment-panel px-3 py-2 rounded-2xl shrink-0 space-y-1"
                style={PARCHMENT_CARD_STYLE}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[9px] font-bold uppercase tracking-[0.12em] text-[#8E631D]">
                    Хроника соседей
                  </span>
                  <span className="font-ui text-[8.5px] font-bold text-[#5E4B39]">
                    {neighborPacts.length}
                  </span>
                </div>
                <div className="space-y-1">
                  {latestChronicle.map((pact) => {
                    const meta = PACT_META[pact.kind];
                    return (
                      <div
                        key={pact.id}
                        className="flex items-start justify-between gap-2 font-body text-[10px] leading-snug text-[#241911]"
                      >
                        <div className="flex items-start gap-1.5 min-w-0">
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0 mt-1"
                            style={{ backgroundColor: meta.color }}
                          />
                          <span className="min-w-0 break-words">{pact.label}</span>
                        </div>
                        <span className="font-ui text-[8.5px] font-semibold text-[#5E4B39] shrink-0 whitespace-nowrap mt-0.5">
                          {pact.turn} м.
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Трофеи под контролем */}
            <div
              className="parchment-panel px-3 py-2 rounded-2xl shrink-0"
              style={PARCHMENT_CARD_STYLE}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-ui text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#8E631D]">
                  Трофеи под контролем
                </span>
                <span className="font-ui text-[9.5px] font-bold text-[#5E4B39]">
                  {gameState.controlledTerritories.length}
                </span>
              </div>
              {gameState.controlledTerritories.length === 0 ? (
                <p className="font-body text-[10.5px] text-[#5E4B39]">
                  Пока нет присоединённых земель
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {gameState.controlledTerritories.map((territory) => (
                    <span
                      key={territory}
                      className="px-2 py-0.5 rounded-full font-ui text-[9.5px] font-bold"
                      style={{
                        color: '#186E48',
                        backgroundColor: 'rgba(24, 110, 72, 0.13)',
                        border: '1px solid rgba(24, 110, 72, 0.42)'
                      }}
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
            <div
              className="parchment-panel flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl"
              style={PARCHMENT_CARD_STYLE}
            >
              <span className="font-ui text-[9.5px] font-semibold text-[#5E4B39]">
                Казна:{' '}
                <strong style={{ color: canAffordMegaproject ? '#186E48' : '#9E2A2B' }}>
                  {economyValue}
                </strong>
                <span className="text-[#5E4B39]"> · −7 Казна · порог 10</span>
              </span>
              <span
                className="px-2 py-0.5 rounded-full font-ui text-[8.5px] font-bold border whitespace-nowrap"
                style={
                  mpCooldown > 0
                    ? {
                        color: '#9E2A2B',
                        backgroundColor: 'rgba(158, 42, 43, 0.12)',
                        borderColor: 'rgba(158, 42, 43, 0.42)'
                      }
                    : {
                        color: '#186E48',
                        backgroundColor: 'rgba(24, 110, 72, 0.12)',
                        borderColor: 'rgba(24, 110, 72, 0.42)'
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
                    className="parchment-panel px-2.5 py-2 rounded-2xl flex items-center justify-between gap-2"
                    style={{
                      ...PARCHMENT_CARD_STYLE,
                      borderColor: isCompleted ? '#186E48' : '#B58B42'
                    }}
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 border border-[#B58B42]/65"
                          style={{ backgroundColor: 'rgba(181, 139, 66, 0.14)' }}
                        >
                          <MegaprojectIcon icon={mp.icon} color="#8E631D" />
                        </span>
                        <span className="font-serif-title text-[13.5px] font-bold text-[#241911] truncate">
                          {mp.name}
                        </span>
                      </div>

                      <p className="font-body text-[9.5px] text-[#5E4B39] leading-snug truncate">
                        {mp.bonusText}
                      </p>

                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center gap-1" aria-hidden="true">
                          {[1, 2, 3].map((pip) => (
                            <span
                              key={pip}
                              className="w-4 h-1.5 rounded-full transition-colors border"
                              style={{
                                backgroundColor:
                                  pip <= stage
                                    ? isCompleted
                                      ? '#186E48'
                                      : '#B58B42'
                                    : 'rgba(94, 75, 57, 0.14)',
                                borderColor:
                                  pip <= stage
                                    ? isCompleted
                                      ? '#186E48'
                                      : '#8E631D'
                                    : 'rgba(94, 75, 57, 0.3)'
                              }}
                            />
                          ))}
                        </div>
                        <span className="font-ui text-[8.5px] font-bold text-[#5E4B39]">
                          {stage}/3
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {isCompleted ? (
                        <span
                          className="inline-flex items-center px-2 py-1 rounded-full font-ui text-[9px] font-bold whitespace-nowrap"
                          style={{
                            color: '#186E48',
                            backgroundColor: 'rgba(24, 110, 72, 0.14)',
                            border: '1px solid rgba(24, 110, 72, 0.45)'
                          }}
                        >
                          Построено ✓
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={buildDisabled}
                          onClick={() => onBuildMegaproject?.(mp.id)}
                          className="reigns-btn px-2 py-1.5 text-center cursor-pointer whitespace-nowrap leading-tight"
                          style={
                            buildDisabled
                              ? {
                                  background: '#E3D6BC',
                                  border: '1px solid #C2AE8A',
                                  color: '#7A6852'
                                }
                              : {
                                  background: 'linear-gradient(180deg, #E3B860 0%, #BD8A32 100%)',
                                  border: '1px solid #8E631D',
                                  color: '#241911'
                                }
                          }
                        >
                          <div className="font-ui text-[9.5px] font-bold">
                            {mpCooldown > 0 ? `КД ${mpCooldown}м` : 'Строить'}
                          </div>
                          {mpCooldown === 0 && (
                            <div className="font-ui text-[7.8px] font-semibold opacity-80">
                              −7 Казна · от 10
                            </div>
                          )}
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
