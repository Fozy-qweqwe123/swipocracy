import { useCallback, useEffect, useRef } from 'react';
import type { SwipeDirection } from '../../engine/types';

interface UseSwipePhysicsOptions {
  cardKey: string;
  disabled?: boolean;
  onDirectionChange: (dir: SwipeDirection | null, intensity: number) => void;
  onThresholdCross: (dir: SwipeDirection) => void;
  onPick: () => void;
  onCommit: (dir: SwipeDirection) => void;
}

const DEADZONE = 16;
const COMMIT_RATIO = 0.29;
const FLICK_VELOCITY = 0.65;

export function useSwipePhysics({
  cardKey,
  disabled = false,
  onDirectionChange,
  onThresholdCross,
  onPick,
  onCommit
}: UseSwipePhysicsOptions) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const backCardRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const xRef = useRef(0);
  const vxRef = useRef(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const lastMoveXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const committingRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const activeDirRef = useRef<SwipeDirection | null>(null);
  const crossedThresholdRef = useRef(false);
  const keyPreviewDirRef = useRef<SwipeDirection | null>(null);

  const getThreshold = () => {
    const w = cardRef.current?.offsetWidth || 300;
    return Math.max(76, w * COMMIT_RATIO);
  };

  const applyTransform = useCallback(
    (dx: number) => {
      const el = cardRef.current;
      const threshold = getThreshold();
      const progress = Math.max(-1.3, Math.min(1.3, dx / threshold));
      const absProg = Math.abs(progress);
      const dir: SwipeDirection | null =
        Math.abs(dx) < DEADZONE ? null : dx > 0 ? 'right' : 'left';

      if (el) {
        const rot = Math.max(-18, Math.min(18, dx / 13));
        const dy = Math.abs(dx) * 0.1;
        const scale = draggingRef.current ? 1.02 : 1;
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg) scale(${scale})`;
      }

      if (backCardRef.current) {
        const liftProg = Math.min(1, absProg);
        const backScale = 0.94 + liftProg * 0.05;
        const backY = 12 - liftProg * 10;
        backCardRef.current.style.transform = `translate3d(0, ${backY}px, 0) scale(${backScale})`;
        backCardRef.current.style.opacity = String(0.85 + liftProg * 0.15);
      }

      if (overlayRef.current) {
        const opacity = absProg < 0.15 ? 0 : Math.min(1, (absProg - 0.15) / 0.55);
        overlayRef.current.style.opacity = String(opacity);
        overlayRef.current.style.transform =
          absProg >= 1 ? 'scale(1.04)' : 'scale(0.98)';
      }

      if (sheenRef.current) {
        const shift = progress * 55;
        sheenRef.current.style.transform = `translateX(${shift}%) rotate(18deg)`;
        sheenRef.current.style.opacity = String(Math.min(0.42, absProg * 0.42));
      }

      if (dir !== activeDirRef.current) {
        activeDirRef.current = dir;
        onDirectionChange(dir, absProg);
      }

      const crossed = absProg >= 1;
      if (crossed && !crossedThresholdRef.current && dir) {
        crossedThresholdRef.current = true;
        onThresholdCross(dir);
      } else if (!crossed && crossedThresholdRef.current) {
        crossedThresholdRef.current = false;
      }
    },
    [onDirectionChange, onThresholdCross]
  );

  const stopRaf = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const springTo = useCallback(
    (targetX: number) => {
      stopRaf();
      let lastTime = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.032, (now - lastTime) / 1000);
        lastTime = now;
        const stiffness = 340;
        const damping = 26;
        const force = (targetX - xRef.current) * stiffness;
        vxRef.current += (force - vxRef.current * damping) * dt;
        xRef.current += vxRef.current * dt;
        applyTransform(xRef.current);

        if (Math.abs(targetX - xRef.current) < 0.5 && Math.abs(vxRef.current) < 1) {
          xRef.current = targetX;
          vxRef.current = 0;
          applyTransform(targetX);
          rafRef.current = null;
          return;
        }
        rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [applyTransform]
  );

  const triggerCommit = useCallback(
    (dir: SwipeDirection) => {
      if (committingRef.current || disabled) return;
      committingRef.current = true;
      keyPreviewDirRef.current = null;
      stopRaf();

      const el = cardRef.current;
      const exitX = dir === 'right' ? 460 : -460;
      if (el) {
        el.style.transition = 'transform 190ms cubic-bezier(0.32, 0, 0.67, 0), opacity 190ms ease';
        el.style.transform = `translate3d(${exitX}px, 50px, 0) rotate(${
          dir === 'right' ? 32 : -32
        }deg)`;
        el.style.opacity = '0';
      }
      if (backCardRef.current) {
        backCardRef.current.style.transition =
          'transform 190ms cubic-bezier(0.22, 1, 0.36, 1), opacity 190ms ease';
        backCardRef.current.style.transform = 'translate3d(0, 0px, 0) scale(1)';
        backCardRef.current.style.opacity = '1';
      }
      window.setTimeout(() => {
        onCommit(dir);
      }, 175);
    },
    [disabled, onCommit]
  );

  useEffect(() => {
    stopRaf();
    committingRef.current = false;
    draggingRef.current = false;
    xRef.current = 0;
    vxRef.current = 0;
    activeDirRef.current = null;
    crossedThresholdRef.current = false;
    keyPreviewDirRef.current = null;
    const el = cardRef.current;
    if (el) {
      el.style.transition = 'none';
      el.style.opacity = '1';
      el.style.transform = 'translate3d(0, 0, 0) rotate(0deg) scale(1)';
    }
    if (backCardRef.current) {
      backCardRef.current.style.transition = 'none';
      backCardRef.current.style.opacity = '0.85';
      backCardRef.current.style.transform = 'translate3d(0, 12px, 0) scale(0.94)';
    }
    if (overlayRef.current) {
      overlayRef.current.style.opacity = '0';
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  }, [cardKey]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || committingRef.current) return;
    // Не перехватываем нажатие на кнопку лояльности внутри карты
    if ((e.target as HTMLElement)?.closest('[data-stop-swipe="true"]')) return;
    stopRaf();
    draggingRef.current = true;
    startXRef.current = e.clientX - xRef.current;
    lastMoveXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    onPick();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || disabled || committingRef.current) return;
    const dx = e.clientX - startXRef.current;
    const now = performance.now();
    const dt = Math.max(1, now - lastMoveTimeRef.current);
    velocityRef.current = (e.clientX - lastMoveXRef.current) / dt;
    lastMoveXRef.current = e.clientX;
    lastMoveTimeRef.current = now;
    xRef.current = dx;
    applyTransform(dx);
  };

  const finishDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const dx = xRef.current;
    const threshold = getThreshold();
    const v = velocityRef.current;
    const isFlickRight = v > FLICK_VELOCITY && dx > 42;
    const isFlickLeft = v < -FLICK_VELOCITY && dx < -42;

    if (dx >= threshold || isFlickRight) {
      triggerCommit('right');
    } else if (dx <= -threshold || isFlickLeft) {
      triggerCommit('left');
    } else {
      springTo(0);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (disabled || committingRef.current) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        if (keyPreviewDirRef.current === 'left') {
          triggerCommit('left');
        } else {
          keyPreviewDirRef.current = 'left';
          springTo(-Math.round(getThreshold() * 1.05));
        }
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        if (keyPreviewDirRef.current === 'right') {
          triggerCommit('right');
        } else {
          keyPreviewDirRef.current = 'right';
          springTo(Math.round(getThreshold() * 1.05));
        }
      } else if (e.key === 'Enter' && keyPreviewDirRef.current) {
        e.preventDefault();
        triggerCommit(keyPreviewDirRef.current);
      } else if (e.key === 'Escape') {
        keyPreviewDirRef.current = null;
        springTo(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [disabled, springTo, triggerCommit]);

  useEffect(() => () => stopRaf(), []);

  return {
    cardRef,
    backCardRef,
    overlayRef,
    sheenRef,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag
    },
    triggerCommit
  };
}
