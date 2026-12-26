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
 * Чистый современный рендер иллюстрации в стиле Reigns (БЕЗ пикселизации и CRT).
 * Поддерживает мягкое дыхание, подсветку эмоций при наклоне и стильные глитч-аномалии дипфейков.
 */
export function PortraitView({
  src,
  alt,
  expression = 'neutral',
  silhouette = false,
  deepfakeArtifact,
  revealDeepfakeLabel = false,
  accentHex = '#E6B85C',
  className = '',
  sizeClass = 'w-full h-full',
  isAnimated = true
}: PortraitViewProps) {
  const exprFilter = silhouette
    ? 'brightness(0) contrast(1.2) opacity(0.85)'
    : expression === 'reject'
      ? 'contrast(1.06) saturate(1.08)'
      : expression === 'shock'
        ? 'brightness(1.04) contrast(1.06)'
        : expression === 'smug'
          ? 'contrast(1.05) saturate(1.05)'
          : 'none';

  return (
    <div
      className={`relative overflow-hidden bg-[#181520] ${sizeClass} ${className}`}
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

      {/* Силуэт закрытых героев */}
      {silhouette && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#1A1624]/40 to-[#0E0C12]/80">
          <span className="font-serif-title text-4xl text-[#E6B85C]/80">?</span>
        </div>
      )}

      {/* Мягкая цветовая виньетка эмоции при наклоне карты */}
      {!silhouette && expression !== 'neutral' && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            boxShadow:
              expression === 'approve' || expression === 'smug'
                ? `inset 0 0 42px ${accentHex}55`
                : expression === 'reject'
                  ? 'inset 0 0 46px rgba(229, 83, 106, 0.5)'
                  : 'inset 0 0 46px rgba(75, 191, 224, 0.45)'
          }}
        />
      )}

      {/* Мягкая журнальная виньетка в стиле Reigns */}
      {!silhouette && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(16, 13, 21, 0.65) 0%, rgba(16, 13, 21, 0) 32%)'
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
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#141218]/85 border border-[#E5536A]/75 text-[9.5px] font-ui font-semibold tracking-wider text-[#FF889A] deepfake-blink">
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
