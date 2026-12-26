import { useEffect, useRef, useState } from 'react';
import { SmallPixelIcon } from '../../pixel-art/icons';

export interface CutscenePayload {
  id: string;
  title: string;
  subtitle: string;
  src: string;
}

interface CutsceneModalProps {
  cutscene: CutscenePayload | null;
  defaultMuted: boolean;
  onClose: () => void;
}

export function CutsceneModal({ cutscene, defaultMuted, onClose }: CutsceneModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(defaultMuted);
  const [autoplayMuted, setAutoplayMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setMuted(defaultMuted);
    setAutoplayMuted(false);
    setReady(false);
    setProgress(0);
  }, [cutscene?.id, defaultMuted]);

  // Надёжный запуск видео со звуком по умолчанию.
  // Убираем HTML autoPlay и key-перемонтирование, чтобы избежать AbortError-гонки.
  // В беззвучный fallback уходим ТОЛЬКО при реальном NotAllowedError мобильного браузера.
  useEffect(() => {
    if (!cutscene) return;
    const vid = videoRef.current;
    if (!vid) return;

    let cancelled = false;
    vid.setAttribute('webkit-playsinline', 'true');
    vid.muted = defaultMuted;
    vid.volume = 1;
    vid.currentTime = 0;

    const playAttempt = vid.play();
    if (playAttempt && typeof playAttempt.catch === 'function') {
      playAttempt.catch((err: unknown) => {
        if (cancelled) return;
        const name = (err as { name?: string } | null)?.name;
        if (name === 'AbortError') return;
        if (name === 'NotAllowedError') {
          vid.muted = true;
          setMuted(true);
          setAutoplayMuted(true);
          vid.play().catch(() => {});
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [cutscene, defaultMuted]);

  useEffect(() => {
    if (!cutscene) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cutscene, onClose]);

  const handleUnmuteFromTap = () => {
    if (!autoplayMuted && !muted) return;
    const vid = videoRef.current;
    setMuted(false);
    setAutoplayMuted(false);
    if (vid) {
      vid.muted = false;
      vid.volume = 1;
      vid.play().catch(() => {});
    }
  };

  const handleToggleMute = () => {
    const vid = videoRef.current;
    const next = !muted;
    setMuted(next);
    setAutoplayMuted(false);
    if (vid) {
      vid.muted = next;
      if (!next) {
        vid.volume = 1;
        vid.play().catch(() => {});
      }
    }
  };

  if (!cutscene) return null;

  return (
    <div
      className={`absolute inset-0 z-50 bg-[#0E0C12] flex flex-col justify-between transition-opacity duration-200 ${
        ready ? 'opacity-100' : 'opacity-95'
      }`}
    >
      <video
        ref={videoRef}
        src={cutscene.src}
        playsInline
        preload="auto"
        muted={muted}
        onClick={autoplayMuted ? handleUnmuteFromTap : undefined}
        onCanPlay={() => setReady(true)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration > 0) setProgress(Math.min(100, (v.currentTime / v.duration) * 100));
        }}
        onEnded={onClose}
        onError={onClose}
        className={`absolute inset-0 w-full h-full object-cover ${
          autoplayMuted ? 'cursor-pointer' : ''
        }`}
      />

      {/* Мягкий верхний градиент и подпись */}
      <div className="relative z-10 px-4 pt-5 pb-10 bg-gradient-to-b from-[#0E0C12]/88 via-[#0E0C12]/42 to-transparent flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="font-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#E6B85C]">
            {cutscene.subtitle}
          </div>
          <h2 className="font-serif-title text-[22px] font-bold text-[#F6F2EA] leading-tight mt-0.5 drop-shadow">
            {cutscene.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleToggleMute}
          aria-label="Звук кат-сцены"
          className={`h-9 rounded-full flex items-center justify-center gap-1.5 backdrop-blur-sm cursor-pointer shrink-0 transition-all ${
            autoplayMuted
              ? 'px-3 bg-[#E6B85C] text-[#141218] font-ui text-[10px] font-bold'
              : 'w-9 bg-[#141218]/75 border border-[#F6F2EA]/20 text-[#F6F2EA]'
          }`}
        >
          <SmallPixelIcon
            name={muted ? 'sound_off' : 'sound_on'}
            color={autoplayMuted ? '#141218' : '#F6F2EA'}
            size={15}
          />
          {autoplayMuted && <span>Звук</span>}
        </button>
      </div>

      {/* Нижняя кнопка пропуска + золотой прогресс-бар */}
      <div className="relative z-10 px-4 pb-6 pt-10 bg-gradient-to-t from-[#0E0C12]/90 via-[#0E0C12]/45 to-transparent flex flex-col gap-3">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="reigns-btn px-5 py-2.5 rounded-full bg-[#141218]/80 border border-[#E6B85C]/55 text-[#F6F2EA] font-ui text-xs font-semibold tracking-wider uppercase backdrop-blur-sm cursor-pointer"
          >
            Пропустить →
          </button>
        </div>
        <div className="w-full h-[2px] rounded-full bg-[#F6F2EA]/20 overflow-hidden">
          <div
            className="h-full bg-[#E6B85C] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
