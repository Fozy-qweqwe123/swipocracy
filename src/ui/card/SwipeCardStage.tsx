import { useCallback, useEffect, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { CONTENT_DB } from '../../content/decks';
import { getDisplayCharacterId } from '../../engine/deckSelector';
import type {
  Card,
  DeckBackStyle,
  GameState,
  SwipeDirection,
  SwipePreview
} from '../../engine/types';
import { haptics } from '../../platform/haptics';
import { PortraitView } from '../../pixel-art/PortraitView';
import { computeSwipePreview, getCardStageBadge } from './helpers';
import { useSwipePhysics } from './useSwipePhysics';

interface SwipeCardStageProps {
  gameState: GameState;
  card: Card;
  deckBackStyle?: DeckBackStyle;
  onPreviewChange: (preview: SwipePreview | null) => void;
  onSwipeCommit: (dir: SwipeDirection) => void;
}

/** Тонкие латунные/сепия уголки-вензеля на пергаментных плашках и кнопках */
function FiligreeCorners({
  color = '#9E7632',
  opacity = 0.62
}: {
  color?: string;
  opacity?: number;
}) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 14 L2.5 2.5 L14 2.5 M5.5 2.5 Q5.5 5.5 2.5 5.5"
        fill="none"
        stroke={color}
        strokeWidth="0.9"
        opacity={opacity}
      />
      <path
        d="M86 2.5 L97.5 2.5 L97.5 14 M94.5 2.5 Q94.5 5.5 97.5 5.5"
        fill="none"
        stroke={color}
        strokeWidth="0.9"
        opacity={opacity}
      />
      <path
        d="M2.5 86 L2.5 97.5 L14 97.5 M5.5 97.5 Q5.5 94.5 2.5 94.5"
        fill="none"
        stroke={color}
        strokeWidth="0.9"
        opacity={opacity}
      />
      <path
        d="M86 97.5 L97.5 97.5 L97.5 86 M94.5 97.5 Q94.5 94.5 97.5 94.5"
        fill="none"
        stroke={color}
        strokeWidth="0.9"
        opacity={opacity}
      />
    </svg>
  );
}

/** Скульптурная сургучная печать в правом верхнем углу указа */
function WaxSealStamp({
  variant = 'crimson',
  stampKey
}: {
  variant?: 'crimson' | 'burgundy' | 'emerald' | 'brass';
  stampKey: string;
}) {
  const customBg =
    variant === 'emerald'
      ? {
          background:
            'radial-gradient(circle at 32% 28%, #2E9B6B 0%, #186E48 48%, #0E452C 100%)',
          borderColor: 'rgba(13, 56, 36, 0.8)'
        }
      : variant === 'brass'
        ? {
            background:
              'radial-gradient(circle at 32% 28%, #F0D284 0%, #C69B4B 48%, #7E5619 100%)',
            borderColor: 'rgba(78, 52, 16, 0.8)'
          }
        : variant === 'burgundy'
          ? {
              background:
                'radial-gradient(circle at 32% 28%, #B23E40 0%, #7F2224 52%, #4D1112 100%)',
              borderColor: 'rgba(56, 12, 13, 0.8)'
            }
          : undefined;

  return (
    <div
      key={stampKey}
      aria-hidden="true"
      className="wax-seal wax-stamp-slam pointer-events-none absolute -top-2 -right-1.5 z-20 w-[28px] h-[28px] sm:w-[32px] sm:h-[32px] rounded-full flex items-center justify-center"
      style={customBg}
    >
      <svg viewBox="0 0 24 24" className="w-[15px] h-[15px] sm:w-[17px] sm:h-[17px]">
        <path
          d="M5.5 16.5 L4.2 8.5 L8.6 11.4 L12 6.5 L15.4 11.4 L19.8 8.5 L18.5 16.5 Z M6 18 H18 V19.5 H6 Z"
          fill={variant === 'brass' ? '#241911' : '#FCE9DD'}
          fillOpacity="0.88"
        />
      </svg>
    </div>
  );
}

/** Тиснёная рубашка 2-го и 3-го физических слоёв стопки карт */
function DeckCardBack({
  ref,
  styleVariant = 'classic',
  layer = 'second'
}: {
  ref?: React.Ref<HTMLDivElement>;
  styleVariant?: DeckBackStyle;
  layer?: 'second' | 'third';
}) {
  const isGold = styleVariant === 'gold';
  const restStyle =
    layer === 'third'
      ? {
          transform: 'translate3d(-5px, 11px, 0) rotate(-2.4deg) scale(0.93)',
          opacity: isGold ? 0.92 : 0.88
        }
      : {
          transform: 'translate3d(4px, 6px, 0) rotate(1.8deg) scale(0.965)',
          opacity: isGold ? 0.98 : 0.96
        };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute h-full max-h-[348px] max-w-[min(80vw,314px)] aspect-[4/4.35] w-auto rounded-[16px] overflow-hidden flex items-center justify-center p-[7px] sm:p-2"
      style={{
        background: isGold
          ? 'linear-gradient(155deg, #6E511D 0%, #3E2B10 55%, #2B1D0B 100%)'
          : 'linear-gradient(180deg, #F8F0DF 0%, #E7D8BA 100%)',
        border: isGold ? '1.5px solid #E6C67A' : '1.5px solid #C5A263',
        boxShadow:
          layer === 'third'
            ? '0 10px 24px rgba(0, 0, 0, 0.42)'
            : '0 14px 28px rgba(0, 0, 0, 0.46)',
        willChange: 'transform, opacity',
        ...restStyle
      }}
    >
      <div
        className="w-full h-full rounded-[9px] flex items-center justify-center relative overflow-hidden"
        style={{
          border: isGold ? '1px solid rgba(246, 215, 139, 0.65)' : '1px solid rgba(181, 139, 66, 0.55)',
          background: isGold
            ? 'radial-gradient(circle at 30% 24%, rgba(255,241,194,0.2) 0%, rgba(230,184,92,0.06) 42%, rgba(24,16,6,0.35) 100%)'
            : 'linear-gradient(180deg, #EFE2C6 0%, #E3D1AE 100%)'
        }}
      >
        <svg
          className={`w-[84%] h-[84%] ${isGold ? 'opacity-85' : 'opacity-45'}`}
          viewBox="0 0 120 140"
          fill="none"
        >
          <rect
            x="4"
            y="4"
            width="112"
            height="132"
            rx="8"
            stroke={isGold ? '#F6D78B' : '#8E631D'}
            strokeWidth="1.1"
          />
          <rect
            x="10"
            y="10"
            width="100"
            height="120"
            rx="5"
            stroke={isGold ? '#E6B85C' : '#B58B42'}
            strokeWidth="0.7"
            strokeDasharray="3 3"
          />
          <path
            d="M60 22 L90 70 L60 118 L30 70 Z"
            stroke={isGold ? '#F6D78B' : '#8E631D'}
            strokeWidth="1"
          />
          <circle
            cx="60"
            cy="70"
            r="16"
            stroke={isGold ? '#FFF1C2' : '#8E631D'}
            strokeWidth="0.9"
          />
          <path
            d="M60 40 L63.5 63 L84 70 L63.5 77 L60 100 L56.5 77 L36 70 L56.5 63 Z"
            fill={isGold ? '#F6D78B' : '#8E631D'}
            fillOpacity={isGold ? '0.5' : '0.35'}
          />
        </svg>
      </div>
    </div>
  );
}

/** Тонкая латунная заклёпка по углам таблички с именем */
function NameplateRivet({ side }: { side: 'left' | 'right' }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 w-[4.5px] h-[4.5px] rounded-full ${
        side === 'left' ? 'left-[5px]' : 'right-[5px]'
      }`}
      style={{
        background: 'radial-gradient(circle at 35% 32%, #FFF3CC 0%, #8E631D 60%, #3E2A14 100%)',
        boxShadow: '0 0.5px 1px rgba(0,0,0,0.55)'
      }}
    />
  );
}

export function SwipeCardStage({
  gameState,
  card,
  deckBackStyle = 'classic',
  onPreviewChange,
  onSwipeCommit
}: SwipeCardStageProps) {
  const [previewDir, setPreviewDir] = useState<SwipeDirection | null>(null);
  const [showBio, setShowBio] = useState(false);
  const [failedDeepfakeUrl, setFailedDeepfakeUrl] = useState<string | null>(null);
  const [loadedDeepfakeUrl, setLoadedDeepfakeUrl] = useState<string | null>(null);

  const displayCharId = getDisplayCharacterId(card, gameState);
  const speaker = CONTENT_DB.characters[displayCharId] ?? CONTENT_DB.characters.char_alisa;
  const isSelfDeepfake = Boolean(card.kind === 'deepfake' && card.allowSelfDeepfake);
  const loyalty = gameState.loyalty[displayCharId] ?? 0;

  const candidateDeepfakeUrl =
    card.kind === 'deepfake' ? (speaker.deepfakePortraitUrl ?? null) : null;

  useEffect(() => {
    if (!candidateDeepfakeUrl || failedDeepfakeUrl === candidateDeepfakeUrl) return;
    if (loadedDeepfakeUrl === candidateDeepfakeUrl) return;

    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) {
        setLoadedDeepfakeUrl(candidateDeepfakeUrl);
      }
    };
    img.onerror = () => {
      if (!cancelled) {
        setFailedDeepfakeUrl(candidateDeepfakeUrl);
      }
    };
    img.src = candidateDeepfakeUrl;

    return () => {
      cancelled = true;
    };
  }, [candidateDeepfakeUrl, failedDeepfakeUrl, loadedDeepfakeUrl]);

  const activePortraitSrc =
    candidateDeepfakeUrl &&
    failedDeepfakeUrl !== candidateDeepfakeUrl &&
    loadedDeepfakeUrl === candidateDeepfakeUrl
      ? candidateDeepfakeUrl
      : speaker.portraitUrl;

  const hasTelemetryBuff = gameState.activeModifiers.some(
    (m) => m.modifierId === 'mod_buff_cipher' || m.modifierId === 'mod_buff_censor'
  );
  const hasCipherHint =
    card.kind === 'deepfake' &&
    card.deepfakeHintText &&
    gameState.activeModifiers.some((m) => m.modifierId === 'mod_buff_cipher');

  const preview = computeSwipePreview(gameState, previewDir, CONTENT_DB);
  const choice = previewDir ? (previewDir === 'left' ? card.left : card.right) : null;
  const emotion = choice?.emotion ?? 'neutral';
  const stageBadge = getCardStageBadge(card, gameState);

  const isWarCard = Boolean(
    gameState.warTheater &&
      (card.tags.includes('war') || card.tags.includes('military'))
  );
  const rawSecurityDelta =
    isWarCard && choice
      ? choice.effects.reduce((sum, effect) => {
          if (effect.type === 'meter' && typeof effect.deltas.security === 'number') {
            return sum + effect.deltas.security;
          }
          return sum;
        }, 0)
      : 0;

  const handleDirChange = useCallback(
    (dir: SwipeDirection | null) => {
      setPreviewDir(dir);
      onPreviewChange(dir ? computeSwipePreview(gameState, dir, CONTENT_DB) : null);
    },
    [gameState, onPreviewChange]
  );

  const handleThresholdCross = useCallback(() => {
    soundEngine.thresholdTick();
    haptics.medium();
  }, []);

  const handlePick = useCallback(() => {
    soundEngine.cardPick();
  }, []);

  const handleCommit = useCallback(
    (dir: SwipeDirection) => {
      setPreviewDir(null);
      setShowBio(false);
      onPreviewChange(null);
      onSwipeCommit(dir);
    },
    [onPreviewChange, onSwipeCommit]
  );

  useEffect(() => {
    setPreviewDir(null);
    setShowBio(false);
    onPreviewChange(null);
  }, [card.id, gameState.lastShiftId, onPreviewChange]);

  const {
    cardRef,
    backCardRef,
    thirdCardRef,
    overlayRef,
    sheenRef,
    handlers,
    triggerCommit
  } = useSwipePhysics({
    cardKey: `${card.id}_${gameState.lastShiftId}`,
    onDirectionChange: handleDirChange,
    onThresholdCross: handleThresholdCross,
    onPick: handlePick,
    onCommit: handleCommit
  });

  const isUrgentSeal = Boolean(
    card.kind === 'crisis' ||
      card.kind === 'death' ||
      card.urgent ||
      stageBadge?.isConsequence
  );
  const showWaxSeal = Boolean(
    isUrgentSeal ||
      card.kind === 'story' ||
      card.kind === 'character_climax' ||
      card.kind === 'election' ||
      card.kind === 'deepfake' ||
      card.kind === 'delayed_payoff' ||
      card.isOpening
  );
  const sealVariant: 'crimson' | 'burgundy' | 'emerald' | 'brass' =
    card.kind === 'crisis' || card.kind === 'death' || card.urgent
      ? 'crimson'
      : card.kind === 'election'
        ? 'emerald'
        : stageBadge?.isConsequence || card.kind === 'delayed_payoff'
          ? 'brass'
          : 'burgundy';

  return (
    <main className="relative z-10 flex-1 flex flex-col px-3.5 pt-2.5 pb-2 min-h-0 overflow-hidden">
      {/* Архивный пергаментный указ / карточка события над колодой */}
      <div
        className="relative shrink-0 mb-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-[8px] min-h-[54px] sm:min-h-[68px] max-h-[118px] flex flex-col justify-center"
        style={{
          background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
          border: '1.5px solid #B58B42',
          boxShadow:
            '0 6px 16px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 252, 240, 0.9), inset 0 -1px 2px rgba(142, 99, 29, 0.18)'
        }}
      >
        {/* Двойная тонкая гравированная рамка и уголки */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3.5px] rounded-[5px] border border-[#B58B42]/45"
        />
        <FiligreeCorners color="#9E7632" opacity={0.55} />

        {/* Сургучная печать на кризисах, последствиях и ключевых указах */}
        {showWaxSeal && (
          <WaxSealStamp
            variant={sealVariant}
            stampKey={`${card.id}_${gameState.lastShiftId}`}
          />
        )}

        <div className="relative z-10 flex flex-col justify-center">
          {stageBadge && (
            <div className="flex justify-center mb-1 pr-3">
              <span
                className="px-2 py-[1px] rounded-full font-ui text-[8.5px] font-bold tracking-wider uppercase border"
                style={{
                  backgroundColor: stageBadge.isConsequence
                    ? '#F5E4BE'
                    : card.kind === 'crisis' || card.kind === 'death'
                      ? '#F8DFDF'
                      : '#EAE0C9',
                  borderColor: stageBadge.isConsequence
                    ? '#8E631D'
                    : card.kind === 'crisis' || card.kind === 'death'
                      ? '#9E2A2B'
                      : '#8E631D',
                  color: stageBadge.isConsequence
                    ? '#7A4F10'
                    : card.kind === 'crisis' || card.kind === 'death'
                      ? '#8B1E1F'
                      : '#5E4B39'
                }}
              >
                {stageBadge.label}
              </span>
            </div>
          )}

          <p className="font-body text-[13px] sm:text-[14px] leading-[1.3] text-center text-[#241911] font-medium px-1">
            {card.prompt}
          </p>

          {hasCipherHint && (
            <p className="mt-1 font-ui text-[9.5px] font-semibold text-center text-[#135A7A]">
              {card.deepfakeHintText}
            </p>
          )}
        </div>
      </div>

      {/* Сцена 3-слойной стопки карт на изумрудном сукне */}
      <div className="flex-1 flex items-center justify-center relative min-h-0 py-1 touch-none">
        {/* Центрированный плавающий чернильный штамп-предпросмотр при наклоне */}
        {previewDir !== null && choice && (
          <div className="pointer-events-none absolute top-0.5 left-1 right-1 z-30 flex justify-center">
            <div
              className="max-w-full px-3 py-1.5 rounded-[10px] border-[1.5px] shadow-[0_10px_24px_rgba(0,0,0,0.52)] transition-colors"
              style={{
                background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
                borderColor: preview.isLethal
                  ? '#9E2A2B'
                  : preview.safeHint
                    ? '#186E48'
                    : previewDir === 'right'
                      ? '#186E48'
                      : '#9E2A2B'
              }}
            >
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                <span
                  className={`font-ui text-[11px] font-extrabold shrink-0 ${
                    previewDir === 'right' ? 'text-[#186E48]' : 'text-[#9E2A2B]'
                  }`}
                >
                  {previewDir === 'right' ? '→' : '←'}
                </span>
                <span className="font-serif-title text-[14px] sm:text-[15.5px] font-bold text-center text-[#241911] leading-tight">
                  {choice.label}
                </span>
                {preview.showEchoHint && (
                  <span
                    className="text-[12px] font-bold text-[#8E631D] shrink-0"
                    title="Аукнется в будущем"
                  >
                    ↺
                  </span>
                )}
                {preview.loyaltyDelta !== 0 && (
                  <span
                    className={`text-[11px] font-bold shrink-0 ${
                      preview.loyaltyDelta > 0 ? 'text-[#186E48]' : 'text-[#9E2A2B]'
                    }`}
                  >
                    {preview.loyaltyDelta > 0 ? '▲' : '▼'}
                  </span>
                )}
              </div>
              {(preview.isLethal ||
                (!preview.isLethal && preview.safeHint) ||
                rawSecurityDelta !== 0) && (
                <div className="flex items-center justify-center gap-2 mt-0.5 flex-wrap">
                  {preview.isLethal && (
                    <span className="font-ui text-[9px] font-extrabold text-[#9E2A2B] tracking-wider uppercase">
                      Риск свержения
                    </span>
                  )}
                  {!preview.isLethal && preview.safeHint && (
                    <span className="font-ui text-[9px] font-extrabold text-[#186E48] tracking-wider uppercase">
                      Безопасный вариант
                    </span>
                  )}
                  {rawSecurityDelta > 0 && (
                    <span className="font-ui text-[9px] font-bold text-[#186E48] tracking-wide">
                      ⚔ Фронт ↑
                    </span>
                  )}
                  {rawSecurityDelta < 0 && (
                    <span className="font-ui text-[9px] font-bold text-[#9E2A2B] tracking-wide">
                      ⚔ Фронт ↓
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3-й и 2-й физические слои колоды */}
        <DeckCardBack ref={thirdCardRef} styleVariant={deckBackStyle} layer="third" />
        <DeckCardBack ref={backCardRef} styleVariant={deckBackStyle} layer="second" />

        {/* Активная свайп-карта в толстой хлопковой рамке цвета слоновой кости */}
        <div
          ref={cardRef}
          {...handlers}
          key={`${card.id}_${gameState.lastShiftId}`}
          className="card-enter relative h-full max-h-[348px] max-w-[min(80vw,314px)] aspect-[4/4.35] w-auto rounded-[16px] p-[7px] sm:p-2 cursor-grab active:cursor-grabbing select-none touch-none"
          style={{
            transformOrigin: '50% 138%',
            background: 'linear-gradient(180deg, #FBF5E8 0%, #EFE2C6 100%)',
            border:
              previewDir && preview.isLethal
                ? '1.5px solid #9E2A2B'
                : previewDir && preview.safeHint
                  ? '1.5px solid #186E48'
                  : stageBadge?.isConsequence
                    ? '1.5px solid #C69B4B'
                    : card.kind === 'death'
                      ? '1.5px solid #9E2A2B'
                      : '1.5px solid #C5A263',
            boxShadow:
              '0 18px 38px rgba(0, 0, 0, 0.52), 0 4px 10px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.92)',
            willChange: 'transform'
          }}
        >
          {/* Внутреннее окно портрета с тонкой латунной рамкой */}
          <div className="relative w-full h-full rounded-[9px] overflow-hidden border border-[#B58B42]/80 bg-[#261D15]">
            <PortraitView
              src={activePortraitSrc}
              alt={speaker.name}
              expression={emotion}
              deepfakeArtifact={card.kind === 'deepfake' ? card.deepfakeArtifact : undefined}
              revealDeepfakeLabel={hasTelemetryBuff}
              accentHex={speaker.accentHex}
            />

            {/* Лёгкий блик фольги при наклоне (чистый DOM ref, 0 re-render) */}
            <div
              ref={sheenRef}
              className="pointer-events-none absolute -inset-y-10 left-0 right-0 z-10"
              style={{
                opacity: 0,
                background:
                  'linear-gradient(90deg, transparent 25%, rgba(255,244,210,0.34) 50%, transparent 75%)'
              }}
            />

            {/* Деликатное направленное свечение при наклоне */}
            <div
              ref={overlayRef}
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                opacity: 0,
                background:
                  previewDir === 'right'
                    ? 'linear-gradient(to left, rgba(24, 110, 72, 0.32) 0%, rgba(24, 110, 72, 0) 60%)'
                    : previewDir === 'left'
                      ? 'linear-gradient(to right, rgba(158, 42, 43, 0.34) 0%, rgba(158, 42, 43, 0) 60%)'
                      : 'none',
                boxShadow: preview.isLethal
                  ? 'inset 0 0 34px rgba(158, 42, 43, 0.58)'
                  : previewDir === 'right'
                    ? 'inset 0 0 28px rgba(24, 110, 72, 0.34)'
                    : previewDir === 'left'
                      ? 'inset 0 0 28px rgba(158, 42, 43, 0.36)'
                      : 'none'
              }}
            />

            {/* Сургучная печать лояльности в правом верхнем углу портрета (не мешает имени!) */}
            {card.kind !== 'death' && (
              <button
                type="button"
                data-stop-swipe="true"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowBio((v) => !v);
                }}
                aria-label="Досье и отношения"
                className="pointer-events-auto absolute top-2 right-2 z-20 h-[26px] px-2 rounded-full font-ui text-[10px] font-bold text-[#FBF4E5] border flex items-center gap-1 leading-none cursor-pointer hover:brightness-110 active:scale-95 transition-transform"
                style={{
                  background:
                    loyalty > 0
                      ? 'radial-gradient(circle at 35% 30%, #248F5F 0%, #14583A 100%)'
                      : loyalty < 0
                        ? 'radial-gradient(circle at 35% 30%, #B93536 0%, #7C1B1C 100%)'
                        : 'radial-gradient(circle at 35% 30%, #8C6422 0%, #5B3D12 100%)',
                  borderColor: 'rgba(248, 240, 223, 0.65)',
                  boxShadow:
                    '0 2px 6px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 250, 235, 0.3)'
                }}
              >
                <svg
                  className="w-2.5 h-2.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span className="tabular-nums">{loyalty > 0 ? `+${loyalty}` : loyalty}</span>
              </button>
            )}

            {/* Досье советника на архивном пергаменте */}
            {showBio && (
              <button
                type="button"
                data-stop-swipe="true"
                onClick={() => setShowBio(false)}
                className="absolute inset-0 z-30 p-3.5 sm:p-4 flex flex-col justify-between text-left cursor-pointer"
                style={{
                  background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)'
                }}
              >
                <div>
                  <div className="font-ui text-[8.5px] sm:text-[9.5px] font-bold tracking-[0.16em] uppercase text-[#8E631D]">
                    Досье советника
                  </div>
                  <div className="font-serif-title text-[16px] sm:text-[19px] font-bold text-[#241911] leading-tight mt-0.5">
                    {speaker.name}
                  </div>
                  <div className="font-ui text-[9.5px] sm:text-[10.5px] font-medium text-[#5E4B39] mb-2 leading-snug">
                    {speaker.role}
                  </div>
                  <p className="font-body text-[11px] sm:text-[12px] text-[#241911] leading-[1.35]">
                    {speaker.bio}
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between font-ui text-[9.5px] sm:text-[10px] mb-1">
                    <span className="text-[#5E4B39] font-medium">Отношения</span>
                    <span
                      className={
                        loyalty > 0
                          ? 'text-[#186E48] font-bold'
                          : loyalty < 0
                            ? 'text-[#9E2A2B] font-bold'
                            : 'text-[#241911] font-bold'
                      }
                    >
                      {loyalty > 0 ? `+${loyalty}` : loyalty} / ±3
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {[-3, -2, -1, 0, 1, 2, 3].map((step) => (
                      <div
                        key={step}
                        className="h-1.5 rounded-full"
                        style={{
                          backgroundColor:
                            step === loyalty
                              ? step > 0
                                ? '#186E48'
                                : step < 0
                                  ? '#9E2A2B'
                                  : '#8E631D'
                              : 'rgba(94, 75, 57, 0.2)'
                        }}
                      />
                    ))}
                  </div>
                  {speaker.allySaveConfig && (
                    <div className="font-ui text-[8.5px] sm:text-[9.5px] font-semibold text-[#186E48] mt-1.5">
                      ★ При +3 спасёт от краха!
                    </div>
                  )}
                  <div className="font-ui text-[8.5px] sm:text-[9.5px] text-[#5E4B39] text-center mt-1.5">
                    Нажми, чтобы закрыть
                  </div>
                </div>
              </button>
            )}

            {/* Антикварная латунная именная табличка во всю ширину внизу портрета */}
            <div className="pointer-events-none absolute bottom-[5px] left-[5px] right-[5px] z-20">
              <div
                className="relative px-3.5 py-1 rounded-[5px] text-center"
                style={{
                  background:
                    'linear-gradient(180deg, #E8C778 0%, #C59B49 52%, #A67B32 100%)',
                  border: '1px solid #6E4E1B',
                  boxShadow:
                    '0 2px 6px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 248, 220, 0.65)'
                }}
              >
                <NameplateRivet side="left" />
                <NameplateRivet side="right" />
                <div className="font-serif-title text-[clamp(11.5px,3.5vw,15px)] font-bold text-[#241911] leading-[1.12] tracking-tight">
                  {isSelfDeepfake ? `${speaker.name}?` : speaker.name}
                </div>
                <div className="font-ui text-[8px] sm:text-[9px] font-semibold text-[#3E2A14] leading-[1.12] mt-[1px]">
                  {speaker.role}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Две тиснёные пергаментно-латунные кнопки выбора (полный перенос без обрезки) */}
      <div className="grid grid-cols-2 gap-2 mt-1.5 shrink-0">
        <button
          type="button"
          onClick={() => triggerCommit('left')}
          className={`relative overflow-hidden rounded-[9px] py-2 px-2.5 min-h-[46px] font-ui text-[10.5px] font-bold text-[#241911] leading-[1.2] text-left cursor-pointer flex items-center gap-1.5 transition-all duration-150 active:scale-[0.97] ${
            previewDir === 'left' ? '-translate-y-0.5' : ''
          }`}
          style={{
            background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
            border:
              previewDir === 'left' ? '1.5px solid #9E2A2B' : '1.5px solid #B58B42',
            boxShadow:
              previewDir === 'left'
                ? '0 8px 18px rgba(158, 42, 43, 0.42), inset 0 1px 0 rgba(255,255,255,0.9)'
                : '0 4px 12px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255,252,240,0.85)'
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[2.5px] rounded-[6.5px] border border-[#B58B42]/40"
          />
          <FiligreeCorners
            color={previewDir === 'left' ? '#9E2A2B' : '#9E7632'}
            opacity={previewDir === 'left' ? 0.78 : 0.48}
          />
          <span className="relative z-10 text-[#9E2A2B] font-extrabold shrink-0">←</span>
          <span className="relative z-10 min-w-0 break-words">{card.left.label}</span>
        </button>

        <button
          type="button"
          onClick={() => triggerCommit('right')}
          className={`relative overflow-hidden rounded-[9px] py-2 px-2.5 min-h-[46px] font-ui text-[10.5px] font-bold text-[#241911] leading-[1.2] text-right cursor-pointer flex items-center justify-end gap-1.5 transition-all duration-150 active:scale-[0.97] ${
            previewDir === 'right' ? '-translate-y-0.5' : ''
          }`}
          style={{
            background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
            border:
              previewDir === 'right' ? '1.5px solid #186E48' : '1.5px solid #B58B42',
            boxShadow:
              previewDir === 'right'
                ? '0 8px 18px rgba(24, 110, 72, 0.4), inset 0 1px 0 rgba(255,255,255,0.9)'
                : '0 4px 12px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255,252,240,0.85)'
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[2.5px] rounded-[6.5px] border border-[#B58B42]/40"
          />
          <FiligreeCorners
            color={previewDir === 'right' ? '#186E48' : '#9E7632'}
            opacity={previewDir === 'right' ? 0.78 : 0.48}
          />
          <span className="relative z-10 min-w-0 break-words">{card.right.label}</span>
          <span className="relative z-10 text-[#186E48] font-extrabold shrink-0">→</span>
        </button>
      </div>
    </main>
  );
}
