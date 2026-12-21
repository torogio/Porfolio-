import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import {
  computeFlipbookProgress,
  DINAMICA_FLIPBOOK_PAGES,
  stepFlipbookSpread,
} from '../utils/dinamicaData';

interface DinamicaFlipbookProps {
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

interface FlipTransition {
  from: number;
  to: number;
  direction: 'next' | 'prev';
}

const FLIP_DURATION_MS = 580;

/**
 * Renders either the left or right half of a house-shaped double-page spread
 * using an exact 200% width image shift so the pitched roof spine splits cleanly at 50%.
 */
function SpreadHalf({
  src,
  alt,
  side,
}: {
  src: string;
  alt: string;
  side: 'left' | 'right';
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        draggable={false}
        referrerPolicy="no-referrer"
        style={{
          width: '200%',
          maxWidth: 'none',
          height: '100%',
          transform: side === 'left' ? 'translateX(0%)' : 'translateX(-50%)',
        }}
        className="block object-contain object-center select-none pointer-events-none"
      />
    </div>
  );
}

/**
 * Stage 4 of Dinámica Constructiva:
 * Interactive 27-spread house-shaped artist book flipbook ("Una casa de globos y una fiesta de ladrillos")
 * featuring true 3D central-spine leaf flipping over the terracotta brick background,
 * clickable left/right halves, keyboard navigation, and direct spread scrubber.
 */
export function DinamicaFlipbook({
  world,
  lang,
  onOpenGallery,
}: DinamicaFlipbookProps) {
  const prefersReducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flip, setFlip] = useState<FlipTransition | null>(null);
  const [flipActive, setFlipActive] = useState(false);
  const timerRef = useRef<number | null>(null);

  const total = DINAMICA_FLIPBOOK_PAGES.length;
  const activeSpread = DINAMICA_FLIPBOOK_PAGES[currentIndex];

  // Preload adjacent spreads so every page turn is instantaneous
  useEffect(() => {
    const preloadIndices = [
      currentIndex - 1,
      currentIndex + 1,
      currentIndex + 2,
    ].filter((idx) => idx >= 0 && idx < total);

    for (const idx of preloadIndices) {
      const img = new Image();
      img.src = DINAMICA_FLIPBOOK_PAGES[idx].src;
    }
  }, [currentIndex, total]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerFlipTo = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(total - 1, targetIndex));
      if (clamped === currentIndex || flip) return;

      if (prefersReducedMotion) {
        setCurrentIndex(clamped);
        return;
      }

      const direction: 'next' | 'prev' =
        clamped > currentIndex ? 'next' : 'prev';
      setFlip({ from: currentIndex, to: clamped, direction });
      setFlipActive(false);

      // Start the 3D CSS transition on the next animation frame
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setFlipActive(true);
        });
      });

      timerRef.current = window.setTimeout(() => {
        setCurrentIndex(clamped);
        setFlip(null);
        setFlipActive(false);
        timerRef.current = null;
      }, FLIP_DURATION_MS);
    },
    [currentIndex, flip, prefersReducedMotion, total]
  );

  const handleNext = useCallback(() => {
    triggerFlipTo(stepFlipbookSpread(currentIndex, 1, total));
  }, [currentIndex, total, triggerFlipTo]);

  const handlePrev = useCallback(() => {
    triggerFlipTo(stepFlipbookSpread(currentIndex, -1, total));
  }, [currentIndex, total, triggerFlipTo]);

  const lightboxItems: LightboxImageItem[] = DINAMICA_FLIPBOOK_PAGES.map(
    (page) => ({
      src: page.src,
      alt: page.alt[lang],
      caption: `${String(page.pageNumber).padStart(2, '0')} / ${total} — ${
        page.label[lang]
      }`,
    })
  );

  // Determine which static left/right spreads sit underneath the flipping leaf
  const leftUnderIndex = flip
    ? flip.direction === 'next'
      ? flip.from
      : flip.to
    : currentIndex;
  const rightUnderIndex = flip
    ? flip.direction === 'next'
      ? flip.to
      : flip.from
    : currentIndex;

  const displayedIndex = flip ? flip.to : currentIndex;
  const displayedSpread = DINAMICA_FLIPBOOK_PAGES[displayedIndex];
  const progressPct = Math.round(
    computeFlipbookProgress(displayedIndex, total) * 100
  );

  return (
    <section
      data-testid="dinamica-flipbook"
      aria-label={
        lang === 'es'
          ? 'Flipbook interactivo — Libro Dinámica Constructiva'
          : 'Interactive flipbook — Dinámica Constructiva Artist Book'
      }
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleNext();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handlePrev();
        }
      }}
      className="mx-auto max-w-[1260px] pb-16 pt-12 outline-none sm:pb-24 sm:pt-16"
    >
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10 flex flex-wrap items-end justify-between gap-6 border border-[#F3D8C5]/50 bg-[#FFF7EE]/95 px-6 py-5 text-[#221108] shadow-[0_24px_60px_-28px_rgba(24,8,2,0.52)] backdrop-blur-md sm:px-8"
      >
        <div>
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            {lang === 'es'
              ? '05 · FLIPBOOK · LIBRO DE ARTISTA'
              : '05 · FLIPBOOK · ARTIST BOOK'}
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight sm:text-4xl">
            {lang === 'es'
              ? 'Una casa de globos y una fiesta de ladrillos'
              : 'A House of Balloons & a Party of Bricks'}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#573A2A]">
            {lang === 'es'
              ? 'Publicación troquelada en silueta de casa (27 pliegos). Hacé clic en los bordes o usá las flechas para pasar las páginas.'
              : 'Die-cut house-shaped publication (27 spreads). Click the left/right edges or use the arrows to turn pages.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenGallery(lightboxItems, displayedIndex)}
          data-cursor-color={world.accent}
          style={{
            backgroundColor: world.accent,
            color: world.accentInk,
          }}
          className="inline-flex min-h-[38px] items-center px-4 font-mono text-[11px] font-bold uppercase tracking-[0.09em] transition-transform hover:-translate-y-0.5 whitespace-nowrap"
        >
          {lang === 'es' ? 'LEER A PANTALLA COMPLETA ↗' : 'READ FULLSCREEN ↗'}
        </button>
      </motion.div>

      {/* 3D House-Shaped Flipbook Stage */}
      <div className="relative mx-auto max-w-[760px]">
        <div
          style={{ perspective: '2200px' }}
          className="relative mx-auto aspect-[1120/820] w-full select-none"
        >
          {/* Ambient book drop shadow */}
          <div
            aria-hidden="true"
            style={{
              filter: 'drop-shadow(0 36px 34px rgba(24, 8, 2, 0.56))',
            }}
            className="relative h-full w-full"
          >
            {/* Static Under-Layer: Left Half */}
            <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
              <SpreadHalf
                src={DINAMICA_FLIPBOOK_PAGES[leftUnderIndex].src}
                alt={DINAMICA_FLIPBOOK_PAGES[leftUnderIndex].alt[lang]}
                side="left"
              />
            </div>

            {/* Static Under-Layer: Right Half */}
            <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden">
              <SpreadHalf
                src={DINAMICA_FLIPBOOK_PAGES[rightUnderIndex].src}
                alt={DINAMICA_FLIPBOOK_PAGES[rightUnderIndex].alt[lang]}
                side="right"
              />
            </div>

            {/* Subtle central fold spine shadow */}
            <div
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(28, 12, 5, 0.14) 47%, rgba(28, 12, 5, 0.24) 50%, rgba(28, 12, 5, 0.12) 53%, transparent 100%)',
              }}
              className="pointer-events-none absolute inset-y-[6%] left-1/2 z-10 w-8 -translate-x-1/2"
            />

            {/* Animated 3D Turning Page Leaf */}
            {flip && flip.direction === 'next' && (
              <div
                data-testid="dinamica-flip-leaf"
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  transform: flipActive ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                  transition: `transform ${FLIP_DURATION_MS}ms cubic-bezier(0.32, 0.72, 0, 1)`,
                }}
                className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 will-change-transform"
              >
                {/* Front Face: Current Right Half */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="absolute inset-0"
                >
                  <SpreadHalf
                    src={DINAMICA_FLIPBOOK_PAGES[flip.from].src}
                    alt={DINAMICA_FLIPBOOK_PAGES[flip.from].alt[lang]}
                    side="right"
                  />
                </div>
                {/* Back Face: Next Left Half */}
                <div
                  style={{
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="absolute inset-0"
                >
                  <SpreadHalf
                    src={DINAMICA_FLIPBOOK_PAGES[flip.to].src}
                    alt={DINAMICA_FLIPBOOK_PAGES[flip.to].alt[lang]}
                    side="left"
                  />
                </div>
              </div>
            )}

            {flip && flip.direction === 'prev' && (
              <div
                data-testid="dinamica-flip-leaf"
                style={{
                  transformOrigin: 'right center',
                  transformStyle: 'preserve-3d',
                  transform: flipActive ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: `transform ${FLIP_DURATION_MS}ms cubic-bezier(0.32, 0.72, 0, 1)`,
                }}
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 will-change-transform"
              >
                {/* Front Face: Current Left Half */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="absolute inset-0"
                >
                  <SpreadHalf
                    src={DINAMICA_FLIPBOOK_PAGES[flip.from].src}
                    alt={DINAMICA_FLIPBOOK_PAGES[flip.from].alt[lang]}
                    side="left"
                  />
                </div>
                {/* Back Face: Previous Right Half */}
                <div
                  style={{
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="absolute inset-0"
                >
                  <SpreadHalf
                    src={DINAMICA_FLIPBOOK_PAGES[flip.to].src}
                    alt={DINAMICA_FLIPBOOK_PAGES[flip.to].alt[lang]}
                    side="right"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Clickable Left & Right Half Hotspots */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0 || Boolean(flip)}
            aria-label={lang === 'es' ? 'Página anterior del libro' : 'Previous book spread'}
            data-cursor-color={world.secondaryAccent}
            className="absolute inset-y-0 left-0 z-30 w-1/2 cursor-pointer bg-transparent disabled:cursor-default focus-visible:outline-2"
          />
          <button
            type="button"
            onClick={handleNext}
            disabled={currentIndex === total - 1 || Boolean(flip)}
            aria-label={lang === 'es' ? 'Página siguiente del libro' : 'Next book spread'}
            data-cursor-color={world.accent}
            className="absolute inset-y-0 right-0 z-30 w-1/2 cursor-pointer bg-transparent disabled:cursor-default focus-visible:outline-2"
          />
        </div>

        {/* Tactile Control & Spread Scrubber Bar */}
        <div className="mt-8 border border-[#F3D8C5]/55 bg-[#FFF7EE]/96 px-5 py-4 text-[#221108] shadow-[0_24px_60px_-28px_rgba(24,8,2,0.58)] backdrop-blur-md sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              data-testid="flipbook-prev"
              onClick={handlePrev}
              disabled={currentIndex === 0 || Boolean(flip)}
              className="inline-flex min-h-[38px] items-center border border-[#D8BFA9] bg-[#FFFFFF] px-4 font-mono text-[11px] font-bold uppercase tracking-[0.09em] text-[#221108] transition-colors hover:bg-[#221108] hover:text-[#FFF7EE] disabled:opacity-40 whitespace-nowrap"
            >
              {lang === 'es' ? '← ANTERIOR' : '← PREVIOUS'}
            </button>

            <div className="text-center">
              <p
                data-testid="flipbook-counter"
                className="font-mono text-xs font-bold uppercase tracking-[0.12em] tabular-nums text-[#9A3F1B]"
              >
                {String(displayedSpread.pageNumber).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')}
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.09em] text-[#573A2A]">
                {displayedSpread.label[lang]}
              </p>
            </div>

            <button
              type="button"
              data-testid="flipbook-next"
              onClick={handleNext}
              disabled={currentIndex === total - 1 || Boolean(flip)}
              style={{
                backgroundColor: world.accent,
                color: world.accentInk,
              }}
              className="inline-flex min-h-[38px] items-center px-4 font-mono text-[11px] font-bold uppercase tracking-[0.09em] transition-transform hover:-translate-y-0.5 disabled:opacity-40 whitespace-nowrap"
            >
              {lang === 'es' ? 'SIGUIENTE →' : 'NEXT →'}
            </button>
          </div>

          {/* Interactive 27-Spread Scrubber */}
          <div className="mt-4 flex items-center gap-3">
            <label
              htmlFor="dinamica-flipbook-range"
              className="sr-only"
            >
              {lang === 'es'
                ? 'Seleccionar pliego del flipbook'
                : 'Select flipbook spread'}
            </label>
            <input
              id="dinamica-flipbook-range"
              type="range"
              min={0}
              max={total - 1}
              value={displayedIndex}
              onChange={(e) => {
                const target = Number(e.target.value);
                if (!flip) {
                  setCurrentIndex(target);
                }
              }}
              style={{ accentColor: world.accent }}
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-none bg-[#E6D3C1]"
            />
            <span className="font-mono text-[10px] font-semibold tabular-nums text-[#6B4834]">
              {progressPct}%
            </span>
          </div>

          {/* Quick-jump spread markers */}
          <div className="mt-3 hidden items-center justify-between gap-1 sm:flex">
            {DINAMICA_FLIPBOOK_PAGES.map((page, idx) => {
              const isCurrent = idx === displayedIndex;
              return (
                <button
                  key={page.pageNumber}
                  type="button"
                  onClick={() => triggerFlipTo(idx)}
                  aria-label={`${lang === 'es' ? 'Ir al pliego' : 'Go to spread'} ${page.pageNumber}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  style={{
                    backgroundColor: isCurrent ? world.accent : '#E4CFC0',
                  }}
                  className={`h-2 flex-1 transition-all duration-200 hover:bg-[#9A3F1B] ${
                    isCurrent ? 'scale-y-150' : ''
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Credits Footer */}
      <div className="mt-10 border border-[#F3D8C5]/40 bg-[#FFF7EE]/90 px-6 py-4 text-center font-mono text-[11px] uppercase tracking-[0.09em] text-[#573A2A] backdrop-blur-sm">
        {lang === 'es'
          ? 'Tobías Ezequiel Ambrogio & Juan José Pacaje — UBA FADU · Cátedra Kweitel — 2024'
          : 'Tobías Ezequiel Ambrogio & Juan José Pacaje — UBA FADU · Cátedra Kweitel — 2024'}
      </div>

      {/* Screen-reader live announcement of active spread */}
      <span className="sr-only" aria-live="polite">
        {activeSpread.label[lang]}
      </span>
    </section>
  );
}
