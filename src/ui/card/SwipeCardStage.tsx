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

/** Тонкие золотые уголки таро, перекликающиеся с кат-сценами Google Flow */
function TarotCorners({ color = '#E6B85C' }: { color?: string }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <path d="M4 12 L4 4 L12 4 M7 4 L7 7 L4 7" fill="none" stroke={color} strokeWidth="0.65" opacity="0.7" />
      <path d="M88 4 L96 4 L96 12 M93 4 L93 7 L96 7" fill="none" stroke={color} strokeWidth="0.65" opacity="0.7" />
      <path d="M4 88 L4 96 L12 96 M7 96 L7 93 L4 93" fill="none" stroke={color} strokeWidth="0.65" opacity="0.7" />
      <path d="M88 96 L96 96 L96 88 M93 96 L93 93 L96 93" fill="none" stroke={color} strokeWidth="0.65" opacity="0.7" />
    </svg>
  );
}

/** Позолоченная рубашка следующей карты в колоде */
function TarotCardBack({
  ref,
  styleVariant = 'classic'
}: {
  ref?: React.Ref<HTMLDivElement>;
  styleVariant?: DeckBackStyle;
}) {
  const isGold = styleVariant === 'gold';

  return (
    <div
      ref={ref}
      className={`absolute h-full max-h-[348px] max-w-[min(82vw,324px)] aspect-[4/4.3] w-auto rounded-[22px] overflow-hidden flex items-center justify-center ${
        isGold
          ? 'bg-gradient-to-br from-[#5C451A] via-[#3A2B12] to-[#281E0E] border border-[#F6D78B]/65 shadow-[0_20px_44px_rgba(0,0,0,0.62),0_0_26px_rgba(230,184,92,0.2)]'
          : 'bg-gradient-to-br from-[#231E2E] via-[#181420] to-[#1D1827] border border-[#E6B85C]/25 shadow-xl'
      }`}
      style={{
        transform: 'translate3d(0, 12px, 0) scale(0.94)',
        opacity: isGold ? 0.96 : 0.85,
        willChange: 'transform, opacity'
      }}
    >
      {isGold ? (
        <>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 30% 24%, rgba(255,241,194,0.22) 0%, rgba(230,184,92,0.08) 38%, rgba(24,16,6,0.4) 100%)'
            }}
          />
          <svg className="relative w-[86%] h-[86%] opacity-85" viewBox="0 0 120 140" fill="none">
            <rect x="3" y="3" width="114" height="134" rx="10" stroke="#F6D78B" strokeWidth="1.25" />
            <rect x="8.5" y="8.5" width="103" height="123" rx="7" stroke="#E6B85C" strokeWidth="0.9" />
            <rect
              x="13"
              y="13"
              width="94"
              height="114"
              rx="5"
              stroke="#F6D78B"
              strokeWidth="0.55"
              strokeDasharray="2.5 2.5"
              opacity="0.7"
            />
            <path d="M10 26 Q26 26 26 10" stroke="#F6D78B" strokeWidth="0.9" opacity="0.85" />
            <path d="M94 10 Q94 26 110 26" stroke="#F6D78B" strokeWidth="0.9" opacity="0.85" />
            <path d="M10 114 Q26 114 26 130" stroke="#F6D78B" strokeWidth="0.9" opacity="0.85" />
            <path d="M94 130 Q94 114 110 114" stroke="#F6D78B" strokeWidth="0.9" opacity="0.85" />
            <path d="M60 22 L92 70 L60 118 L28 70 Z" stroke="#F6D78B" strokeWidth="1" opacity="0.85" />
            <path d="M60 32 L84 70 L60 108 L36 70 Z" stroke="#E6B85C" strokeWidth="0.75" opacity="0.65" />
            <circle cx="60" cy="70" r="21" stroke="#F6D78B" strokeWidth="0.8" opacity="0.75" />
            <circle cx="60" cy="70" r="14" stroke="#FFF1C2" strokeWidth="1" opacity="0.85" />
            <path
              d="M60 34 L63.5 61 L83 50 L68.5 66 L94 70 L68.5 74 L83 90 L63.5 79 L60 106 L56.5 79 L37 90 L51.5 74 L26 70 L51.5 66 L37 50 L56.5 61 Z"
              fill="#F6D78B"
              fillOpacity="0.45"
              stroke="#FFF1C2"
              strokeWidth="0.5"
            />
            <circle cx="60" cy="70" r="4.2" fill="#FFF1C2" fillOpacity="0.9" />
          </svg>
        </>
      ) : (
        <svg className="w-[82%] h-[82%] opacity-25" viewBox="0 0 120 140" fill="none">
          <rect x="4" y="4" width="112" height="132" rx="10" stroke="#E6B85C" strokeWidth="1" />
          <rect x="12" y="12" width="96" height="116" rx="6" stroke="#E6B85C" strokeWidth="0.6" strokeDasharray="3 3" />
          <path d="M60 28 L88 70 L60 112 L32 70 Z" stroke="#E6B85C" strokeWidth="1" />
          <circle cx="60" cy="70" r="14" stroke="#E6B85C" strokeWidth="0.9" />
          <path d="M60 44 L64 66 L86 70 L64 74 L60 96 L56 74 L34 70 L56 66 Z" fill="#E6B85C" opacity="0.35" />
        </svg>
      )}
    </div>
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

  const { cardRef, backCardRef, overlayRef, sheenRef, handlers, triggerCommit } = useSwipePhysics({
    cardKey: `${card.id}_${gameState.lastShiftId}`,
    onDirectionChange: handleDirChange,
    onThresholdCross: handleThresholdCross,
    onPick: handlePick,
    onCommit: handleCommit
  });

  return (
    <main className="relative z-10 flex-1 flex flex-col px-4 pt-1.5 pb-1.5 min-h-0 overflow-hidden">
      {/* Текст ситуации над картой в духе Reigns */}
      <div className="min-h-[54px] sm:min-h-[82px] max-h-[120px] flex flex-col justify-center mb-1.5 shrink-0">
        {stageBadge && (
          <div className="flex justify-center mb-1">
            <span
              className="px-2.5 py-0.5 rounded-full font-ui text-[9px] font-bold tracking-wider uppercase border"
              style={{
                backgroundColor: stageBadge.isConsequence
                  ? 'rgba(230, 184, 92, 0.16)'
                  : `${stageBadge.color}22`,
                borderColor: `${stageBadge.color}88`,
                color: stageBadge.color
              }}
            >
              {stageBadge.label}
            </span>
          </div>
        )}

        <p className="font-body text-[14.5px] sm:text-[15px] leading-[1.35] text-center text-[#F6F2EA] font-normal px-1">
          {card.prompt}
        </p>

        {hasCipherHint && (
          <p className="mt-1 font-ui text-[10px] text-center text-[#4BBFE0]">
            {card.deepfakeHintText}
          </p>
        )}
      </div>

      {/* Сцена стопки и тактильной карты Reigns */}
      <div className="flex-1 flex items-center justify-center relative min-h-0 py-1 touch-none">
        {/* Центрированный плавающий баннер предпросмотра выбора (никогда не уезжает за экран) */}
        {previewDir !== null && choice && (
          <div className="pointer-events-none absolute top-1 left-2 right-2 z-30 flex justify-center">
            <div
              className={`max-w-full px-3.5 py-2 rounded-2xl bg-[#110F16]/94 backdrop-blur-md border shadow-[0_12px_30px_rgba(0,0,0,0.68)] transition-colors ${
                preview.isLethal
                  ? 'border-[#FF4757]/80'
                  : preview.safeHint
                    ? 'border-[#3EC98A]/75'
                    : previewDir === 'right'
                      ? 'border-[#3EC98A]/55'
                      : 'border-[#E5536A]/55'
              }`}
            >
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                <span
                  className={`font-ui text-[11px] font-bold shrink-0 ${
                    previewDir === 'right' ? 'text-[#3EC98A]' : 'text-[#E5536A]'
                  }`}
                >
                  {previewDir === 'right' ? '→' : '←'}
                </span>
                <span className="font-serif-title text-[15px] sm:text-[16px] font-bold text-center text-[#F6F2EA] leading-tight">
                  {choice.label}
                </span>
                {preview.showEchoHint && (
                  <span className="text-[12px] text-[#E6B85C] shrink-0" title="Аукнется в будущем">
                    ↺
                  </span>
                )}
                {preview.loyaltyDelta !== 0 && (
                  <span
                    className={`text-[11px] font-bold shrink-0 ${
                      preview.loyaltyDelta > 0 ? 'text-[#3EC98A]' : 'text-[#E5536A]'
                    }`}
                  >
                    {preview.loyaltyDelta > 0 ? '▲' : '▼'}
                  </span>
                )}
              </div>
              {(preview.isLethal || (!preview.isLethal && preview.safeHint) || rawSecurityDelta !== 0) && (
                <div className="flex items-center justify-center gap-2 mt-0.5 flex-wrap">
                  {preview.isLethal && (
                    <span className="font-ui text-[9.5px] font-bold text-[#FF4757] tracking-wider uppercase">
                      Риск свержения
                    </span>
                  )}
                  {!preview.isLethal && preview.safeHint && (
                    <span className="font-ui text-[9.5px] font-bold text-[#3EC98A] tracking-wider uppercase">
                      Безопасный вариант
                    </span>
                  )}
                  {rawSecurityDelta > 0 && (
                    <span className="font-ui text-[9.5px] font-bold text-[#3EC98A] tracking-wide">
                      ⚔ Фронт ↑
                    </span>
                  )}
                  {rawSecurityDelta < 0 && (
                    <span className="font-ui text-[9.5px] font-bold text-[#E5536A] tracking-wide">
                      ⚔ Фронт ↓
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        <TarotCardBack ref={backCardRef} styleVariant={deckBackStyle} />

        {/* Активная свайп-карта */}
        <div
          ref={cardRef}
          {...handlers}
          key={`${card.id}_${gameState.lastShiftId}`}
          className="card-enter relative h-full max-h-[348px] max-w-[min(82vw,324px)] aspect-[4/4.3] w-auto rounded-[22px] overflow-hidden bg-[#1B1822] border cursor-grab active:cursor-grabbing select-none touch-none"
          style={{
            transformOrigin: '50% 138%',
            borderColor:
              previewDir && preview.isLethal
                ? '#FF4757'
                : previewDir && preview.safeHint
                  ? '#3EC98A'
                  : stageBadge?.isConsequence
                    ? 'rgba(230, 184, 92, 0.78)'
                    : card.kind === 'death'
                      ? '#E5536A'
                      : card.kind === 'character_climax'
                        ? 'rgba(180, 140, 232, 0.75)'
                        : 'rgba(230, 184, 92, 0.36)',
            boxShadow: '0 22px 52px rgba(0, 0, 0, 0.62)',
            willChange: 'transform'
          }}
        >
          <PortraitView
            src={activePortraitSrc}
            alt={speaker.name}
            expression={emotion}
            deepfakeArtifact={card.kind === 'deepfake' ? card.deepfakeArtifact : undefined}
            revealDeepfakeLabel={hasTelemetryBuff}
            accentHex={speaker.accentHex}
          />

          <TarotCorners
            color={
              previewDir && preview.isLethal
                ? '#FF4757'
                : card.kind === 'character_climax'
                  ? '#B48CE8'
                  : '#E6B85C'
            }
          />

          {/* Лёгкий блик фольги при наклоне (чистый DOM ref, 0 re-render) */}
          <div
            ref={sheenRef}
            className="pointer-events-none absolute -inset-y-10 left-0 right-0 z-10"
            style={{
              opacity: 0,
              background:
                'linear-gradient(90deg, transparent 25%, rgba(255,241,194,0.32) 50%, transparent 75%)'
            }}
          />

          {/* Деликатное направленное свечение/виньетка внутри карты при наклоне */}
          <div
            ref={overlayRef}
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              opacity: 0,
              background:
                previewDir === 'right'
                  ? 'linear-gradient(to left, rgba(62, 201, 138, 0.28) 0%, rgba(17, 15, 22, 0) 58%)'
                  : previewDir === 'left'
                    ? 'linear-gradient(to right, rgba(229, 83, 106, 0.28) 0%, rgba(17, 15, 22, 0) 58%)'
                    : 'none',
              boxShadow: preview.isLethal
                ? 'inset 0 0 36px rgba(255, 71, 87, 0.48)'
                : previewDir === 'right'
                  ? 'inset 0 0 30px rgba(62, 201, 138, 0.28)'
                  : previewDir === 'left'
                    ? 'inset 0 0 30px rgba(229, 83, 106, 0.28)'
                    : 'none'
            }}
          />

          {/* Досье персонажа по тапу на чип лояльности */}
          {showBio && (
            <button
              type="button"
              data-stop-swipe="true"
              onClick={() => setShowBio(false)}
              className="absolute inset-0 z-30 bg-[#121017]/95 backdrop-blur-sm p-3.5 sm:p-5 flex flex-col justify-between text-left cursor-pointer"
            >
              <div>
                <div className="font-ui text-[8.5px] sm:text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#E6B85C]">
                  Досье советника
                </div>
                <div className="font-serif-title text-[16.5px] sm:text-[21px] font-bold text-[#F6F2EA] leading-tight mt-0.5">
                  {speaker.name}
                </div>
                <div className="font-ui text-[9.5px] sm:text-[10.5px] text-[#A39BAE] mb-1.5 sm:mb-2.5 leading-snug">
                  {speaker.role}
                </div>
                <p className="font-body text-[11px] sm:text-[12.5px] text-[#F6F2EA]/90 leading-[1.35]">
                  {speaker.bio}
                </p>
              </div>
              <div>
                <div className="flex items-center justify-between font-ui text-[9.5px] sm:text-[10px] mb-1">
                  <span className="text-[#A39BAE]">Отношения</span>
                  <span
                    className={
                      loyalty > 0
                        ? 'text-[#3EC98A] font-bold'
                        : loyalty < 0
                          ? 'text-[#E5536A] font-bold'
                          : 'text-[#F6F2EA]'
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
                              ? '#3EC98A'
                              : step < 0
                                ? '#E5536A'
                                : '#E6B85C'
                            : 'rgba(246,242,234,0.12)'
                      }}
                    />
                  ))}
                </div>
                {speaker.allySaveConfig && (
                  <div className="font-ui text-[8.5px] sm:text-[9.5px] text-[#3EC98A]/90 mt-1.5">
                    ★ При +3 спасёт от краха!
                  </div>
                )}
                <div className="font-ui text-[8.5px] sm:text-[9.5px] text-[#A39BAE]/70 text-center mt-1.5">
                  Нажми, чтобы закрыть
                </div>
              </div>
            </button>
          )}

          {/* Нижняя подпись персонажа на самой карте */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 px-3.5 sm:px-4 pt-6 pb-2.5 sm:pb-3 bg-gradient-to-t from-[#110F16]/95 via-[#110F16]/72 to-transparent flex items-end justify-between gap-2">
            <div className="min-w-0">
              <div className="font-serif-title text-[clamp(14.5px,4.3vw,19px)] font-bold text-[#F6F2EA] leading-tight truncate">
                {isSelfDeepfake ? `${speaker.name}?` : speaker.name}
              </div>
              <div className="font-ui text-[9.5px] sm:text-[10px] text-[#D8D0C5]/80 truncate mt-0.5">
                {speaker.role}
              </div>
            </div>
            {card.kind !== 'death' && (
              <button
                type="button"
                data-stop-swipe="true"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowBio((v) => !v);
                }}
                aria-label="Досье и отношения"
                className={`pointer-events-auto h-7 px-2.5 rounded-full font-ui text-[10.5px] font-bold border border-[#E6B85C]/40 bg-[#141218]/88 shrink-0 cursor-pointer hover:border-[#E6B85C] flex items-center gap-1 leading-none ${
                  loyalty > 0
                    ? 'text-[#3EC98A]'
                    : loyalty < 0
                      ? 'text-[#E5536A]'
                      : 'text-[#E6B85C]'
                }`}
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
          </div>
        </div>
      </div>

      {/* Аккуратные скруглённые кнопки выбора (перенос строк без обрезки!) */}
      <div className="grid grid-cols-2 gap-2 mt-2 shrink-0">
        <button
          type="button"
          onClick={() => triggerCommit('left')}
          className="reigns-btn py-2 px-2.5 min-h-[46px] bg-[#211D2B] border border-[#F6F2EA]/12 hover:border-[#E5536A]/45 text-[#F6F2EA] font-ui text-[10.5px] font-medium leading-[1.2] text-left cursor-pointer flex items-center gap-1.5"
        >
          <span className="text-[#E5536A] font-bold shrink-0">←</span>
          <span className="min-w-0 break-words">{card.left.label}</span>
        </button>
        <button
          type="button"
          onClick={() => triggerCommit('right')}
          className="reigns-btn py-2 px-2.5 min-h-[46px] bg-[#211D2B] border border-[#F6F2EA]/12 hover:border-[#3EC98A]/45 text-[#F6F2EA] font-ui text-[10.5px] font-medium leading-[1.2] text-right cursor-pointer flex items-center justify-end gap-1.5"
        >
          <span className="min-w-0 break-words">{card.right.label}</span>
          <span className="text-[#3EC98A] font-bold shrink-0">→</span>
        </button>
      </div>
    </main>
  );
}
