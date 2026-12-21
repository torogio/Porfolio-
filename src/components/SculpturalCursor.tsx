import { useEffect, useRef, useState } from 'react';
import {
  CURSOR_KNOCK_EVENT,
  resolveCursorMode,
  stepKnockEnergy,
  stepTrailPoints,
  type CursorKnockDetail,
  type CursorMode,
  type TrailPoint,
} from '../utils/customCursor';

const TRAIL_COUNT = 7;

const MODE_COLORS: Record<CursorMode, { dot: string; ring: string }> = {
  default: {
    dot: '#D62828',
    ring: '#D62828',
  },
  image: {
    dot: '#234BE0',
    ring: '#234BE0',
  },
  interactive: {
    dot: '#111111',
    ring: '#D62828',
  },
};

export function SculpturalCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [accentOverride, setAccentOverride] = useState<string | null>(null);
  const [isKnocking, setIsKnocking] = useState(false);

  const headRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const trailElsRef = useRef<Array<HTMLDivElement | null>>([]);

  const posRef = useRef({ x: -120, y: -120 });
  const trailPointsRef = useRef<TrailPoint[]>(
    Array.from({ length: TRAIL_COUNT }, () => ({ x: -120, y: -120 }))
  );
  const modeRef = useRef<CursorMode>('default');
  const accentOverrideRef = useRef<string | null>(null);
  const visibleRef = useRef(false);
  const knockEnergyRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointerQuery = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    );
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = reducedQuery.matches;

    const syncEnabled = () => {
      const next = finePointerQuery.matches;
      setEnabled(next);
      document.documentElement.classList.toggle('has-custom-cursor', next);
    };

    syncEnabled();
    finePointerQuery.addEventListener?.('change', syncEnabled);

    return () => {
      finePointerQuery.removeEventListener?.('change', syncEnabled);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const renderFrame = () => {
      const { x, y } = posRef.current;
      const energy = knockEnergyRef.current;

      if (headRef.current) {
        headRef.current.style.transform = `translate3d(${x.toFixed(
          1
        )}px, ${y.toFixed(1)}px, 0)`;
      }

      if (dotRef.current) {
        const baseScale =
          modeRef.current === 'image'
            ? 1.35
            : modeRef.current === 'interactive'
            ? 0.92
            : 1;
        const scale = baseScale + energy * 0.45;
        dotRef.current.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(
          3
        )})`;
      }

      if (ringRef.current) {
        if (energy > 0.02) {
          const progress = 1 - energy;
          const ringScale = 0.7 + progress * 2.2;
          ringRef.current.style.opacity = `${Math.min(1, energy * 0.95).toFixed(
            3
          )}`;
          ringRef.current.style.transform = `translate(-50%, -50%) scale(${ringScale.toFixed(
            3
          )})`;
        } else {
          ringRef.current.style.opacity = '0';
          ringRef.current.style.transform = 'translate(-50%, -50%) scale(0.6)';
        }
      }

      const pts = trailPointsRef.current;
      for (let i = 0; i < pts.length; i += 1) {
        const el = trailElsRef.current[i];
        if (!el) continue;
        const pt = pts[i];
        const distFromHead = Math.hypot(pt.x - x, pt.y - y);
        const fadeRatio = 1 - (i + 1) / (pts.length + 1);
        const activeOpacity =
          reducedMotionRef.current || distFromHead < 1.2
            ? 0
            : Math.min(0.45, fadeRatio * 0.48 * Math.min(1, distFromHead / 8));
        el.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(
          1
        )}px, 0) translate(-50%, -50%)`;
        el.style.opacity = activeOpacity.toFixed(3);
      }
    };

    const startLoop = () => {
      if (rafRef.current !== null) return;
      const tick = () => {
        const trailMoved = reducedMotionRef.current
          ? false
          : stepTrailPoints(
              trailPointsRef.current,
              posRef.current.x,
              posRef.current.y,
              0.42
            );

        knockEnergyRef.current = stepKnockEnergy(knockEnergyRef.current, 0.88);
        renderFrame();

        if (trailMoved || knockEnergyRef.current > 0) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
          setIsKnocking(false);
        }
      };
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const detectContextFromTarget = (
      target: EventTarget | null
    ): { mode: CursorMode; color: string | null } => {
      if (!(target instanceof Element)) return { mode: 'default', color: null };
      const colorEl = target.closest('[data-cursor-color]');
      const customColor = colorEl?.getAttribute('data-cursor-color') ?? null;
      const isOverImage = Boolean(
        target.closest('[data-cursor-image="true"], img, figure')
      );
      const isOverInteractive = Boolean(
        target.closest('a, button, [role="button"], input, textarea, select')
      );
      return {
        mode: resolveCursorMode({ isOverImage, isOverInteractive }),
        color: customColor,
      };
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const nextX = event.clientX;
      const nextY = event.clientY;

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
        for (const pt of trailPointsRef.current) {
          pt.x = nextX;
          pt.y = nextY;
        }
      }

      posRef.current.x = nextX;
      posRef.current.y = nextY;

      const ctx = detectContextFromTarget(event.target);
      if (ctx.mode !== modeRef.current) {
        modeRef.current = ctx.mode;
        setMode(ctx.mode);
      }
      if (ctx.color !== accentOverrideRef.current) {
        accentOverrideRef.current = ctx.color;
        setAccentOverride(ctx.color);
      }

      renderFrame();
      startLoop();
    };

    const handlePointerLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const handleKnock = (event: Event) => {
      const customEvent = event as CustomEvent<CursorKnockDetail>;
      const count = customEvent.detail?.count ?? 1;
      knockEnergyRef.current = Math.min(1, 0.78 + count * 0.1);
      setIsKnocking(true);
      renderFrame();
      startLoop();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener(CURSOR_KNOCK_EVENT, handleKnock);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener(CURSOR_KNOCK_EVENT, handleKnock);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const baseColors = MODE_COLORS[mode];
  const activeDotColor = accentOverride ?? baseColors.dot;
  const activeRingColor = accentOverride ?? baseColors.ring;

  return (
    <div
      aria-hidden="true"
      data-testid="sculptural-cursor"
      data-cursor-mode={mode}
      data-cursor-knock={isKnocking ? 'true' : 'false'}
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Subtle Tapered Color Trail (Pequeña Estela) */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => {
        const size = Math.max(3, 9.5 - i * 0.95);
        return (
          <div
            key={i}
            ref={(el) => {
              trailElsRef.current[i] = el;
            }}
            data-cursor-trail="true"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: activeDotColor,
              opacity: 0,
              transition: 'background-color 220ms ease',
            }}
            className="fixed top-0 left-0 rounded-full will-change-transform"
          />
        );
      })}

      {/* Main Colored Dot + Knock Pulse Ring */}
      <div
        ref={headRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          ref={ringRef}
          style={{
            borderColor: activeRingColor,
            opacity: 0,
            transition: 'border-color 220ms ease',
          }}
          className="absolute top-0 left-0 h-5 w-5 rounded-full border-[1.5px] will-change-transform"
        />
        <div
          ref={dotRef}
          data-testid="cursor-dot"
          style={{
            backgroundColor: activeDotColor,
            transition: 'background-color 220ms ease',
          }}
          className="absolute top-0 left-0 h-[11px] w-[11px] rounded-full will-change-transform"
        />
      </div>
    </div>
  );
}
