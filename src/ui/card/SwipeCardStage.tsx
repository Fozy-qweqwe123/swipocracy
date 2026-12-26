import { useCallback, useEffect, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { CONTENT_DB } from '../../content/decks';
import { getDisplayCharacterId } from '../../engine/deckSelector';
import type { Card, GameState, SwipeDirection, SwipePreview } from '../../engine/types';
import { haptics } from '../../platform/haptics';
import { PortraitView } from '../../pixel-art/PortraitView';
import { computeSwipePreview, getCardStageBadge } from './helpers';
import { useSwipePhysics } from './useSwipePhysics';

interface SwipeCardStageProps {
  gameState: GameState;
  card: Card;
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
function TarotCardBack() {
  return (
    <div className="absolute w-[min(78vw,298px,35dvh)] aspect-[4/4.3] rounded-[22px] bg-gradient-to-br from-[#231E2E] via-[#181420] to-[#1D1827] border border-[#E6B85C]/25 translate-y-3 scale-[0.94] opacity-85 shadow-xl overflow-hidden flex items-center justify-center">
      <svg className="w-[82%] h-[82%] opacity-25" viewBox="0 0 120 140" fill="none">
        <rect x="4" y="4" width="112" height="132" rx="10" stroke="#E6B85C" strokeWidth="1" />
        <rect x="12" y="12" width="96" height="116" rx="6" stroke="#E6B85C" strokeWidth="0.6" strokeDasharray="3 3" />
        <path d="M60 28 L88 70 L60 112 L32 70 Z" stroke="#E6B85C" strokeWidth="1" />
        <circle cx="60" cy="70" r="14" stroke="#E6B85C" strokeWidth="0.9" />
        <path d="M60 44 L64 66 L86 70 L64 74 L60 96 L56 74 L34 70 L56 66 Z" fill="#E6B85C" opacity="0.35" />
      </svg>
    </div>
  );
}

export function SwipeCardStage({
  gameState,
  card,
  onPreviewChange,
  onSwipeCommit
}: SwipeCardStageProps) {
  const [previewDir, setPreviewDir] = useState<SwipeDirection | null>(null);
  const [showBio, setShowBio] = useState(false);

  const displayCharId = getDisplayCharacterId(card, gameState);
  const speaker = CONTENT_DB.characters[displayCharId] ?? CONTENT_DB.characters.char_alisa;
  const isSelfDeepfake = Boolean(card.kind === 'deepfake' && card.allowSelfDeepfake);
  const loyalty = gameState.loyalty[displayCharId] ?? 0;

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

  const { cardRef, overlayRef, sheenRef, handlers, triggerCommit } = useSwipePhysics({
    cardKey: `${card.id}_${gameState.lastShiftId}`,
    onDirectionChange: handleDirChange,
    onThresholdCross: handleThresholdCross,
    onPick: handlePick,
    onCommit: handleCommit
  });

  return (
    <main className="relative z-10 flex-1 flex flex-col px-4 pt-1.5 pb-1.5 min-h-0 overflow-hidden">
      {/* Текст ситуации над картой в духе Reigns */}
      <div className="min-h-[72px] sm:min-h-[90px] max-h-[126px] flex flex-col justify-center mb-1.5 shrink-0">
        {stageBadge && (
          <div className="flex justify-center mb-1.5">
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

        <p className="font-body text-[14.5px] sm:text-[15px] leading-[1.36] text-center text-[#F6F2EA] font-normal px-1">
          {card.prompt}
        </p>

        {hasCipherHint && (
          <p className="mt-1 font-ui text-[10px] text-center text-[#4BBFE0]">
            {card.deepfakeHintText}
          </p>
        )}
      </div>

      {/* Сцена стопки и тактильной карты Reigns */}
      <div className="flex-1 flex items-center justify-center relative min-h-0 touch-none">
        <TarotCardBack />

        {/* Активная свайп-карта */}
        <div
          ref={cardRef}
          {...handlers}
          key={`${card.id}_${gameState.lastShiftId}`}
          className="card-enter relative w-[min(78vw,298px,35dvh)] aspect-[4/4.3] rounded-[22px] overflow-hidden bg-[#1B1822] border cursor-grab active:cursor-grabbing select-none touch-none"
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
            src={speaker.portraitUrl}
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

          {/* Фирменная верхняя плашка выбора Reigns при наклоне */}
          <div
            ref={overlayRef}
            className="pointer-events-none absolute top-0 left-0 right-0 z-20 px-4 py-3.5 bg-gradient-to-b from-[#110F16]/95 via-[#110F16]/85 to-transparent"
            style={{ opacity: 0 }}
          >
            <div className="flex items-center justify-center gap-1.5">
              <span className="font-serif-title text-[16.5px] font-bold text-center text-[#F6F2EA] leading-tight drop-shadow">
                {choice?.label ?? ''}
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
            {preview.isLethal && (
              <div className="text-center font-ui text-[10px] font-semibold text-[#FF4757] mt-1 tracking-wider uppercase">
                Риск свержения
              </div>
            )}
            {!preview.isLethal && preview.safeHint && (
              <div className="text-center font-ui text-[10px] font-semibold text-[#3EC98A] mt-1 tracking-wider uppercase">
                Безопасный вариант
              </div>
            )}
          </div>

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
                className={`pointer-events-auto px-2.5 py-1 rounded-full font-ui text-[10px] font-bold border border-[#E6B85C]/35 bg-[#141218]/85 shrink-0 cursor-pointer hover:border-[#E6B85C] ${
                  loyalty > 0
                    ? 'text-[#3EC98A]'
                    : loyalty < 0
                      ? 'text-[#E5536A]'
                      : 'text-[#E6B85C]'
                }`}
              >
                {loyalty > 0 ? `+${loyalty}` : loyalty}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Аккуратные скруглённые кнопки выбора (до 2 строк без обрезки!) */}
      <div className="grid grid-cols-2 gap-2.5 mt-2 shrink-0">
        <button
          type="button"
          onClick={() => triggerCommit('left')}
          className="reigns-btn py-2 px-3 min-h-[42px] bg-[#211D2B] border border-[#F6F2EA]/12 hover:border-[#E5536A]/45 text-[#F6F2EA] font-ui text-[10.5px] font-medium leading-[1.22] text-left cursor-pointer flex items-center gap-1.5"
        >
          <span className="text-[#E5536A] font-bold shrink-0">←</span>
          <span className="line-clamp-2">{card.left.label}</span>
        </button>
        <button
          type="button"
          onClick={() => triggerCommit('right')}
          className="reigns-btn py-2 px-3 min-h-[42px] bg-[#211D2B] border border-[#F6F2EA]/12 hover:border-[#3EC98A]/45 text-[#F6F2EA] font-ui text-[10.5px] font-medium leading-[1.22] text-right cursor-pointer flex items-center justify-end gap-1.5"
        >
          <span className="line-clamp-2">{card.right.label}</span>
          <span className="text-[#3EC98A] font-bold shrink-0">→</span>
        </button>
      </div>
    </main>
  );
}
