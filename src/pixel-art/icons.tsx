import { useId } from 'react';
import type { MeterKey } from '../engine/types';

interface IconProps {
  className?: string;
  color?: string;
  size?: number;
}

/**
 * Чеканные круглые медальоны из антикварной латуни и горячей эмали
 * в духе «Сукно и Пергамент»: заполнение снизу вверх, коридор 35–65%
 * и чётко читаемая эмблема при любом уровне ресурса.
 */
export function ReignsMeterIcon({
  meter,
  color,
  fillPercent,
  size = 40,
  danger = false
}: {
  meter: MeterKey;
  color: string;
  fillPercent: number;
  size?: number;
  danger?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const pct = Math.max(0, Math.min(100, fillPercent));

  const bezelGradId = `bezel-${uid}`;
  const bezelInnerGradId = `bezel-in-${uid}`;
  const ivoryGradId = `ivory-${uid}`;
  const enamelSheenId = `enamel-sheen-${uid}`;
  const emblemGradId = `emblem-${uid}`;
  const innerCircleClipId = `circle-clip-${uid}`;
  const fillLevelClipId = `level-clip-${uid}`;

  // Внутренняя чаша медальона: центр (20,20), радиус 14.5 -> диапазон Y [5.5 .. 34.5]
  const bowlTop = 5.5;
  const bowlHeight = 29;
  const yOffset = bowlTop + bowlHeight * (1 - pct / 100);
  const tick35Y = bowlTop + bowlHeight * (1 - 0.35);
  const tick65Y = bowlTop + bowlHeight * (1 - 0.65);

  const activeEnamel = danger ? '#B02A34' : color;
  const grooveColor = danger ? '#4B1012' : '#4D3615';
  const emblemStroke = '#241911';

  const emblem = (() => {
    switch (meter) {
      case 'public': // Корона / народный рейтинг
        return (
          <g>
            <path
              d="M12.2 24.4 L10.8 16.4 L15.6 19.6 L20 13.8 L24.4 19.6 L29.2 16.4 L27.8 24.4 Z"
              fill={`url(#${emblemGradId})`}
              stroke={emblemStroke}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            <rect
              x="12.6"
              y="24.2"
              width="14.8"
              height="2.7"
              rx="1.1"
              fill={`url(#${emblemGradId})`}
              stroke={emblemStroke}
              strokeWidth="1.35"
            />
            <circle cx="20" cy="13.4" r="1.25" fill="#FFF0C4" stroke={emblemStroke} strokeWidth="0.9" />
            <circle cx="10.6" cy="15.9" r="1.05" fill="#FFF0C4" stroke={emblemStroke} strokeWidth="0.85" />
            <circle cx="29.4" cy="15.9" r="1.05" fill="#FFF0C4" stroke={emblemStroke} strokeWidth="0.85" />
            <circle cx="20" cy="22.1" r="0.95" fill="#1E8A58" stroke={emblemStroke} strokeWidth="0.7" />
          </g>
        );
      case 'economy': // Чеканная монета-соверен / казна
        return (
          <g transform="rotate(-14 20 20)">
            <ellipse
              cx="20"
              cy="21.1"
              rx="7.5"
              ry="7.1"
              fill="#5D4115"
              stroke={emblemStroke}
              strokeWidth="1.2"
            />
            <ellipse
              cx="20"
              cy="19.3"
              rx="7.5"
              ry="7.1"
              fill={`url(#${emblemGradId})`}
              stroke={emblemStroke}
              strokeWidth="1.45"
            />
            <ellipse
              cx="20"
              cy="19.3"
              rx="5"
              ry="4.7"
              fill="none"
              stroke="#6F4F19"
              strokeWidth="1.05"
            />
            <path
              d="M20 16.4 V22.2 M18.3 17.7 C18.3 16.9 21.7 16.9 21.7 17.9 C21.7 19.1 18.2 19.2 18.2 20.6 C18.2 21.6 21.8 21.6 21.8 20.6"
              fill="none"
              stroke="#3B270C"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </g>
        );
      case 'security': // Геральдический щит / силовики
        return (
          <g>
            <path
              d="M20 11.4 L28 14.3 V19.6 C28 24.4 24.4 27.6 20 29.3 C15.6 27.6 12 24.4 12 19.6 V14.3 Z"
              fill={`url(#${emblemGradId})`}
              stroke={emblemStroke}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M20 13.7 L25.8 15.8 V19.6 C25.8 23.1 23.2 25.5 20 26.8 C16.8 25.5 14.2 23.1 14.2 19.6 V15.8 Z"
              fill="#7A1E24"
              stroke="#461114"
              strokeWidth="0.9"
            />
            <path
              d="M20 13.7 V26.8 M14.2 19.8 H25.8"
              stroke={`url(#${emblemGradId})`}
              strokeWidth="1.55"
            />
            <path
              d="M20 13.8 L25.7 15.8 V19.7 H20 Z"
              fill="#F3D998"
              fillOpacity="0.88"
            />
            <path
              d="M14.3 19.8 H20 V26.7 C16.9 25.4 14.3 23.1 14.3 19.8 Z"
              fill="#E2BE6F"
              fillOpacity="0.72"
            />
          </g>
        );
      case 'tech': // Латунная роза ветров / астролябия
        return (
          <g>
            <circle
              cx="20"
              cy="20"
              r="7.4"
              fill="none"
              stroke={emblemStroke}
              strokeWidth="2.1"
            />
            <circle
              cx="20"
              cy="20"
              r="7.4"
              fill="none"
              stroke={`url(#${emblemGradId})`}
              strokeWidth="1.15"
            />
            {/* Диагональные лучи */}
            <path
              d="M20 20 L14.6 14.6 L18.6 17.8 Z M20 20 L25.4 14.6 L22.2 18.6 Z M20 20 L25.4 25.4 L21.4 22.2 Z M20 20 L14.6 25.4 L17.8 21.4 Z"
              fill="#C79F4D"
              stroke={emblemStroke}
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            {/* Главная 4-лучевая звезда */}
            <path
              d="M20 10.6 L22.1 17.9 L29.4 20 L22.1 22.1 L20 29.4 L17.9 22.1 L10.6 20 L17.9 17.9 Z"
              fill={`url(#${emblemGradId})`}
              stroke={emblemStroke}
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <circle cx="20" cy="20" r="1.9" fill="#1E6FA8" stroke={emblemStroke} strokeWidth="0.95" />
          </g>
        );
    }
  })();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={`shrink-0 transition-transform duration-150 ${danger ? 'danger-pulse' : ''}`}
    >
      <defs>
        <linearGradient id={bezelGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          {danger ? (
            <>
              <stop offset="0%" stopColor="#F08A8A" />
              <stop offset="48%" stopColor="#C43B3C" />
              <stop offset="100%" stopColor="#721A1D" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#F4DC9A" />
              <stop offset="38%" stopColor="#C9A04F" />
              <stop offset="72%" stopColor="#8E631D" />
              <stop offset="100%" stopColor="#B88E40" />
            </>
          )}
        </linearGradient>

        <linearGradient id={bezelInnerGradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F3DA99" />
          <stop offset="50%" stopColor="#8D631E" />
          <stop offset="100%" stopColor="#E6C374" />
        </linearGradient>

        <radialGradient id={ivoryGradId} cx="42%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#FFFBF0" />
          <stop offset="68%" stopColor="#F4EAD4" />
          <stop offset="100%" stopColor="#DECBAE" />
        </radialGradient>

        <linearGradient id={enamelSheenId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#0E0A06" stopOpacity="0.28" />
        </linearGradient>

        <linearGradient id={emblemGradId} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFF1C2" />
          <stop offset="45%" stopColor="#E2BE6F" />
          <stop offset="100%" stopColor="#A6792C" />
        </linearGradient>

        <clipPath id={innerCircleClipId}>
          <circle cx="20" cy="20" r="14.5" />
        </clipPath>

        <clipPath id={fillLevelClipId}>
          <rect
            x="4"
            y={yOffset}
            width="32"
            height={bowlHeight + 6}
            className="meter-fill-smooth"
          />
        </clipPath>
      </defs>

      {/* Мягкая контактная тень под медальоном */}
      <circle cx="20" cy="20.8" r="18.6" fill="rgba(22, 14, 7, 0.28)" />

      {/* Внешнее латунное кольцо */}
      <circle cx="20" cy="20" r="18.6" fill={`url(#${bezelGradId})`} stroke="#4A3314" strokeWidth="0.9" />

      {/* Гравюрный паз и внутренний полированный ободок */}
      <circle cx="20" cy="20" r="16.2" fill="none" stroke={grooveColor} strokeWidth="1.2" />
      <circle cx="20" cy="20" r="15.1" fill="none" stroke={`url(#${bezelInnerGradId})`} strokeWidth="1.15" />

      {/* Внутренний диск из тёплой слоновой кости */}
      <circle cx="20" cy="20" r="14.5" fill={`url(#${ivoryGradId})`} />

      {/* Плавное заполнение горячей эмалью снизу вверх */}
      <g clipPath={`url(#${innerCircleClipId})`}>
        <g clipPath={`url(#${fillLevelClipId})`}>
          <rect x="4" y={bowlTop - 1} width="32" height={bowlHeight + 2} fill={activeEnamel} />
          <rect
            x="4"
            y={bowlTop - 1}
            width="32"
            height={bowlHeight + 2}
            fill={`url(#${enamelSheenId})`}
          />
        </g>

        {/* Тонкий блик мениска на поверхности эмали */}
        {pct > 2 && pct < 98 && (
          <line
            x1="5"
            y1={yOffset}
            x2="35"
            y2={yOffset}
            stroke="rgba(255, 250, 232, 0.78)"
            strokeWidth="1"
            className="meter-fill-smooth"
          />
        )}

        {/* Внутренняя тень по ободку чаши */}
        <circle
          cx="20"
          cy="20"
          r="14.5"
          fill="none"
          stroke="rgba(36, 25, 17, 0.24)"
          strokeWidth="2.2"
        />

        {/* Лёгкий эмалевый блик стекла сверху слева */}
        <path
          d="M9.6 14.5 A11.8 11.8 0 0 1 25.5 8.8"
          fill="none"
          stroke="rgba(255, 252, 240, 0.36)"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </g>

      {/* Золотые засечки равновесия 35% и 65% слева и справа */}
      <g strokeLinecap="round">
        <line x1="5.7" y1={tick65Y} x2="8.5" y2={tick65Y} stroke="#241911" strokeWidth="1.9" strokeOpacity="0.65" />
        <line x1="5.7" y1={tick65Y} x2="8.5" y2={tick65Y} stroke="#F2D489" strokeWidth="1" />
        <line x1="31.5" y1={tick65Y} x2="34.3" y2={tick65Y} stroke="#241911" strokeWidth="1.9" strokeOpacity="0.65" />
        <line x1="31.5" y1={tick65Y} x2="34.3" y2={tick65Y} stroke="#F2D489" strokeWidth="1" />

        <line x1="5.7" y1={tick35Y} x2="8.5" y2={tick35Y} stroke="#241911" strokeWidth="1.9" strokeOpacity="0.65" />
        <line x1="5.7" y1={tick35Y} x2="8.5" y2={tick35Y} stroke="#F2D489" strokeWidth="1" />
        <line x1="31.5" y1={tick35Y} x2="34.3" y2={tick35Y} stroke="#241911" strokeWidth="1.9" strokeOpacity="0.65" />
        <line x1="31.5" y1={tick35Y} x2="34.3" y2={tick35Y} stroke="#F2D489" strokeWidth="1" />
      </g>

      {/* Чёткая инкрустированная эмблема */}
      {emblem}
    </svg>
  );
}

export function MeterIcon({
  meter,
  color = 'currentColor',
  size = 18,
  className = ''
}: { meter: MeterKey } & IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} fill={color} fillRule="evenodd">
      {meter === 'public' && (
        <path d="M5 24 L3 9 L9.5 14 L16 6 L22.5 14 L29 9 L27 24 Z M6 26 H26 V28 H6 Z" />
      )}
      {meter === 'economy' && (
        <path d="M16 3 A13 13 0 1 0 16 29 A13 13 0 1 0 16 3 Z M17.5 10 V8 H14.5 V10 C12.4 10.4 11 11.8 11 13.8 C11 16.2 13 17.1 15.6 17.7 C17.7 18.2 18.3 18.9 18.3 19.9 C18.3 20.9 17.3 21.6 15.8 21.6 C14.1 21.6 13.2 20.8 12.8 19.6 L10.3 20.4 C10.9 22.4 12.5 23.6 14.5 24 V26 H17.5 V24 C19.8 23.6 21.3 22 21.3 19.7 C21.3 17.2 19.5 16 16.5 15.3 C14.5 14.8 13.9 14.2 13.9 13.3 C13.9 12.4 14.8 11.8 16 11.8 C17.4 11.8 18.3 12.5 18.6 13.5 L21 12.7 C20.5 11.2 19.2 10.2 17.5 10 Z" />
      )}
      {meter === 'security' && (
        <path d="M16 3 L27 7.5 V15 C27 21.5 22.2 26.6 16 29 C9.8 26.6 5 21.5 5 15 V7.5 Z" />
      )}
      {meter === 'tech' && (
        <path d="M16 3 L26 9 V23 L16 29 L6 23 V9 Z M16 10 A6 6 0 1 0 16 22 A6 6 0 1 0 16 10 Z" />
      )}
    </svg>
  );
}

export function SmallPixelIcon({
  name,
  color = 'currentColor',
  size = 16,
  className = ''
}: {
  name: string;
} & IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {name === 'bolt' && <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill={color} stroke="none" />}
      {name === 'lock' && (
        <>
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </>
      )}
      {name === 'star' && (
        <path
          d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z"
          fill={color}
          stroke="none"
        />
      )}
      {name === 'seal' && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="5.5" strokeOpacity="0.65" />
          <path
            d="M12 8.2l1.1 2.4 2.6.3-1.9 1.8.5 2.6L12 14l-2.3 1.3.5-2.6-1.9-1.8 2.6-.3L12 8.2z"
            fill={color}
            stroke="none"
          />
        </>
      )}
      {name === 'sound_on' && (
        <>
          <path d="M11 5L6 9H2v6h4l5 4V5z" fill={color} stroke="none" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </>
      )}
      {name === 'sound_off' && (
        <>
          <path d="M11 5L6 9H2v6h4l5 4V5z" fill={color} stroke="none" opacity="0.5" />
          <line x1="22" y1="9" x2="16" y2="15" stroke="#B02A34" />
          <line x1="16" y1="9" x2="22" y2="15" stroke="#B02A34" />
        </>
      )}
      {name === 'menu' && (
        <>
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </>
      )}
      {name === 'history' && (
        <>
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 7v5l3 2" />
        </>
      )}
      {name === 'target' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill={color} />
        </>
      )}
      {name === 'play' && <path d="M7 5l12 7-12 7V5z" fill={color} stroke="none" />}
      {name === 'check' && <path d="M5 12.5l4.2 4.2L19 7" />}
      {name === 'map' && (
        <>
          <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
          <line x1="9" y1="3" x2="9" y2="18" />
          <line x1="15" y1="6" x2="15" y2="21" />
        </>
      )}
      {name === 'briefcase' && (
        <>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <line x1="3" y1="13" x2="21" y2="13" />
        </>
      )}
      {name === 'music' && (
        <>
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </>
      )}
    </svg>
  );
}
