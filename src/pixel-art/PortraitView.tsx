import type { DeepfakeArtifact, Expression } from '../engine/types';

interface PortraitViewProps {
  src: string;
  alt: string;
  expression?: Expression;
  silhouette?: boolean;
  crtEnabled?: boolean;
  deepfakeArtifact?: DeepfakeArtifact;
  revealDeepfakeLabel?: boolean;
  accentHex?: string;
  className?: string;
  sizeClass?: string;
  isAnimated?: boolean;
}

/**
 * Чистый современный рендер портретов в стиле Reigns под рамку из архивного пергамента.
 * Поддерживает мягкое дыхание, тёплую виньетку, силуэт закрытых героев и 3 типа аномалий дипфейков.
 */
export function PortraitView({
  src,
  alt,
  expression = 'neutral',
  silhouette = false,
  deepfakeArtifact,
  revealDeepfakeLabel = false,
  accentHex = '#B58B42',
  className = '',
  sizeClass = 'w-full h-full',
  isAnimated = true
}: PortraitViewProps) {
  const exprFilter = silhouette
    ? 'brightness(0) sepia(1) hue-rotate(350deg) saturate(0.45) contrast(1.15) opacity(0.86)'
    : expression === 'reject'
      ? 'contrast(1.06) saturate(1.08)'
      : expression === 'shock'
        ? 'brightness(1.04) contrast(1.06)'
        : expression === 'smug'
          ? 'contrast(1.05) saturate(1.05)'
          : 'none';

  return (
    <div
      className={`relative overflow-hidden ${silhouette ? 'bg-[#E5D5B5]' : 'bg-[#2C221A]'} ${sizeClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        className={`w-full h-full object-cover object-top select-none transition-transform duration-300 ${
          isAnimated && !silhouette ? 'portrait-breathe' : ''
        }`}
        style={{
          filter: exprFilter
        }}
      />

      {/* Силуэт закрытых героев в тёплой архивной рамке */}
      {silhouette && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{
            background:
              'linear-gradient(to bottom, rgba(239, 226, 198, 0.25) 0%, rgba(36, 25, 17, 0.62) 100%)'
          }}
        >
          <span className="font-serif-title text-3xl sm:text-4xl font-bold text-[#F5DA8D] drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]">
            ?
          </span>
        </div>
      )}

      {/* Мягкая цветовая виньетка эмоции при наклоне карты */}
      {!silhouette && expression !== 'neutral' && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            boxShadow:
              expression === 'approve' || expression === 'smug'
                ? `inset 0 0 38px ${accentHex}60`
                : expression === 'reject'
                  ? 'inset 0 0 42px rgba(158, 42, 43, 0.55)'
                  : 'inset 0 0 42px rgba(29, 95, 143, 0.48)'
          }}
        />
      )}

      {/* Мягкая тёплая виньетка снизу — гармонирует со светлой пергаментной рамкой */}
      {!silhouette && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(36, 25, 17, 0.36) 0%, rgba(36, 25, 17, 0.08) 18%, rgba(36, 25, 17, 0) 34%)'
          }}
        />
      )}

      {/* Дифференцированные визуальные аномалии дипфейков (Глава III+ и Self-Deepfake) */}
      {!silhouette && deepfakeArtifact && (
        <div className="pointer-events-none absolute inset-0">
          {deepfakeArtifact === 'eye_mismatch' && (
            <>
              <div
                className="absolute top-[24%] left-0 right-0 h-[16%] deepfake-eye-band"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(75,191,224,0.22) 0%, rgba(75,191,224,0.06) 44%, rgba(229,83,106,0.06) 56%, rgba(229,83,106,0.24) 100%)',
                  borderTop: '1px solid rgba(75,191,224,0.48)',
                  borderBottom: '1px solid rgba(229,83,106,0.48)',
                  boxShadow:
                    'inset 5px 0 12px rgba(75,191,224,0.34), inset -5px 0 12px rgba(229,83,106,0.34)'
                }}
              />
              <div className="absolute top-[31%] left-0 right-0 h-[2px] bg-[#4BBFE0]/65 deepfake-jitter" />
            </>
          )}
          {deepfakeArtifact === 'extra_finger' && (
            <>
              <div
                className="absolute top-[66%] left-0 right-0 h-[18%] deepfake-scan-tear"
                style={{
                  background:
                    'repeating-linear-gradient(to bottom, rgba(229,83,106,0.16) 0px, rgba(229,83,106,0.16) 2px, transparent 2px, transparent 6px)',
                  borderTop: '1.5px solid rgba(229,83,106,0.5)',
                  borderBottom: '1px solid rgba(75,191,224,0.4)'
                }}
              />
              <div
                className="absolute top-[74%] left-0 right-0 h-[3px] bg-[#E5536A]/65 deepfake-jitter"
                style={{ animationDelay: '0.35s' }}
              />
            </>
          )}
          {deepfakeArtifact === 'accessory_glitch' && (
            <div
              className="absolute top-[44%] right-[16%] w-8 h-5 rounded-[3px] deepfake-block-glitch"
              style={{
                background:
                  'linear-gradient(135deg, rgba(75,191,224,0.45) 0%, rgba(230,184,92,0.5) 55%, rgba(229,83,106,0.35) 100%)',
                border: '1px solid rgba(75,191,224,0.85)',
                boxShadow:
                  '2px 0 0 rgba(230,184,92,0.65), -2px 0 0 rgba(75,191,224,0.65), 0 0 10px rgba(75,191,224,0.35)'
              }}
            />
          )}
          {revealDeepfakeLabel && (
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#9E2A2B]/92 border border-[#F5DA8D]/75 text-[9.5px] font-ui font-bold tracking-wider text-[#FBF4E5] shadow-[0_2px_8px_rgba(36,25,17,0.4)] deepfake-blink">
              {deepfakeArtifact === 'extra_finger'
                ? 'АНОМАЛИЯ РУКИ'
                : deepfakeArtifact === 'eye_mismatch'
                  ? 'СБОЙ ЗРАЧКОВ'
                  : 'СБОЙ КАДРА'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
