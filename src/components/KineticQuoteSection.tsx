import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  SIGNATURE_QUOTES,
  UI_COPY,
  type Language,
} from '../data/i18n';
import {
  applyCursorCollision,
  createLetterBody,
  formatQuoteCounter,
  isLetterSettled,
  stepLetterBody,
  stepQuoteIndex,
  type GravityBounds,
  type LetterBody,
} from '../utils/letterPhysics';
import {
  CURSOR_KNOCK_EVENT,
  type CursorKnockDetail,
} from '../utils/customCursor';

interface KineticQuoteSectionProps {
  lang: Language;
}

interface WordToken {
  word: string;
  letters: Array<{ char: string; globalIndex: number }>;
}

interface RestMetric {
  centerX: number;
  centerY: number;
  halfW: number;
  halfH: number;
}

const QUOTE_THEMES = [
  {
    bg: '#FFF2EA',
    border: '#F2C5AE',
    accent: '#E6392E',
    introColor: '#244CE6',
  },
  {
    bg: '#EEFAF3',
    border: '#B8E5CE',
    accent: '#139A63',
    introColor: '#D92B8A',
  },
  {
    bg: '#FFF8E5',
    border: '#F1D996',
    accent: '#244CE6',
    introColor: '#E6392E',
  },
] as const;

const FALLEN_LETTER_PALETTE = [
  '#E6392E',
  '#244CE6',
  '#139A63',
  '#D92B8A',
  '#E08A00',
] as const;

export function KineticQuoteSection({ lang }: KineticQuoteSectionProps) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [hasFallenLetters, setHasFallenLetters] = useState(false);

  const copy = UI_COPY[lang].home;
  const activeQuote = SIGNATURE_QUOTES[quoteIndex];
  const theme = QUOTE_THEMES[quoteIndex % QUOTE_THEMES.length];
  const quoteIntro = activeQuote.intro[lang];
  const quoteMain = activeQuote.main[lang];
  const quoteNote = activeQuote.note[lang];
  const counterLabel = formatQuoteCounter(quoteIndex, SIGNATURE_QUOTES.length);

  const wordTokens = useMemo<WordToken[]>(() => {
    const words = quoteMain.split(' ');
    let idx = 0;
    return words.map((word) => {
      const letters = Array.from(word).map((char) => {
        const current = idx;
        idx += 1;
        return { char, globalIndex: current };
      });
      return { word, letters };
    });
  }, [quoteMain]);

  const totalLetters = useMemo(
    () => wordTokens.reduce((sum, token) => sum + token.letters.length, 0),
    [wordTokens]
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const blockquoteRef = useRef<HTMLQuoteElement | null>(null);
  const letterElsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const bodiesRef = useRef<LetterBody[]>([]);
  const metricsRef = useRef<RestMetric[]>([]);
  const stageSizeRef = useRef<{ width: number; height: number }>({
    width: 1200,
    height: 340,
  });
  const lastCursorRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const rafRef = useRef<number | null>(null);
  const prefersReducedMotionRef = useRef(false);

  const measureMetrics = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const stageRect = stage.getBoundingClientRect();
    stageSizeRef.current = { width: stageRect.width, height: stageRect.height };

    const metrics: RestMetric[] = [];
    for (let i = 0; i < totalLetters; i += 1) {
      const el = letterElsRef.current[i];
      if (!el) {
        metrics.push({ centerX: 0, centerY: 0, halfW: 16, halfH: 28 });
        continue;
      }
      const body = bodiesRef.current[i];
      const bx = body ? body.x : 0;
      const by = body ? body.y : 0;
      const rect = el.getBoundingClientRect();
      metrics.push({
        centerX: rect.left - stageRect.left + rect.width / 2 - bx,
        centerY: rect.top - stageRect.top + rect.height / 2 - by,
        halfW: Math.max(10, rect.width / 2),
        halfH: Math.max(16, rect.height / 2),
      });
    }
    metricsRef.current = metrics;
  }, [totalLetters]);

  const getBoundsForLetter = useCallback((index: number): GravityBounds => {
    const metric = metricsRef.current[index];
    const { width, height } = stageSizeRef.current;
    if (!metric) {
      return { minX: -400, maxX: 400, floorY: 140 };
    }
    const bottomPadding = 16;
    const sidePadding = 10;
    const effectiveHalfH = metric.halfH * 1.05;
    return {
      minX: sidePadding + metric.halfW - metric.centerX,
      maxX: width - sidePadding - metric.halfW - metric.centerX,
      floorY: Math.max(0, height - bottomPadding - effectiveHalfH - metric.centerY),
    };
  }, []);

  const resetLetters = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    bodiesRef.current = Array.from({ length: totalLetters }, () =>
      createLetterBody()
    );
    lastCursorRef.current = null;
    setHasFallenLetters(false);

    for (let i = 0; i < totalLetters; i += 1) {
      const el = letterElsRef.current[i];
      if (el) {
        el.style.transform = '';
        el.style.color = '';
      }
    }
    window.requestAnimationFrame(() => measureMetrics());
  }, [totalLetters, measureMetrics]);

  // Reset when phrase or language changes & keep metrics synced after webfont load or resize
  useEffect(() => {
    prefersReducedMotionRef.current =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    letterElsRef.current.length = totalLetters;
    resetLetters();

    let cancelled = false;
    const handleResize = () => measureMetrics();
    window.addEventListener('resize', handleResize);

    let resizeObserver: ResizeObserver | null = null;
    if (stageRef.current && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (!cancelled) measureMetrics();
      });
      resizeObserver.observe(stageRef.current);
    }

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureMetrics();
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [quoteIndex, lang, totalLetters, resetLetters, measureMetrics]);

  // Auto-reset letters automatically whenever the falling phrase leaves the viewport
  useEffect(() => {
    const node = blockquoteRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            const anyFallen = bodiesRef.current.some((body) => body.fallen);
            if (anyFallen) {
              resetLetters();
            }
          }
        }
      },
      { threshold: 0 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [resetLetters]);

  const startAnimationLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const bodies = bodiesRef.current;
      let anyMoving = false;

      for (let i = 0; i < bodies.length; i += 1) {
        const body = bodies[i];
        if (!body || !body.fallen) continue;

        const bounds = getBoundsForLetter(i);
        stepLetterBody(body, bounds);

        const el = letterElsRef.current[i];
        if (el) {
          el.style.transform = `translate3d(${body.x.toFixed(2)}px, ${body.y.toFixed(
            2
          )}px, 0) rotate(${body.rot.toFixed(2)}deg)`;
        }

        if (!isLetterSettled(body, bounds)) {
          anyMoving = true;
        }
      }

      if (anyMoving) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [getBoundsForLetter]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotionRef.current) return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const anyFallenAlready = bodiesRef.current.some((b) => b.fallen);
    if (
      !anyFallenAlready ||
      metricsRef.current.length !== totalLetters ||
      Math.abs(rect.height - stageSizeRef.current.height) > 1 ||
      Math.abs(rect.width - stageSizeRef.current.width) > 1
    ) {
      measureMetrics();
    }

    const cursorX = event.clientX - rect.left;
    const cursorY = event.clientY - rect.top;
    const now = performance.now();

    let vx = 0;
    let vy = 0;
    if (lastCursorRef.current) {
      const dt = Math.max(8, now - lastCursorRef.current.time);
      const normScale = 16 / dt;
      vx = (cursorX - lastCursorRef.current.x) * normScale;
      vy = (cursorY - lastCursorRef.current.y) * normScale;
    }
    lastCursorRef.current = { x: cursorX, y: cursorY, time: now };

    const bodies = bodiesRef.current;
    const metrics = metricsRef.current;
    let knockCount = 0;

    for (let i = 0; i < bodies.length; i += 1) {
      const metric = metrics[i];
      if (!metric) continue;
      if (
        applyCursorCollision(
          bodies[i],
          metric.centerX,
          metric.centerY,
          cursorX,
          cursorY,
          vx,
          vy
        )
      ) {
        knockCount += 1;
        const el = letterElsRef.current[i];
        if (el) {
          el.style.color =
            FALLEN_LETTER_PALETTE[i % FALLEN_LETTER_PALETTE.length];
        }
      }
    }

    if (knockCount > 0) {
      if (!hasFallenLetters) {
        setHasFallenLetters(true);
      }
      window.dispatchEvent(
        new CustomEvent<CursorKnockDetail>(CURSOR_KNOCK_EVENT, {
          detail: { vx, vy, count: knockCount },
        })
      );
      startAnimationLoop();
    }
  };

  const handlePointerLeave = () => {
    lastCursorRef.current = null;
  };

  const handlePrev = () => {
    setQuoteIndex((prev) => stepQuoteIndex(prev, -1, SIGNATURE_QUOTES.length));
  };

  const handleNext = () => {
    setQuoteIndex((prev) => stepQuoteIndex(prev, 1, SIGNATURE_QUOTES.length));
  };

  return (
    <section
      aria-label={copy.quoteSectionAria}
      data-testid="kinetic-quote-section"
      style={{
        backgroundColor: theme.bg,
        borderColor: theme.border,
      }}
      className="mt-6 border px-6 pt-7 pb-5 transition-colors duration-300 sm:px-10 sm:pt-9 sm:pb-7"
    >
      {/* Top Row: Colorful Counter in Upper-Left (1/3, 2/3, 3/3) + Minimal Arrow-Only Controls */}
      <div className="flex items-center justify-between gap-4">
        <div
          data-testid="quote-counter"
          style={{
            backgroundColor: theme.accent,
            color: '#FFFFFF',
          }}
          className="px-2.5 py-1 font-mono text-xs font-semibold tracking-[0.1em] tabular-nums transition-colors duration-300"
        >
          {counterLabel}
        </div>

        <div className="flex items-center gap-1.5">
          {hasFallenLetters && (
            <button
              type="button"
              onClick={resetLetters}
              aria-label={copy.quoteResetAria}
              data-cursor-color={theme.accent}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-[#141413]/15 bg-[#FFFFFF]/80 font-mono text-sm text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FFFFFF]"
            >
              ↺
            </button>
          )}
          <button
            type="button"
            onClick={handlePrev}
            aria-label={copy.quotePrevAria}
            data-cursor-color={theme.accent}
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-[#141413]/15 bg-[#FFFFFF]/80 font-mono text-base text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FFFFFF]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={copy.quoteNextAria}
            data-cursor-color={theme.accent}
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-[#141413]/15 bg-[#FFFFFF]/80 font-mono text-base text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FFFFFF]"
          >
            →
          </button>
        </div>
      </div>

      {/* Compact Gravity Drop Typographic Stage */}
      <div
        ref={stageRef}
        data-testid="kinetic-quote-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex min-h-[310px] flex-col justify-start overflow-hidden pt-6 pb-28 sm:min-h-[360px] sm:pt-8 sm:pb-32"
      >
        {/* Static Smaller Introductory Lead-In (never falls) */}
        <p
          data-testid="quote-intro"
          style={{ color: theme.introColor }}
          className="mb-3 max-w-xl font-sans text-sm font-semibold tracking-[0.02em] sm:mb-4 sm:text-base"
        >
          {quoteIntro}
        </p>

        {/* Larger Main Falling Statement */}
        <blockquote
          ref={blockquoteRef}
          aria-label={`${quoteIntro} ${quoteMain}`}
          className="max-w-[1220px] select-none font-display text-[clamp(2.85rem,7.2vw,6.6rem)] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[#141413]"
        >
          <span className="flex flex-wrap gap-x-[0.24em] gap-y-[0.05em]">
            {wordTokens.map((token, wordIdx) => (
              <span
                key={`${activeQuote.id}-${lang}-w-${wordIdx}`}
                className="inline-flex whitespace-nowrap"
              >
                {token.letters.map(({ char, globalIndex }) => (
                  <span
                    key={`${activeQuote.id}-${lang}-c-${globalIndex}`}
                    ref={(el) => {
                      letterElsRef.current[globalIndex] = el;
                    }}
                    data-kinetic-letter="true"
                    className="inline-block transition-colors duration-200 will-change-transform"
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </blockquote>
      </div>

      {/* Quiet Bottom Hairline Note */}
      <div
        style={{ borderColor: theme.border }}
        className="border-t pt-3.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#57534C]"
      >
        <span>{quoteNote}</span>
      </div>
    </section>
  );
}
