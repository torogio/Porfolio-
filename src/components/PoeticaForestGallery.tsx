import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import type { Project } from '../data/projects';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';

interface PoeticaForestGalleryProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
  onSelectPhoto: (index: number) => void;
}

interface ForestPhotoMood {
  glowColor: string;
  secondaryGlow: string;
  canopyShiftPx: number;
  tag: Record<Language, string>;
}

const HUMID_CANOPY_TEXTURE = '/assets/aistudio/poetica_forest_canopy_mist.jpg';

const FOREST_PHOTO_MOODS: ForestPhotoMood[] = [
  {
    glowColor: 'rgba(242, 175, 200, 0.28)',
    secondaryGlow: 'rgba(84, 168, 102, 0.34)',
    canopyShiftPx: 18,
    tag: { es: 'CAPARAZÓN & ACORDONADO', en: 'CARAPACE & LACING' },
  },
  {
    glowColor: 'rgba(120, 204, 128, 0.34)',
    secondaryGlow: 'rgba(242, 175, 200, 0.2)',
    canopyShiftPx: 26,
    tag: { es: 'FOLLAJE & EXTREMIDAD', en: 'FOLIAGE & REACH' },
  },
  {
    glowColor: 'rgba(154, 214, 134, 0.34)',
    secondaryGlow: 'rgba(72, 142, 92, 0.28)',
    canopyShiftPx: 22,
    tag: { es: 'CÚPULA HÚMEDA', en: 'HUMID CANOPY' },
  },
  {
    glowColor: 'rgba(116, 174, 114, 0.34)',
    secondaryGlow: 'rgba(242, 175, 200, 0.22)',
    canopyShiftPx: 16,
    tag: { es: 'CORTEZA & MUSGO', en: 'BARK & MOSS' },
  },
  {
    glowColor: 'rgba(92, 162, 108, 0.34)',
    secondaryGlow: 'rgba(168, 214, 162, 0.24)',
    canopyShiftPx: 20,
    tag: { es: 'MIMETISMO EN TRONCO', en: 'TRUNK MIMICRY' },
  },
  {
    glowColor: 'rgba(242, 175, 200, 0.3)',
    secondaryGlow: 'rgba(92, 176, 124, 0.32)',
    canopyShiftPx: 28,
    tag: { es: 'DESPLIEGUE EN ORILLA', en: 'RIVERBANK SPAN' },
  },
  {
    glowColor: 'rgba(88, 164, 136, 0.34)',
    secondaryGlow: 'rgba(242, 175, 200, 0.2)',
    canopyShiftPx: 24,
    tag: { es: 'RAÍCES & RÍO', en: 'ROOTS & RIVER' },
  },
];

/**
 * Lush, humid rainforest photography section for Project 4 (Poética Constructiva).
 * Real photographic blurred foliage, volumetric drifting mist banks, damp sunbeams,
 * and dew light bokeh react smoothly to cursor movement and hovered photos.
 */
export function PoeticaForestGallery({
  project,
  world,
  lang,
  onSelectPhoto,
}: PoeticaForestGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [spotCoords, setSpotCoords] = useState<{ x: number; y: number }>({
    x: 50,
    y: 42,
  });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 22 });

  const mistDriftX = useTransform(smoothX, [-1, 1], [26, -26]);
  const foliageParallaxX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const foliageParallaxY = useTransform(smoothY, [-1, 1], [-10, 10]);

  const photos = project.productionGallery ?? [];
  if (photos.length === 0) return null;

  const activeMood =
    activePhotoIndex !== null
      ? FOREST_PHOTO_MOODS[activePhotoIndex % FOREST_PHOTO_MOODS.length]
      : null;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;

    const pctX = ((e.clientX - rect.left) / rect.width) * 100;
    const pctY = ((e.clientY - rect.top) / rect.height) * 100;
    pointerX.set((pctX / 100) * 2 - 1);
    pointerY.set((pctY / 100) * 2 - 1);
    setSpotCoords({ x: Number(pctX.toFixed(1)), y: Number(pctY.toFixed(1)) });
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    setActivePhotoIndex(null);
  };

  const renderPhotoCard = (
    photoIndex: number,
    className: string,
    imgHeightClass: string
  ) => {
    const photo = photos[photoIndex];
    if (!photo) return null;

    const mood = FOREST_PHOTO_MOODS[photoIndex % FOREST_PHOTO_MOODS.length];
    const isActive = activePhotoIndex === photoIndex;
    const anotherActive =
      activePhotoIndex !== null && activePhotoIndex !== photoIndex;

    return (
      <motion.figure
        key={photo.id}
        data-testid={`forest-photo-${photoIndex}`}
        data-active={isActive ? 'true' : 'false'}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setActivePhotoIndex(photoIndex)}
        onMouseLeave={() =>
          setActivePhotoIndex((prev) => (prev === photoIndex ? null : prev))
        }
        onFocus={() => setActivePhotoIndex(photoIndex)}
        onBlur={() =>
          setActivePhotoIndex((prev) => (prev === photoIndex ? null : prev))
        }
        style={{
          borderColor: isActive
            ? 'rgba(242, 175, 200, 0.62)'
            : 'rgba(182, 218, 192, 0.18)',
          boxShadow: isActive
            ? `0 32px 76px -22px rgba(4, 14, 8, 0.88), 0 0 46px -8px ${mood.glowColor}`
            : '0 22px 54px -30px rgba(4, 14, 8, 0.74)',
        }}
        className={`group relative overflow-hidden border bg-[#0E1E14]/90 transition-all duration-500 ${
          anotherActive
            ? 'opacity-62 scale-[0.985] saturate-[0.82]'
            : isActive
              ? 'z-20 scale-[1.015] opacity-100'
              : 'z-10 opacity-100'
        } ${className}`}
      >
        <button
          type="button"
          onClick={() => onSelectPhoto(photoIndex)}
          data-cursor-color={world.accent}
          aria-label={photo.alt}
          className="relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#F2AFC8]"
        >
          <div className={`relative w-full overflow-hidden ${imgHeightClass}`}>
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] ${
                photo.objectClass ?? 'object-center'
              }`}
            />

            {/* Humid canopy veil blending edges smoothly into the misty woodland */}
            <div
              aria-hidden="true"
              style={{
                background: isActive
                  ? 'radial-gradient(circle at 50% 45%, transparent 48%, rgba(10, 24, 15, 0.3) 100%)'
                  : 'linear-gradient(180deg, rgba(12, 26, 17, 0.14) 0%, rgba(12, 26, 17, 0) 44%, rgba(9, 21, 14, 0.62) 100%)',
              }}
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            />
          </div>

          <figcaption className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#102217]/92 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#D9EAD9]">
            <span className="truncate">{photo.caption}</span>
            <span className="shrink-0 text-[#F4BFD3] opacity-90 transition-transform duration-300 group-hover:translate-x-0.5">
              {mood.tag[lang]} ↗
            </span>
          </figcaption>
        </button>
      </motion.figure>
    );
  };

  return (
    <section
      ref={sectionRef}
      data-testid="poetica-forest-gallery"
      data-active-photo={activePhotoIndex !== null ? String(activePhotoIndex) : 'none'}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={
        lang === 'es'
          ? 'Producción fotográfica en el bosque húmedo'
          : 'Humid woodland editorial photography production'
      }
      className="relative -mx-5 overflow-hidden sm:-mx-8 lg:-mx-10"
    >
      {/* =====================================================================
          PHOTOREALISTIC HUMID RAINFOREST MIST & DENSE CANOPY TRANSITION
         ===================================================================== */}
      <div
        aria-hidden="true"
        data-testid="forest-humid-transition"
        className="relative h-48 w-full overflow-hidden sm:h-60"
      >
        {/* Real dense wet rainforest leaves softly masked from blush paper into deep forest */}
        <motion.div
          style={{ x: prefersReducedMotion ? 0 : foliageParallaxX }}
          className="absolute -inset-x-8 inset-y-0"
        >
          <img
            src={HUMID_CANOPY_TEXTURE}
            alt=""
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.06] object-cover object-center opacity-95 saturate-[1.08]"
          />
        </motion.div>

        {/* Seamless vertical atmospheric dissolve: Paper -> Humid Fog -> Lush Wet Leaves -> Deep Forest */}
        <div
          style={{
            background: `linear-gradient(180deg, ${world.bg} 0%, rgba(244, 241, 242, 0.88) 18%, rgba(214, 226, 219, 0.45) 42%, rgba(22, 48, 30, 0.48) 72%, #112518 100%)`,
          }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Volumetric drifting humidity mist clouds floating over the damp foliage */}
        <motion.div
          style={{ x: prefersReducedMotion ? 0 : mistDriftX }}
          className="pointer-events-none absolute -inset-x-24 inset-y-0 opacity-90"
        >
          <div
            style={{
              background:
                'radial-gradient(38% 66% at 18% 52%, rgba(235, 244, 239, 0.62) 0%, transparent 72%), radial-gradient(42% 72% at 54% 46%, rgba(224, 239, 231, 0.56) 0%, transparent 74%), radial-gradient(38% 64% at 86% 58%, rgba(232, 242, 237, 0.58) 0%, transparent 72%)',
            }}
            className="h-full w-full blur-2xl"
          />
        </motion.div>
      </div>

      {/* =====================================================================
          DENSE HUMID RAINFOREST ENVIRONMENT CONTAINER
         ===================================================================== */}
      <div
        style={{
          background:
            'linear-gradient(180deg, #112518 0%, #152E1E 28%, #12281A 68%, #0E2015 100%)',
        }}
        className="relative py-12 sm:py-18"
      >
        {/* Real Dense Foliage Depth Veil Responding to Cursor & Active Photo */}
        <motion.div
          aria-hidden="true"
          style={{
            x: prefersReducedMotion ? 0 : foliageParallaxX,
            y: prefersReducedMotion ? 0 : foliageParallaxY,
          }}
          animate={{
            scale: activeMood ? 1.04 : 1.01,
            opacity: activeMood ? 0.34 : 0.24,
          }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -inset-8 z-0 overflow-hidden"
        >
          <img
            src={HUMID_CANOPY_TEXTURE}
            alt=""
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center mix-blend-luminosity blur-[2px]"
          />
          <div
            style={{
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(16, 36, 23, 0.72) 0%, rgba(12, 28, 18, 0.36) 62%, rgba(8, 20, 12, 0.78) 100%)',
            }}
            className="absolute inset-0"
          />
        </motion.div>

        {/* Interactive Humid Canopy Glow & Photo-Responsive Atmosphere */}
        <div
          aria-hidden="true"
          style={{
            background: activeMood
              ? `radial-gradient(660px circle at ${spotCoords.x}% ${spotCoords.y}%, ${activeMood.glowColor} 0%, ${activeMood.secondaryGlow} 38%, transparent 74%)`
              : `radial-gradient(600px circle at ${spotCoords.x}% ${spotCoords.y}%, rgba(124, 198, 146, 0.22) 0%, rgba(74, 140, 102, 0.14) 40%, transparent 74%)`,
            transition: 'background 500ms ease',
          }}
          className="pointer-events-none absolute inset-0 z-0"
        />

        {/* Volumetric Misty Sunbeams Filtering Through Wet Leaves */}
        <motion.div
          aria-hidden="true"
          style={{ x: prefersReducedMotion ? 0 : mistDriftX }}
          className="pointer-events-none absolute inset-0 z-0 opacity-55"
        >
          <div
            style={{
              background:
                'linear-gradient(112deg, transparent 10%, rgba(188, 232, 202, 0.12) 20%, transparent 31%, transparent 48%, rgba(242, 175, 200, 0.08) 57%, transparent 66%, transparent 76%, rgba(164, 218, 178, 0.1) 84%, transparent 94%)',
            }}
            className="h-full w-full"
          />
        </motion.div>

        {/* Soft Mid-Forest Humid Fog Pockets & Dew Bokeh */}
        <div
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(42% 28% at 16% 32%, rgba(178, 224, 196, 0.14) 0%, transparent 72%), radial-gradient(44% 30% at 84% 64%, rgba(164, 216, 186, 0.14) 0%, transparent 74%), radial-gradient(28% 22% at 50% 84%, rgba(242, 175, 200, 0.09) 0%, transparent 70%)',
          }}
          className="pointer-events-none absolute inset-0 z-0 blur-2xl"
        />

        {/* Main Content Inside the Humid Rainforest Atmosphere */}
        <div className="relative z-10 mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
          {/* Compact Woodland Header */}
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F4BFD3]">
                03 ·{' '}
                {lang === 'es'
                  ? 'PRODUCCIÓN — BOSQUE HÚMEDO'
                  : 'PRODUCTION — HUMID FOREST'}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#F1F7F2] sm:text-4xl">
                {lang === 'es'
                  ? 'Cuerpo, exoesqueleto y mimetismo'
                  : 'Body, exoskeleton & woodland mimicry'}
              </h2>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C4DFC9]/85">
              {activeMood
                ? `● ${activeMood.tag[lang]}`
                : lang === 'es'
                  ? '07 REGISTROS · RECORRÉ LAS FOTOS'
                  : '07 FRAMES · HOVER TO SHIFT CANOPY LIGHT'}
            </p>
          </div>

          {/* Balanced 7-Photo Organic Editorial Sequence */}
          <div className="space-y-6 lg:space-y-7">
            {/* Row 1: Wide Back Carapace + Upright Portrait Hands in Foliage */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
              {renderPhotoCard(
                0,
                'lg:col-span-7',
                'h-[340px] sm:h-[460px] lg:h-[520px]'
              )}
              {renderPhotoCard(
                1,
                'lg:col-span-5',
                'h-[420px] sm:h-[480px] lg:h-[520px]'
              )}
            </div>

            {/* Row 2: Woodland Triptych (Canopy, Seated Trunk, Crouching Gaze) */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
              {renderPhotoCard(2, '', 'aspect-[4/3] sm:aspect-[3/2]')}
              {renderPhotoCard(3, '', 'aspect-[4/3] sm:aspect-[3/2]')}
              {renderPhotoCard(4, '', 'aspect-[4/3] sm:aspect-[3/2]')}
            </div>

            {/* Row 3: Riverbank Diptych (Outstretched Wings + Full-Body Roots) */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
              {renderPhotoCard(5, '', 'aspect-[4/3] sm:h-[410px]')}
              {renderPhotoCard(6, '', 'aspect-[4/3] sm:h-[410px]')}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Humid Rainforest Mist Dissolve: Deep Forest -> Soft Blush Paper */}
      <div
        aria-hidden="true"
        className="relative h-32 w-full overflow-hidden sm:h-40"
      >
        <img
          src={HUMID_CANOPY_TEXTURE}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.06] object-cover object-center opacity-85"
        />
        <div
          style={{
            background: `linear-gradient(180deg, #0E2015 0%, rgba(20, 44, 28, 0.52) 32%, rgba(226, 232, 229, 0.72) 72%, ${world.bg} 100%)`,
          }}
          className="pointer-events-none absolute inset-0"
        />
      </div>
    </section>
  );
}
