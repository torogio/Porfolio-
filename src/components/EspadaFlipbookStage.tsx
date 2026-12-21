import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  RotateCcw,
} from 'lucide-react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import {
  ESPADA_BOOK_PAGE_COUNT,
  ESPADA_BOOK_PDF_URL,
  ESPADA_BOOK_SPREADS,
  clampEspadaSpreadIndex,
  formatEspadaSpreadLabel,
  getEspadaBookPageSrc,
} from '../utils/espadaData';

interface EspadaFlipbookStageProps {
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

interface TurnAnimationState {
  direction: 'next' | 'prev';
  fromIndex: number;
  toIndex: number;
}

const TURN_DURATION_MS = 520;

/**
 * Stage 5 of SIEMPRE QUISE UNA ESPADA:
 * Tactile physical square artist-book flipbook built from the 46-page PDF:
 * - Hardcover linen-board overhang framing the open signatures
 * - Multi-sheet striated paper page-block edges dynamically shifting left/right
 * - Authentic paper-tooth cotton grain & convex page-arch studio lighting
 * - Deep stitched binding gutter crease, corner curl sheen, and 3D lit page turns
 */
export function EspadaFlipbookStage({
  world,
  lang,
  onOpenGallery,
}: EspadaFlipbookStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [turnAnim, setTurnAnim] = useState<TurnAnimationState | null>(null);
  const timerRef = useRef<number | null>(null);

  const maxSpreadIndex = ESPADA_BOOK_SPREADS.length - 1;
  const activeSpread = ESPADA_BOOK_SPREADS[spreadIndex];

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Preload neighbor spread images for instant page turns
  useEffect(() => {
    const indicesToPreload = [
      spreadIndex - 1,
      spreadIndex + 1,
      spreadIndex + 2,
    ].filter((idx) => idx >= 0 && idx <= maxSpreadIndex);

    for (const idx of indicesToPreload) {
      const spread = ESPADA_BOOK_SPREADS[idx];
      if (spread.left) {
        const img = new Image();
        img.src = spread.left.src;
      }
      if (spread.right) {
        const img = new Image();
        img.src = spread.right.src;
      }
    }
  }, [spreadIndex, maxSpreadIndex]);

  const goToSpread = useCallback(
    (targetRaw: number, animated = true) => {
      const target = clampEspadaSpreadIndex(targetRaw);
      if (target === spreadIndex) return;

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      const isSingleStep = Math.abs(target - spreadIndex) === 1;
      if (!animated || prefersReducedMotion || !isSingleStep) {
        setTurnAnim(null);
        setSpreadIndex(target);
        return;
      }

      const direction: 'next' | 'prev' = target > spreadIndex ? 'next' : 'prev';
      setTurnAnim({ direction, fromIndex: spreadIndex, toIndex: target });

      timerRef.current = window.setTimeout(() => {
        setSpreadIndex(target);
        setTurnAnim(null);
        timerRef.current = null;
      }, TURN_DURATION_MS);
    },
    [spreadIndex, prefersReducedMotion],
  );

  const handleNext = useCallback(() => {
    goToSpread(spreadIndex + 1, true);
  }, [goToSpread, spreadIndex]);

  const handlePrev = useCallback(() => {
    goToSpread(spreadIndex - 1, true);
  }, [goToSpread, spreadIndex]);

  const allPageLightboxItems = useMemo<LightboxImageItem[]>(() => {
    const items: LightboxImageItem[] = [];
    for (let p = 1; p <= ESPADA_BOOK_PAGE_COUNT; p += 1) {
      const numLabel = String(p).padStart(2, '0');
      items.push({
        src: getEspadaBookPageSrc(p),
        alt:
          lang === 'es'
            ? `Siempre quise una espada — página ${numLabel} de ${ESPADA_BOOK_PAGE_COUNT}`
            : `I Always Wanted a Sword — page ${numLabel} of ${ESPADA_BOOK_PAGE_COUNT}`,
        caption:
          lang === 'es'
            ? `LIBRO DE ARTISTA · PÁGINA ${numLabel} / ${ESPADA_BOOK_PAGE_COUNT}`
            : `ARTIST BOOK · PAGE ${numLabel} / ${ESPADA_BOOK_PAGE_COUNT}`,
      });
    }
    return items;
  }, [lang]);

  const openCurrentInLightbox = (preferredSide: 'left' | 'right' = 'right') => {
    const chosenPage =
      preferredSide === 'left'
        ? (activeSpread.left ?? activeSpread.right)
        : (activeSpread.right ?? activeSpread.left);
    const pageIndex = Math.max(0, (chosenPage?.pageNumber ?? 1) - 1);
    onOpenGallery(allPageLightboxItems, pageIndex);
  };

  const displayFromSpread = turnAnim
    ? ESPADA_BOOK_SPREADS[turnAnim.fromIndex]
    : activeSpread;
  const displayToSpread = turnAnim
    ? ESPADA_BOOK_SPREADS[turnAnim.toIndex]
    : activeSpread;

  const baseLeftPage = turnAnim
    ? turnAnim.direction === 'next'
      ? displayFromSpread.left
      : displayToSpread.left
    : activeSpread.left;

  const baseRightPage = turnAnim
    ? turnAnim.direction === 'next'
      ? displayToSpread.right
      : displayFromSpread.right
    : activeSpread.right;

  const leafFrontPage = turnAnim
    ? turnAnim.direction === 'next'
      ? displayFromSpread.right
      : displayToSpread.right
    : null;

  const leafBackPage = turnAnim
    ? turnAnim.direction === 'next'
      ? displayToSpread.left
      : displayFromSpread.left
    : null;

  const isRestingFrontCover = !turnAnim && spreadIndex === 0;
  const isRestingBackCover = !turnAnim && spreadIndex === maxSpreadIndex;
  const isOpenDoubleSpread = Boolean(baseLeftPage && baseRightPage);

  // Physical page-stack thickness (px) shifting dynamically as sheets turn from right -> left
  const effectiveIndex = turnAnim ? turnAnim.toIndex : spreadIndex;
  const leftStackPx = baseLeftPage
    ? Math.max(3, Math.round((effectiveIndex / maxSpreadIndex) * 14))
    : 0;
  const rightStackPx = baseRightPage
    ? Math.max(3, Math.round(((maxSpreadIndex - effectiveIndex) / maxSpreadIndex) * 14))
    : 0;

  const labelSpreadIndex = turnAnim ? turnAnim.toIndex : spreadIndex;
  const labelSpread = ESPADA_BOOK_SPREADS[labelSpreadIndex];

  return (
    <section
      data-testid="espada-flipbook-stage"
      data-spread-index={String(spreadIndex)}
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
      aria-label={
        lang === 'es'
          ? 'Libro de artista interactivo — Siempre quise una espada'
          : 'Interactive artist book flipbook — I Always Wanted a Sword'
      }
      className="mx-auto max-w-[1320px] pt-4 pb-10 outline-none sm:pt-6 sm:pb-14"
    >
      {/* Hidden SVG paper-grain texture definition used across the open book pages */}
      <svg aria-hidden="true" className="sr-only h-0 w-0">
        <defs>
          <filter id="espada-paper-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>

      {/* Editorial Section Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#CEC6BA] pb-4 text-[#1F1610]">
        <div>
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
          >
            {lang === 'es'
              ? '05 · LIBRO DE ARTISTA — EDICIÓN COMPLETA'
              : '05 · ARTIST BOOK — COMPLETE EDITION'}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-[0.95] tracking-tight sm:text-4xl">
            {lang === 'es'
              ? 'Siempre quise una espada'
              : 'I Always Wanted a Sword'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="espada-flipbook-zoom"
            onClick={() => openCurrentInLightbox('right')}
            className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#C8BFB2] bg-[#FFFDF9]/95 px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#1F1610] transition-colors hover:bg-[#EFEAE1]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            {lang === 'es' ? 'AMPLIAR' : 'ZOOM'}
          </button>

          <a
            href={ESPADA_BOOK_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#C8BFB2] bg-[#FFFDF9]/95 px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#1F1610] transition-colors hover:bg-[#EFEAE1]"
          >
            <span>PDF</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* =====================================================================
          PHYSICAL ARTIST-BOOK READING TABLE & 3D FLIPBOOK STAGE
         ===================================================================== */}
      <div
        data-testid="espada-flipbook-table"
        className="relative mx-auto flex flex-col items-center border border-[#CFC7B9]/90 px-4 py-7 sm:px-8 sm:py-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(246, 242, 234, 0.94) 0%, rgba(226, 220, 210, 0.9) 100%)',
        }}
      >
        <div
          className="relative w-full max-w-[960px] overflow-visible py-2 sm:py-4"
          style={{ perspective: '2400px' }}
        >
          {/* Animated centering wrapper: centers single cover cleanly when closed */}
          <div
            className="relative mx-auto aspect-[2/1] w-full transition-transform duration-500 ease-out"
            style={{
              transformStyle: 'preserve-3d',
              transform: isRestingFrontCover
                ? 'translateX(-25%)'
                : isRestingBackCover
                  ? 'translateX(25%)'
                  : 'translateX(0%)',
            }}
          >
            {/* Deep grounded studio table contact shadow + spine resting shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 top-2 transition-all duration-500"
              style={{
                left: baseLeftPage ? '-1.4%' : '49.2%',
                right: baseRightPage ? '-1.4%' : '49.2%',
                borderRadius: '4px',
                boxShadow:
                  '0 32px 58px -18px rgba(24, 19, 14, 0.44), 0 14px 24px -12px rgba(24, 19, 14, 0.28), 0 4px 10px -4px rgba(24, 19, 14, 0.2)',
              }}
            />

            {/* HARDCOVER BOARD OVERHANG (peeking subtly around the open/closed page block) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-[6px] transition-all duration-500"
              style={{
                left: baseLeftPage ? `-${Math.max(8, leftStackPx + 5)}px` : 'calc(50% - 4px)',
                right: baseRightPage ? `-${Math.max(8, rightStackPx + 5)}px` : 'calc(50% - 4px)',
                borderRadius: '3px',
                background:
                  'linear-gradient(180deg, #4B453E 0%, #36312B 50%, #2C2722 100%)',
                boxShadow:
                  'inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -1px 0 rgba(0,0,0,0.45)',
              }}
            >
              {/* Recessed spine channel in the hardcover board */}
              {isOpenDoubleSpread && (
                <div
                  className="absolute inset-y-0 left-1/2 w-[18px] -translate-x-1/2"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(16,12,8,0.5) 0%, rgba(72,66,58,0.28) 50%, rgba(16,12,8,0.5) 100%)',
                  }}
                />
              )}
            </div>

            {/* LEFT PAGE-BLOCK STACK EDGE (Striated physical paper leaves) */}
            {baseLeftPage && leftStackPx > 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-[2px]"
                style={{
                  left: `-${leftStackPx}px`,
                  width: `${leftStackPx}px`,
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #ECE7DC 0px, #CFC8BB 1px, #F7F4EC 2px)',
                  borderTop: '1px solid #C8C0B2',
                  borderBottom: '1px solid #B5ADA0',
                  borderLeft: '1px solid #BDB5A7',
                  boxShadow:
                    'inset 2px 0 4px rgba(24,18,12,0.16), inset -2px 0 3px rgba(24,18,12,0.12)',
                }}
              />
            )}

            {/* RIGHT PAGE-BLOCK STACK EDGE (Striated physical paper leaves) */}
            {baseRightPage && rightStackPx > 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-[2px]"
                style={{
                  right: `-${rightStackPx}px`,
                  width: `${rightStackPx}px`,
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #F7F4EC 0px, #CFC8BB 1px, #ECE7DC 2px)',
                  borderTop: '1px solid #C8C0B2',
                  borderBottom: '1px solid #B5ADA0',
                  borderRight: '1px solid #BDB5A7',
                  boxShadow:
                    'inset -2px 0 4px rgba(24,18,12,0.16), inset 2px 0 3px rgba(24,18,12,0.12)',
                }}
              />
            )}

            {/* LEFT PAGE SLOT */}
            <div className="absolute inset-y-0 left-0 w-1/2">
              {baseLeftPage && (
                <button
                  type="button"
                  data-testid="espada-flipbook-left-page"
                  onClick={handlePrev}
                  disabled={spreadIndex === 0}
                  data-cursor-color={world.accent}
                  aria-label={
                    lang === 'es'
                      ? `Página ${baseLeftPage.pageNumber} — volver a la página anterior`
                      : `Page ${baseLeftPage.pageNumber} — go to previous spread`
                  }
                  className="group relative block h-full w-full overflow-hidden border-y border-l border-[#D5CEC2] bg-[#FBF9F4] text-left focus-visible:outline-2"
                >
                  <img
                    src={baseLeftPage.src}
                    alt={
                      lang === 'es'
                        ? `Libro Siempre quise una espada — página ${baseLeftPage.pageNumber}`
                        : `I Always Wanted a Sword book — page ${baseLeftPage.pageNumber}`
                    }
                    draggable={false}
                    className="h-full w-full object-cover select-none"
                  />

                  {/* Subtle cotton paper fiber grain overlay */}
                  <span
                    aria-hidden="true"
                    style={{ filter: 'url(#espada-paper-grain)' }}
                    className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
                  />

                  {/* Realistic convex page-arch lighting + deep center binding gutter shadow */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: isOpenDoubleSpread
                        ? 'linear-gradient(90deg, rgba(28,22,16,0.08) 0%, rgba(255,253,248,0.05) 14%, rgba(255,253,248,0.22) 74%, rgba(24,18,12,0.09) 88%, rgba(20,15,10,0.24) 95.5%, rgba(16,12,8,0.42) 100%)'
                        : 'linear-gradient(90deg, rgba(28,22,16,0.08) 0%, transparent 12%, transparent 94%, rgba(16,12,8,0.22) 100%)',
                    }}
                  />

                  {/* Tactile corner curl sheen on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-12 w-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        'linear-gradient(45deg, rgba(28,22,16,0.18) 0%, rgba(255,253,248,0.68) 46%, transparent 56%)',
                    }}
                  />

                  {/* Subtle corner turn hint on hover */}
                  <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1 border border-white/60 bg-[#1F1610]/74 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.11em] text-[#FFFDF9] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <ChevronLeft className="h-2.5 w-2.5" aria-hidden="true" />
                    {String(baseLeftPage.pageNumber).padStart(2, '0')}
                  </span>
                </button>
              )}
            </div>

            {/* RIGHT PAGE SLOT */}
            <div className="absolute inset-y-0 right-0 w-1/2">
              {baseRightPage && (
                <button
                  type="button"
                  data-testid="espada-flipbook-right-page"
                  onClick={handleNext}
                  disabled={spreadIndex === maxSpreadIndex}
                  data-cursor-color={world.accent}
                  aria-label={
                    lang === 'es'
                      ? `Página ${baseRightPage.pageNumber} — pasar a la página siguiente`
                      : `Page ${baseRightPage.pageNumber} — turn to next spread`
                  }
                  className="group relative block h-full w-full overflow-hidden border-y border-r border-[#D5CEC2] bg-[#FBF9F4] text-left focus-visible:outline-2"
                >
                  <img
                    src={baseRightPage.src}
                    alt={
                      lang === 'es'
                        ? `Libro Siempre quise una espada — página ${baseRightPage.pageNumber}`
                        : `I Always Wanted a Sword book — page ${baseRightPage.pageNumber}`
                    }
                    draggable={false}
                    className="h-full w-full object-cover select-none"
                  />

                  {/* Subtle cotton paper fiber grain overlay */}
                  <span
                    aria-hidden="true"
                    style={{ filter: 'url(#espada-paper-grain)' }}
                    className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
                  />

                  {/* Realistic convex page-arch lighting + deep center binding gutter shadow */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: isOpenDoubleSpread
                        ? 'linear-gradient(270deg, rgba(28,22,16,0.08) 0%, rgba(255,253,248,0.05) 14%, rgba(255,253,248,0.22) 74%, rgba(24,18,12,0.09) 88%, rgba(20,15,10,0.22) 95.5%, rgba(16,12,8,0.38) 100%)'
                        : 'linear-gradient(90deg, rgba(16,12,8,0.26) 0%, rgba(255,255,255,0.22) 2.5%, rgba(16,12,8,0.08) 4.5%, transparent 14%, rgba(28,22,16,0.07) 100%)',
                    }}
                  />

                  {/* Tactile corner curl sheen on hover */}
                  {!isRestingFrontCover && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 right-0 h-12 w-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          'linear-gradient(315deg, rgba(28,22,16,0.18) 0%, rgba(255,253,248,0.68) 46%, transparent 56%)',
                      }}
                    />
                  )}

                  {/* Opening prompt badge only on resting Front Cover */}
                  {isRestingFrontCover ? (
                    <span className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 border border-white/70 bg-[#1F1610]/82 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FFFDF9] transition-transform duration-200 group-hover:translate-x-0.5">
                      {lang === 'es' ? 'ABRIR LIBRO' : 'OPEN BOOK'}
                      <ChevronRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  ) : (
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 border border-white/60 bg-[#1F1610]/74 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.11em] text-[#FFFDF9] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      {String(baseRightPage.pageNumber).padStart(2, '0')}
                      <ChevronRight className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  )}
                </button>
              )}
            </div>

            {/* Subtle top & bottom stitched binding spine V-notches when open */}
            {isOpenDoubleSpread && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-0 z-20 h-4 w-[3px] -translate-x-1/2 bg-gradient-to-b from-[#2A241E]/55 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-1/2 z-20 h-4 w-[3px] -translate-x-1/2 bg-gradient-to-t from-[#2A241E]/55 to-transparent"
                />
              </>
            )}

            {/* 3D ANIMATED TURNING LEAF WITH DYNAMIC LIGHTING & CAST SHADOW */}
            {turnAnim && (
              <>
                {/* Soft moving cast shadow falling onto underlying spread during turn */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.32, 0] }}
                  transition={{ duration: TURN_DURATION_MS / 1000, ease: 'easeInOut' }}
                  className={`pointer-events-none absolute inset-y-0 z-20 w-1/2 ${
                    turnAnim.direction === 'next' ? 'left-0' : 'right-0'
                  }`}
                  style={{
                    background:
                      turnAnim.direction === 'next'
                        ? 'linear-gradient(to left, rgba(16,12,8,0.45), transparent 65%)'
                        : 'linear-gradient(to right, rgba(16,12,8,0.45), transparent 65%)',
                  }}
                />

                <motion.div
                  key={`${turnAnim.direction}-${turnAnim.fromIndex}-${turnAnim.toIndex}`}
                  aria-hidden="true"
                  initial={{
                    rotateY: turnAnim.direction === 'next' ? 0 : -180,
                  }}
                  animate={{
                    rotateY: turnAnim.direction === 'next' ? -180 : 0,
                  }}
                  transition={{
                    duration: TURN_DURATION_MS / 1000,
                    ease: [0.34, 0.08, 0.22, 1],
                  }}
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                  }}
                  className="pointer-events-none absolute inset-y-0 right-0 z-30 w-1/2"
                >
                  {/* Front Face of Turning Leaf */}
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className="absolute inset-0 overflow-hidden border border-l-0 border-[#CFC8BC] bg-[#FBF9F4] shadow-[10px_0_24px_-8px_rgba(20,16,12,0.34)]"
                  >
                    {leafFrontPage && (
                      <img
                        src={leafFrontPage.src}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(18,14,10,0.28) 0%, rgba(255,253,248,0.24) 22%, transparent 58%, rgba(24,18,12,0.12) 100%)',
                      }}
                    />
                  </div>

                  {/* Back Face of Turning Leaf */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="absolute inset-0 overflow-hidden border border-r-0 border-[#CFC8BC] bg-[#FBF9F4] shadow-[-10px_0_24px_-8px_rgba(20,16,12,0.34)]"
                  >
                    {leafBackPage && (
                      <img
                        src={leafBackPage.src}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(270deg, rgba(18,14,10,0.28) 0%, rgba(255,253,248,0.24) 22%, transparent 58%, rgba(24,18,12,0.12) 100%)',
                      }}
                    />
                  </div>
                </motion.div>
              </>
            )}
          </div>
        </div>

        {/* ===================================================================
            MINIMAL EDITORIAL FLIPBOOK CONTROL BAR
           =================================================================== */}
        <div className="mt-6 flex w-full max-w-[960px] flex-col gap-3 border border-[#CFC8BC] bg-[#FFFDF9]/96 px-4 py-3 shadow-[0_12px_26px_-22px_rgba(24,20,16,0.25)] sm:flex-row sm:items-center sm:justify-between sm:px-5">
          {/* Prev / Reset buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="espada-flipbook-prev"
              onClick={handlePrev}
              disabled={spreadIndex === 0}
              aria-label={lang === 'es' ? 'Pliego anterior' : 'Previous spread'}
              className="inline-flex min-h-[34px] items-center gap-1 border border-[#CFC8BC] bg-[#FAF7F2] px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#1F1610] transition-colors hover:bg-[#EFEAE1] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'es' ? 'ANTERIOR' : 'PREV'}</span>
            </button>

            {spreadIndex > 0 && (
              <button
                type="button"
                onClick={() => goToSpread(0, false)}
                aria-label={lang === 'es' ? 'Volver a portada' : 'Return to cover'}
                className="inline-flex min-h-[34px] items-center justify-center border border-[#CFC8BC] bg-[#FAF7F2] px-2.5 text-[#584F46] transition-colors hover:bg-[#EFEAE1] hover:text-[#1F1610]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Center Spread Scrubber & Current Title */}
          <div className="flex flex-1 flex-col items-center gap-1.5 sm:px-4">
            <div className="flex flex-wrap items-center justify-center gap-2 text-center">
              <span
                data-testid="espada-flipbook-indicator"
                style={{ color: world.accentText }}
                className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] tabular-nums"
              >
                {formatEspadaSpreadLabel(labelSpreadIndex, lang)}
              </span>
              <span aria-hidden="true" className="text-[#C2B7A8]">
                ·
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#4E453D]">
                {labelSpread.title[lang]}
              </span>
            </div>

            <input
              type="range"
              data-testid="espada-flipbook-scrubber"
              min={0}
              max={maxSpreadIndex}
              step={1}
              value={labelSpreadIndex}
              onChange={(e) => goToSpread(Number(e.target.value), false)}
              aria-label={
                lang === 'es'
                  ? 'Recorrer páginas del libro'
                  : 'Scrub through book spreads'
              }
              className="h-1.5 w-full max-w-[340px] cursor-pointer accent-[#D12B2B]"
            />
          </div>

          {/* Next button */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              data-testid="espada-flipbook-next"
              onClick={handleNext}
              disabled={spreadIndex === maxSpreadIndex}
              aria-label={lang === 'es' ? 'Pliego siguiente' : 'Next spread'}
              className="inline-flex min-h-[34px] items-center gap-1 border border-[#1F1610] bg-[#1F1610] px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#FFFDF9] transition-colors hover:bg-[#3A2D24] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>{lang === 'es' ? 'SIGUIENTE' : 'NEXT'}</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
