import type { MeterKey } from '../engine/types';

interface IconProps {
  className?: string;
  color?: string;
  size?: number;
}

/**
 * Аутентичные векторные иконки-силуэты в стиле Reigns:
 * уровень ресурса заполняет сам силуэт снизу вверх!
 */
export function ReignsMeterIcon({
  meter,
  color,
  fillPercent,
  size = 34,
  danger = false
}: {
  meter: MeterKey;
  color: string;
  fillPercent: number;
  size?: number;
  danger?: boolean;
}) {
  const pct = Math.max(0, Math.min(100, fillPercent));
  const clipId = `reigns-clip-${meter}`;
  const strokeColor = danger ? '#FF4757' : 'rgba(246, 242, 234, 0.25)';

  const path = (() => {
    switch (meter) {
      case 'public': // Корона / народный рейтинг
        return (
          <path d="M5 24 L3 9 L9.5 14 L16 6 L22.5 14 L29 9 L27 24 Z M6 26 H26 V28 H6 Z" />
        );
      case 'economy': // Монета / казна
        return (
          <path d="M16 3 A13 13 0 1 0 16 29 A13 13 0 1 0 16 3 Z M17.5 10 V8 H14.5 V10 C12.4 10.4 11 11.8 11 13.8 C11 16.2 13 17.1 15.6 17.7 C17.7 18.2 18.3 18.9 18.3 19.9 C18.3 20.9 17.3 21.6 15.8 21.6 C14.1 21.6 13.2 20.8 12.8 19.6 L10.3 20.4 C10.9 22.4 12.5 23.6 14.5 24 V26 H17.5 V24 C19.8 23.6 21.3 22 21.3 19.7 C21.3 17.2 19.5 16 16.5 15.3 C14.5 14.8 13.9 14.2 13.9 13.3 C13.9 12.4 14.8 11.8 16 11.8 C17.4 11.8 18.3 12.5 18.6 13.5 L21 12.7 C20.5 11.2 19.2 10.2 17.5 10 Z" />
        );
      case 'security': // Щит / силовики
        return (
          <path d="M16 3 L27 7.5 V15 C27 21.5 22.2 26.6 16 29 C9.8 26.6 5 21.5 5 15 V7.5 Z" />
        );
      case 'tech': // Сигнал / алгоритм
        return (
          <path d="M16 3 L26 9 V23 L16 29 L6 23 V9 Z M16 10 A6 6 0 1 0 16 22 A6 6 0 1 0 16 10 Z" />
        );
    }
  })();

  const yOffset = 29 - (26 * pct) / 100;

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className="transition-transform duration-150">
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y={yOffset} width="32" height="32" className="meter-fill-smooth" />
        </clipPath>
      </defs>
      {/* Пустой силуэт */}
      <g
        fill="rgba(246,242,234,0.09)"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinejoin="round"
        fillRule="evenodd"
      >
        {path}
      </g>
      {/* Заполнение снизу вверх */}
      <g
        clipPath={`url(#${clipId})`}
        fill={danger ? '#FF4757' : color}
        fillRule="evenodd"
      >
        {path}
      </g>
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
          <line x1="22" y1="9" x2="16" y2="15" stroke="#E5536A" />
          <line x1="16" y1="9" x2="22" y2="15" stroke="#E5536A" />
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
