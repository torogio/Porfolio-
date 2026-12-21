import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import type { Language } from '../data/i18n';
import type { ProjectGalleryImage } from '../data/projects';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import { computeKimonoDescentUnfold } from '../utils/projectScroll';
import type { LightboxImageItem } from './LightboxModal';

interface KimonoTextileUnfoldProps {
  floatingPhoto?: ProjectGalleryImage;
  world: ProjectWorldTheme;
  lang: Language;
  onSelectFloatingPhoto?: () => void;
  onOpenGallery?: (items: LightboxImageItem[], startIndex: number) => void;
}

const EXTERIOR_SRC = '/assets/aistudio/kimono_textile_exterior.png';
const INTERIOR_SRC = '/assets/aistudio/kimono_textile_interior.png';

/**
 * Unified scroll-driven transition mirroring the project's hero choreography:
 * Starts with the animated floating kimono levitating over the golden prairie;
 * as the viewer scrolls down, the horizon softly dissolves into the celeste-green
 * world while the kimono descends and smoothly unfolds in 3D into the real
 * Exterior textile. Once unfolded, a single click directly on the textile
 * rotates it 180deg to reveal the real Interior tapestry (and back).
 */
export function KimonoTextileUnfold({
  floatingPhoto,
  world,
  lang,
  onSelectFloatingPhoto,
  onOpenGallery,
}: KimonoTextileUnfoldProps) {
  const stageRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isInterior, setIsInterior] = useState(false);
  const [isTextileInteractive, setIsTextileInteractive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const active = latest >= 0.44;
    if (active !== isTextileInteractive) {
      setIsTextileInteractive(active);
    }
  });

  const prairieOpacity = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0 : computeKimonoDescentUnfold(p).prairieOpacity
  );
  const prairieScale = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 1 : computeKimonoDescentUnfold(p).prairieScale
  );
  const floatingTranslateY = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0 : computeKimonoDescentUnfold(p).floatingTranslateY
  );
  const floatingScale = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 1 : computeKimonoDescentUnfold(p).floatingScale
  );
  const floatingOpacity = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0 : computeKimonoDescentUnfold(p).floatingOpacity
  );

  const textileOpacity = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 1 : computeKimonoDescentUnfold(p).textileOpacity
  );
  const textileTranslateY = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0 : computeKimonoDescentUnfold(p).textileTranslateY
  );
  const textileScale = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 1 : computeKimonoDescentUnfold(p).textileScale
  );
  const textileRotateX = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0 : computeKimonoDescentUnfold(p).textileRotateX
  );
  const wingLeftRotateY = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0 : computeKimonoDescentUnfold(p).wingFoldDeg
  );
  const wingRightRotateY = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0 : -computeKimonoDescentUnfold(p).wingFoldDeg
  );
  const creaseOpacity = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0 : computeKimonoDescentUnfold(p).creaseOpacity
  );
  const cueOpacity = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 1 : computeKimonoDescentUnfold(p).cueOpacity
  );
  const scrollHintOpacity = useTransform(scrollYProgress, (p) =>
    prefersReducedMotion ? 0 : Math.max(0, 1 - p * 4.5)
  );

  const lightboxItems: LightboxImageItem[] = [
    {
      src: EXTERIOR_SRC,
      alt:
        lang === 'es'
          ? 'Textil real del kimono desplegado — cara exterior con nubes, terrazas oliva y círculos concéntricos'
          : 'Unfolded real kimono textile — exterior side with clouds, olive terraces, and concentric circles',
      caption:
        lang === 'es'
          ? 'KIMONO TEXTIL — EXTERIOR'
          : 'KIMONO TEXTILE — EXTERIOR',
    },
    {
      src: INTERIOR_SRC,
      alt:
        lang === 'es'
          ? 'Textil real del kimono desplegado — cara interior con tapiz carmesí, alas de serafín y figuras medievales'
          : 'Unfolded real kimono textile — interior side with crimson tapestry, seraph wings, and medieval emblems',
      caption:
        lang === 'es'
          ? 'KIMONO TEXTIL — INTERIOR'
          : 'KIMONO TEXTILE — INTERIOR',
    },
  ];

  const handleToggleFace = () => {
    setIsInterior((prev) => !prev);
  };

  // Reduced-motion layout: clean static presentation with click-to-rotate still intact
  if (prefersReducedMotion) {
    return (
      <section
        aria-label={
          lang === 'es'
            ? 'Suspensión y despliegue textil del kimono'
            : 'Kimono suspension and real textile unfolding'
        }
        data-testid="kimono-textile-unfold-section"
        className="mx-auto max-w-[1140px] space-y-16 py-8"
      >
        {floatingPhoto && (
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#F7F5EE] shadow-[0_28px_72px_-34px_rgba(19,32,30,0.22)]">
            <img
              src="/assets/aistudio/kimono_06_bg.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <img
              src="/assets/aistudio/kimono_06_garment.png"
              alt={floatingPhoto.alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        )}

        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={handleToggleFace}
            data-testid="kimono-textile-rotate-btn"
            aria-pressed={isInterior}
            className="focus-visible:outline-2"
          >
            <img
              src={isInterior ? INTERIOR_SRC : EXTERIOR_SRC}
              alt={lightboxItems[isInterior ? 1 : 0].alt}
              className="h-[min(64vh,560px)] w-auto object-contain drop-shadow-[0_26px_42px_rgba(19,32,30,0.18)]"
            />
          </button>
          <p
            style={{ color: world.muted }}
            className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em]"
          >
            {isInterior ? 'INTERIOR' : 'EXTERIOR'} ·{' '}
            {lang === 'es' ? 'clic para girar ↻' : 'click to rotate ↻'}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={stageRef}
      aria-label={
        lang === 'es'
          ? 'Transición del kimono flotando al despliegue textil exterior e interior'
          : 'Smooth descent from floating kimono into unfolding exterior and interior textile'
      }
      data-testid="kimono-textile-unfold-section"
      className="relative h-[230vh] w-full"
    >
      <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] w-full flex-col items-center justify-center overflow-hidden">
        {/* Whisper-minimal section index tucked quietly at top */}
        <div className="pointer-events-none absolute inset-x-0 top-5 z-20 mx-auto flex max-w-[1140px] items-center justify-between px-4 font-mono text-[10px] uppercase tracking-[0.14em] sm:top-7 sm:px-6">
          <span style={{ color: world.muted }} className="opacity-80">
            03 · {lang === 'es' ? 'SUSPENSIÓN / DESPLIEGUE' : 'SUSPENSION / UNFOLD'}
          </span>
          <motion.span
            style={{ color: world.muted, opacity: scrollHintOpacity }}
            className="hidden sm:inline"
          >
            {lang === 'es' ? 'descender ↓' : 'scroll ↓'}
          </motion.span>
        </div>

        {/* =================================================================
            LAYER A · ANIMATED FLOATING KIMONO OVER GOLDEN PRAIRIE
            Smoothly dissolves & descends into the unfolding exterior textile
           ================================================================= */}
        <motion.div
          data-testid="kimono-floating-stage"
          style={{ opacity: floatingOpacity }}
          className={`absolute inset-0 flex items-center justify-center px-3 sm:px-6 ${
            isTextileInteractive ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          <div className="relative aspect-[3/2] w-full max-w-[1040px] overflow-hidden">
            {/* Golden prairie & luminous white sky dissolving into the celeste-green canvas */}
            <motion.div
              style={{
                opacity: prairieOpacity,
                scale: prairieScale,
                backgroundColor: world.surface,
              }}
              className="absolute inset-0 overflow-hidden shadow-[0_32px_84px_-36px_rgba(19,32,30,0.22)]"
            >
              <img
                src="/assets/aistudio/kimono_06_bg.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="kimono-float-horizon absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="kimono-float-shadow pointer-events-none absolute bottom-[4.5%] left-[52.5%] h-[5.5%] w-[24%] rounded-full bg-[#3A2E14]/75 blur-[14px]"
              />
            </motion.div>

            {/* Real levitating kimono descending smoothly as user scrolls */}
            <motion.button
              type="button"
              onClick={() => onSelectFloatingPhoto?.()}
              data-cursor-color={world.secondaryAccent}
              aria-label={
                lang === 'es'
                  ? 'Kimono flotando en el horizonte'
                  : 'Floating kimono over horizon'
              }
              style={{
                y: floatingTranslateY,
                scale: floatingScale,
              }}
              className="absolute inset-0 block h-full w-full focus-visible:outline-2"
            >
              <img
                data-testid="kimono-floating-garment"
                src="/assets/aistudio/kimono_06_garment.png"
                alt={
                  floatingPhoto?.alt ??
                  (lang === 'es'
                    ? 'Kimono flotando sobre la pradera dorada'
                    : 'Kimono floating above the golden prairie')
                }
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="kimono-float-garment pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
            </motion.button>
          </div>
        </motion.div>

        {/* =================================================================
            LAYER B · REAL EXTERIOR KIMONO TEXTILE UNFOLDING IN 3D
            Emerges as the floating kimono descends, opens flat into the
            Exterior cloth, and rotates 180deg to Interior on a single click.
           ================================================================= */}
        <motion.div
          style={{
            opacity: textileOpacity,
            y: textileTranslateY,
            scale: textileScale,
          }}
          className={`relative z-10 flex flex-col items-center justify-center ${
            isTextileInteractive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Soft ambient halo harmonizing Exterior celeste/green and Interior crimson */}
          <div
            aria-hidden="true"
            style={{
              background: isInterior
                ? 'radial-gradient(ellipse at 50% 50%, rgba(185, 43, 39, 0.16) 0%, transparent 66%)'
                : 'radial-gradient(ellipse at 50% 50%, rgba(102, 186, 224, 0.2) 0%, rgba(72, 166, 114, 0.12) 42%, transparent 68%)',
              transition: 'background 700ms ease',
            }}
            className="pointer-events-none absolute -inset-16 blur-3xl"
          />

          <div
            style={{ perspective: '1650px' }}
            className="relative flex flex-col items-center"
          >
            <motion.div
              style={{
                rotateX: textileRotateX,
                transformStyle: 'preserve-3d',
              }}
              className="relative"
            >
              {/* Single click rotates smoothly 0deg (Exterior) <-> 180deg (Interior) */}
              <button
                type="button"
                onClick={handleToggleFace}
                data-testid="kimono-textile-rotate-btn"
                data-face={isInterior ? 'interior' : 'exterior'}
                data-cursor-color={isInterior ? world.secondaryAccent : world.accent}
                aria-pressed={isInterior}
                aria-label={
                  isInterior
                    ? lang === 'es'
                      ? 'Textil interior del kimono — clic para rotar al exterior'
                      : 'Interior kimono textile — click to rotate to exterior'
                    : lang === 'es'
                      ? 'Textil exterior del kimono — clic para rotar al interior'
                      : 'Exterior kimono textile — click to rotate to interior'
                }
                style={{
                  transform: `rotateY(${isInterior ? 180 : 0}deg)`,
                  transformStyle: 'preserve-3d',
                  transition: 'transform 860ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="group relative block aspect-[900/1360] h-[min(65vh,580px)] cursor-pointer focus-visible:outline-2"
              >
                {/* LEFT TEXTILE WING (scroll-unfolds +64deg -> 0deg around center spine) */}
                <motion.div
                  data-testid="kimono-unfold-wing-left"
                  style={{
                    rotateY: wingLeftRotateY,
                    transformOrigin: '100% 50%',
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute inset-y-0 left-0 w-1/2"
                >
                  {/* Exterior Left Half */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                    className="absolute inset-0 overflow-hidden"
                  >
                    <img
                      src={EXTERIOR_SRC}
                      alt={
                        lang === 'es'
                          ? 'Textil exterior del kimono — mitad izquierda'
                          : 'Exterior kimono textile — left half'
                      }
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      style={{
                        width: '200%',
                        maxWidth: 'none',
                        height: '100%',
                        transform: 'translateX(0%)',
                      }}
                      className="block object-fill"
                    />
                    <motion.div
                      aria-hidden="true"
                      style={{
                        opacity: creaseOpacity,
                        background:
                          'linear-gradient(to left, rgba(19, 32, 30, 0.32) 0%, rgba(19, 32, 30, 0.08) 28%, transparent 65%)',
                      }}
                      className="pointer-events-none absolute inset-x-0 bottom-[36%] top-0"
                    />
                  </div>

                  {/* Interior Right Half (rotated 180deg so it aligns unmirrored on visual right when flipped) */}
                  <div
                    style={{
                      transform: 'rotateY(180deg)',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                    className="absolute inset-0 overflow-hidden"
                  >
                    <img
                      src={INTERIOR_SRC}
                      alt={
                        lang === 'es'
                          ? 'Textil interior del kimono — mitad derecha'
                          : 'Interior kimono textile — right half'
                      }
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      style={{
                        width: '200%',
                        maxWidth: 'none',
                        height: '100%',
                        transform: 'translateX(-50%)',
                      }}
                      className="block object-fill"
                    />
                  </div>
                </motion.div>

                {/* RIGHT TEXTILE WING (scroll-unfolds -64deg -> 0deg around center spine) */}
                <motion.div
                  data-testid="kimono-unfold-wing-right"
                  style={{
                    rotateY: wingRightRotateY,
                    transformOrigin: '0% 50%',
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute inset-y-0 left-1/2 w-1/2"
                >
                  {/* Exterior Right Half */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                    className="absolute inset-0 overflow-hidden"
                  >
                    <img
                      src={EXTERIOR_SRC}
                      alt={
                        lang === 'es'
                          ? 'Textil exterior del kimono — mitad derecha'
                          : 'Exterior kimono textile — right half'
                      }
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      style={{
                        width: '200%',
                        maxWidth: 'none',
                        height: '100%',
                        transform: 'translateX(-50%)',
                      }}
                      className="block object-fill"
                    />
                    <motion.div
                      aria-hidden="true"
                      style={{
                        opacity: creaseOpacity,
                        background:
                          'linear-gradient(to right, rgba(19, 32, 30, 0.32) 0%, rgba(19, 32, 30, 0.08) 28%, transparent 65%)',
                      }}
                      className="pointer-events-none absolute inset-x-0 bottom-[36%] top-0"
                    />
                  </div>

                  {/* Interior Left Half (rotated 180deg so it aligns unmirrored on visual left when flipped) */}
                  <div
                    style={{
                      transform: 'rotateY(180deg)',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                    className="absolute inset-0 overflow-hidden"
                  >
                    <img
                      src={INTERIOR_SRC}
                      alt={
                        lang === 'es'
                          ? 'Textil interior del kimono — mitad izquierda'
                          : 'Interior kimono textile — left half'
                      }
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      style={{
                        width: '200%',
                        maxWidth: 'none',
                        height: '100%',
                        transform: 'translateX(0%)',
                      }}
                      className="block object-fill"
                    />
                  </div>
                </motion.div>
              </button>
            </motion.div>

            {/* Soft ground shadow anchored directly beneath the unfolded cloth */}
            <div
              aria-hidden="true"
              className="pointer-events-none mx-auto mt-4 h-4 w-[220px] rounded-full bg-[#13201E]/22 blur-md transition-transform duration-700 sm:w-[270px]"
            />
          </div>

          {/* Whisper-subtle bottom cue appearing only once unfolded */}
          <motion.div
            data-testid="kimono-textile-subtle-cue"
            style={{ opacity: cueOpacity }}
            className="mt-3 flex items-center gap-3.5 font-mono text-[10px] uppercase tracking-[0.14em]"
          >
            <span
              style={{
                color: isInterior ? world.accentText : world.secondaryAccent,
              }}
              className="font-semibold transition-colors duration-300"
            >
              {isInterior ? 'INTERIOR' : 'EXTERIOR'}
            </span>
            <span style={{ color: world.muted }} className="opacity-45">
              ·
            </span>
            <button
              type="button"
              onClick={handleToggleFace}
              style={{ color: world.muted }}
              className="opacity-75 transition-opacity hover:opacity-100"
            >
              {lang === 'es' ? 'clic para girar ↻' : 'click to rotate ↻'}
            </button>
            {onOpenGallery && (
              <>
                <span style={{ color: world.muted }} className="opacity-35">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenGallery(lightboxItems, isInterior ? 1 : 0)
                  }
                  aria-label={
                    lang === 'es'
                      ? 'Ampliar textil en pantalla completa'
                      : 'Expand textile fullscreen'
                  }
                  style={{ color: world.muted }}
                  className="opacity-60 transition-opacity hover:opacity-100"
                >
                  ↗
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
