import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { type Project } from '../data/projects';
import {
  getCategoryLabel,
  getLocalizedProject,
  getLocalizedProjects,
  UI_COPY,
  type Language,
} from '../data/i18n';
import { EditorialImage } from '../components/EditorialImage';
import {
  FigurinEditorialPlate,
  TechnicalGeometralPlate,
} from '../components/TechnicalPlates';
import {
  LightboxModal,
  type LightboxImageItem,
} from '../components/LightboxModal';
import { ProjectProductionEditorial } from '../components/ProjectProductionEditorial';
import { MovimientoAmbientLayer } from '../components/MovimientoAmbientLayer';
import { MovimientoFluidStatement } from '../components/MovimientoFluidStatement';
import { MovimientoPhotoSequence } from '../components/MovimientoPhotoSequence';
import { KimonoEditorialShowcase } from '../components/KimonoEditorialShowcase';
import { PoeticaEditorialShowcase } from '../components/PoeticaEditorialShowcase';
import { DescansoDynamicStripes } from '../components/DescansoDynamicStripes';
import { DescansoEditorialShowcase } from '../components/DescansoEditorialShowcase';
import { DinamicaBrickBackdrop } from '../components/DinamicaBrickBackdrop';
import { DinamicaEditorialShowcase } from '../components/DinamicaEditorialShowcase';
import { EspadaEditorialShowcase } from '../components/EspadaEditorialShowcase';
import { EspadaPatioBackdrop } from '../components/EspadaPatioBackdrop';
import { EditorialVimeoBlock } from '../components/EditorialVimeoBlock';
import { UmbralProcessPlates } from '../components/UmbralProcessPlates';
import { ProjectWorldPortals } from '../components/ProjectWorldPortals';
import {
  getAdjacentProjects,
  routeToPath,
  type PortfolioRoute,
} from '../utils/portfolio';
import {
  getProjectWorldTheme,
  type ProjectWorldTheme,
} from '../utils/projectWorlds';
import {
  resolveActiveStripePalette,
  type DescansoSectionStage,
  type DescansoStripeMoodId,
} from '../utils/descansoStripes';
import {
  clamp01,
  computeHeroBackdropFrame,
  computeHeroFlipDegrees,
} from '../utils/projectScroll';

interface ProjectDetailViewProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
  onNavigate: (route: PortfolioRoute) => void;
}

/**
 * Soft atmospheric gradient dissolve replacing rigid lines between sections.
 */
function AtmosphericSectionMist({
  accent,
  secondary,
}: {
  accent: string;
  secondary: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto h-14 max-w-[1260px] select-none sm:h-20"
    >
      <div
        style={{
          background: `radial-gradient(ellipse at 32% 50%, ${accent}22 0%, transparent 62%), radial-gradient(ellipse at 72% 50%, ${secondary}1A 0%, transparent 64%)`,
        }}
        className="absolute inset-x-0 top-1/2 h-36 -translate-y-1/2 blur-3xl"
      />
    </div>
  );
}

export function ProjectDetailView({
  project,
  world,
  lang,
  onNavigate,
}: ProjectDetailViewProps) {
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxImageItem[];
    index: number;
  } | null>(null);

  const [manualHeroFlip, setManualHeroFlip] = useState(false);
  const [descansoSection, setDescansoSection] =
    useState<DescansoSectionStage>('hero');
  const [descansoMoodOverride, setDescansoMoodOverride] =
    useState<DescansoStripeMoodId | null>(null);

  useEffect(() => {
    setManualHeroFlip(false);
    setDescansoSection('hero');
    setDescansoMoodOverride(null);
  }, [project.slug]);

  const activeStripePalette = resolveActiveStripePalette(
    descansoSection,
    descansoMoodOverride
  );

  const openSingleLightbox = (item: LightboxImageItem) => {
    setLightboxState({ items: [item], index: 0 });
  };

  const heroTrackRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroTrackRef,
    offset: ['start start', 'end end'],
  });

  const backdropScale = useTransform(heroScrollProgress, (p) =>
    prefersReducedMotion ? 0.62 : computeHeroBackdropFrame(p).scale
  );
  const backdropY = useTransform(heroScrollProgress, (p) =>
    prefersReducedMotion ? 18 : computeHeroBackdropFrame(p).translateY
  );
  const backdropRotate = useTransform(heroScrollProgress, (p) =>
    prefersReducedMotion ? -1.2 : computeHeroBackdropFrame(p).rotateDeg
  );
  const heroFlipRotateY = useTransform(heroScrollProgress, (p) =>
    prefersReducedMotion ? 180 : computeHeroFlipDegrees(p)
  );
  const looseShadowOpacity = useTransform(heroScrollProgress, (p) =>
    prefersReducedMotion ? 1 : computeHeroBackdropFrame(p).shadowOpacity
  );
  const titleOpacity = useTransform(heroScrollProgress, (p) =>
    prefersReducedMotion ? 1 : computeHeroBackdropFrame(p).titleOpacity
  );
  const titleY = useTransform(heroScrollProgress, (p) =>
    prefersReducedMotion ? 0 : computeHeroBackdropFrame(p).titleTranslateY
  );
  const scrimOpacity = useTransform(heroScrollProgress, (p) =>
    prefersReducedMotion ? 0.35 : computeHeroBackdropFrame(p).scrimOpacity
  );
  const looseCaptionOpacity = useTransform(heroScrollProgress, (p) =>
    prefersReducedMotion ? 1 : clamp01((p - 0.5) / 0.35)
  );
  const backdropShadow = useTransform(
    looseShadowOpacity,
    (o) => `0 34px 85px -26px rgba(20, 20, 19, ${(o * 0.24).toFixed(3)})`
  );

  const copy = UI_COPY[lang].detail;
  const localized = getLocalizedProject(project, lang);
  const allProjects = getLocalizedProjects(lang);
  const adjacent = getAdjacentProjects(localized.slug, allProjects);

  const prevWorld = adjacent
    ? getProjectWorldTheme(adjacent.previous.slug)
    : null;
  const nextWorld = adjacent ? getProjectWorldTheme(adjacent.next.slug) : null;

  const productionGalleryItems: LightboxImageItem[] =
    localized.productionGallery?.map((photo) => ({
      src: photo.src,
      alt: photo.alt,
      caption: `${localized.index} ${localized.title} — ${photo.caption}`,
    })) ?? [];

  const hasDrawingProcessPlates = Boolean(
    (localized.geometralesGallery && localized.geometralesGallery.length > 0) ||
      (localized.illustratedCollections &&
        localized.illustratedCollections.length > 0)
  );
  const hasCustomProcessPlates = Boolean(
    hasDrawingProcessPlates || localized.editorialVideo
  );

  const activeLightboxImage = lightboxState
    ? lightboxState.items[lightboxState.index] ?? null
    : null;

  return (
    <motion.div
      key={`${localized.slug}-${lang}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{
        backgroundColor: world.dynamicStripes
          ? 'transparent'
          : world.brickBackdropImage
            ? '#FAF4EE'
            : world.bg,
        backgroundImage:
          world.dynamicStripes || world.brickBackdropImage
            ? 'none'
            : world.ambientGradient,
        color: world.ink,
      }}
      className="relative w-full overflow-x-clip transition-colors duration-500"
    >
      {/* Dynamic hand-painted watercolor vertical striped background (Project 5) */}
      {world.dynamicStripes && (
        <DescansoDynamicStripes palette={activeStripePalette} />
      )}

      {/* Constantly moving or scroll-evolving graphic motifs derived from the opening composition */}
      {world.ambientMotifs === 'movimiento' && <MovimientoAmbientLayer />}
      {world.ambientMotifs === 'espada' && <EspadaPatioBackdrop lang={lang} />}

      {/* Opening wrapper — for Project 6 (Dinámica), the fluted terracotta brick backdrop lives ONLY here */}
      <div className={world.brickBackdropImage ? 'relative pb-16 sm:pb-24' : 'relative'}>
        {world.brickBackdropImage && <DinamicaBrickBackdrop />}

        {/* =====================================================================
            1. SCROLL-DRIVEN HERO BACKDROP
            Title or transparent stitched logo floats over full-bleed Universo
            image or looping video; scrolling down shrinks and detaches the frame
            into a tilted loose print on the project's luminous world canvas.
           ===================================================================== */}
        <section
          ref={heroTrackRef}
          aria-label={localized.title}
          className="relative z-10 h-[175vh] w-full"
        >
        <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] w-full items-center justify-center overflow-hidden">
          {/* Floating top controls */}
          <div className="pointer-events-none absolute inset-x-0 top-5 z-30 mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
            <a
              href={routeToPath({ page: 'proyectos' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'proyectos' });
              }}
              data-cursor-color={world.accent}
              style={{
                backgroundColor: world.surface,
                borderColor: world.hairline,
                color: world.ink,
              }}
              className="pointer-events-auto inline-flex min-h-[38px] items-center border px-4 font-mono text-[11px] font-medium uppercase tracking-[0.08em] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              {copy.backToProjects}
            </a>

            <span
              style={{
                backgroundColor: world.accent,
                color: world.accentInk,
              }}
              className="pointer-events-auto inline-flex min-h-[32px] items-center px-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] tabular-nums shadow-sm whitespace-nowrap"
            >
              {localized.index} / {String(allProjects.length).padStart(2, '0')}
            </span>
          </div>

          {/* Transforming Background Media (Video, 3D Flip Dual Universe, or Static Image) -> Loose Floating Print */}
          <motion.div
            style={{
              scale: backdropScale,
              y: backdropY,
              rotate: backdropRotate,
              boxShadow:
                world.heroFlipBackImage || world.heroCutoutVertical
                  ? undefined
                  : backdropShadow,
            }}
            className="relative z-10 h-full w-full origin-center will-change-transform"
          >
            {world.heroBackdropVideo ? (
              <div
                className={`relative h-full w-full overflow-hidden ${
                  world.brickBackdropImage ? 'bg-[#F7F3EE]' : 'bg-[#163434]'
                }`}
              >
                <video
                  data-testid="hero-backdrop-video"
                  src={world.heroBackdropVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label={`${localized.title} — ${world.worldName[lang]}`}
                  className="h-full w-full object-cover object-center"
                />

                {/* Soft luminous veil that fades out as the video detaches into a loose floating card */}
                <motion.div
                  aria-hidden="true"
                  style={{ opacity: scrimOpacity }}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/62 via-white/46 to-white/58"
                />

                {/* Caption bar revealed as the looping video settles into a floating print */}
                {localized.slug !== 'movimiento' &&
                  localized.slug !== 'dinamica-constructiva' && (
                  <motion.div
                    style={{
                      opacity: looseCaptionOpacity,
                      backgroundColor: world.surface,
                      borderTopColor: world.hairline,
                    }}
                    className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t px-5 py-3 font-mono text-[11px] uppercase tracking-[0.08em]"
                  >
                    <span style={{ color: world.muted }} className="truncate">
                      {world.worldName[lang]}
                    </span>
                    <span
                      style={{ color: world.accentText }}
                      className="shrink-0 font-semibold"
                    >
                      {lang === 'es' ? 'COMPOSICIÓN EN LOOP' : 'LOOPING FILM'}
                    </span>
                  </motion.div>
                )}
              </div>
            ) : world.heroFlipBackImage ? (
              (() => {
                const backImage = world.heroFlipBackImage;
                const frontLabel =
                  world.heroFlipLabels?.front[lang] ??
                  (lang === 'es' ? 'UNIVERSO EXTERIOR' : 'EXTERIOR UNIVERSE');
                const backLabel =
                  world.heroFlipLabels?.back[lang] ??
                  (lang === 'es' ? 'UNIVERSO INTERIOR' : 'INTERIOR UNIVERSE');

                return (
                  <div
                    style={{ perspective: '1800px' }}
                    className="relative h-full w-full"
                  >
                    <div
                      style={{
                        transform: manualHeroFlip
                          ? 'rotateY(180deg)'
                          : 'rotateY(0deg)',
                        transformStyle: 'preserve-3d',
                        transition:
                          'transform 780ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                      className="relative h-full w-full"
                    >
                      <motion.div
                        data-testid="hero-flip-card"
                        style={{
                          rotateY: heroFlipRotateY,
                          transformStyle: 'preserve-3d',
                          boxShadow: backdropShadow,
                        }}
                        className="relative h-full w-full will-change-transform"
                      >
                        {/* FRONT FACE: Green Exterior Universe (visible at scroll 0deg) */}
                        <div
                          data-testid="hero-flip-front"
                          style={{
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                          className="absolute inset-0 h-full w-full overflow-hidden bg-[#E9EFE5]"
                        >
                          <img
                            src={world.heroBackdropImage}
                            alt={`${localized.title} — ${frontLabel}`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center"
                          />

                          {/* Soft luminous veil behind KIMONO title */}
                          <motion.div
                            aria-hidden="true"
                            style={{ opacity: scrimOpacity }}
                            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/58 via-white/42 to-white/52"
                          />
                        </div>

                        {/* BACK FACE: Crimson Interior Universe (revealed smoothly after 180deg flip) */}
                        <div
                          data-testid="hero-flip-back"
                          style={{
                            transform: 'rotateY(180deg)',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                          className="absolute inset-0 h-full w-full overflow-hidden bg-[#2D1010]"
                        >
                          <img
                            src={backImage}
                            alt={`${localized.title} — ${backLabel}`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                      </motion.div>
                    </div>
                  </div>
                );
              })()
            ) : (
              <button
                type="button"
                onClick={() =>
                  openSingleLightbox({
                    src: world.heroBackdropImage,
                    alt: `${localized.title} — Universo visual`,
                    caption: `${localized.index} ${localized.title} — ${world.worldName[lang]}`,
                  })
                }
                data-cursor-color={world.accent}
                aria-label={
                  lang === 'es'
                    ? `Ampliar imagen de universo de ${localized.title}`
                    : `Expand universe image of ${localized.title}`
                }
                className={`group relative block h-full w-full overflow-hidden text-left focus-visible:outline-2 ${
                  world.heroCutoutVertical
                    ? 'flex items-center justify-center p-4 sm:p-8'
                    : ''
                }`}
              >
                <img
                  src={world.heroBackdropImage}
                  alt={`${localized.title} — Universo visual`}
                  referrerPolicy="no-referrer"
                  className={
                    world.ambientMotifs === 'espada'
                      ? 'h-full w-full max-h-[56vh] -translate-y-12 max-w-[920px] object-contain drop-shadow-[0_22px_36px_rgba(26,20,24,0.14)] sm:max-h-[60vh] sm:-translate-y-14'
                      : world.heroCutoutVertical
                        ? 'h-full w-full max-h-[82vh] max-w-[1160px] object-contain drop-shadow-[0_28px_48px_rgba(26,20,24,0.18)]'
                        : 'h-full w-full object-cover object-center'
                  }
                />

                {/* Soft bright veil that fades out as the image detaches into a loose print */}
                {!world.heroCutoutVertical && (
                  <motion.div
                    aria-hidden="true"
                    style={{ opacity: scrimOpacity }}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/58 via-white/40 to-white/52"
                  />
                )}

                {/* White caption bar revealed when image settles into a loose floating print */}
                {!world.heroCutoutVertical &&
                  localized.slug !== 'umbral' &&
                  localized.slug !== 'vestir-portar' && (
                  <motion.div
                    style={{
                      opacity: looseCaptionOpacity,
                      backgroundColor: world.surface,
                      borderTopColor: world.hairline,
                    }}
                    className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t px-5 py-3 font-mono text-[11px] uppercase tracking-[0.08em]"
                  >
                    <span style={{ color: world.muted }} className="truncate">
                      {world.worldName[lang]}
                    </span>
                    <span
                      style={{ color: world.accentText }}
                      className="shrink-0 font-semibold"
                    >
                      {copy.expand}
                    </span>
                  </motion.div>
                )}
              </button>
            )}
          </motion.div>

          {/* Flat 2D floating Exterior <-> Interior toggle bar for dual-sided 3D hero worlds */}
          {world.heroFlipBackImage && (() => {
            const backImage = world.heroFlipBackImage;
            const frontLabel =
              world.heroFlipLabels?.front[lang] ??
              (lang === 'es' ? 'UNIVERSO EXTERIOR' : 'EXTERIOR UNIVERSE');
            const backLabel =
              world.heroFlipLabels?.back[lang] ??
              (lang === 'es' ? 'UNIVERSO INTERIOR' : 'INTERIOR UNIVERSE');
            const dualUniverseItems: LightboxImageItem[] = [
              {
                src: world.heroBackdropImage,
                alt: `${localized.title} — ${frontLabel}`,
                caption: `${localized.index} ${localized.title} — ${frontLabel}`,
              },
              {
                src: backImage,
                alt: `${localized.title} — ${backLabel}`,
                caption: `${localized.index} ${localized.title} — ${backLabel}`,
              },
            ];
            // Once settled (scroll 180deg), manualHeroFlip === false shows INTERIOR, true shows EXTERIOR
            const showingExterior = manualHeroFlip;

            return (
              <motion.div
                style={{
                  opacity: looseCaptionOpacity,
                  backgroundColor: world.surface,
                  borderColor: world.hairline,
                }}
                className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.09em] shadow-[0_18px_40px_-22px_rgba(26,22,20,0.28)]"
              >
                <span
                  style={{
                    color: showingExterior
                      ? world.secondaryAccent
                      : world.accentText,
                  }}
                  className="font-semibold whitespace-nowrap"
                >
                  {showingExterior ? frontLabel : backLabel}
                </span>
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: world.hairline }}
                  className="h-3.5 w-px"
                />
                <button
                  type="button"
                  onClick={() => setManualHeroFlip((v) => !v)}
                  data-cursor-color={
                    showingExterior ? world.accent : world.secondaryAccent
                  }
                  style={{
                    color: showingExterior
                      ? world.accentText
                      : world.secondaryAccent,
                  }}
                  className="font-semibold transition-opacity hover:opacity-75 whitespace-nowrap"
                >
                  {showingExterior
                    ? lang === 'es'
                      ? 'GIRAR A INTERIOR ⇄'
                      : 'FLIP TO INTERIOR ⇄'
                    : lang === 'es'
                      ? 'GIRAR A EXTERIOR ⇄'
                      : 'FLIP TO EXTERIOR ⇄'}
                </button>
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: world.hairline }}
                  className="h-3.5 w-px"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      items: dualUniverseItems,
                      index: showingExterior ? 0 : 1,
                    })
                  }
                  data-cursor-color={world.accent}
                  style={{ color: world.muted }}
                  className="font-medium transition-opacity hover:opacity-75 whitespace-nowrap"
                >
                  {copy.expand}
                </button>
              </motion.div>
            );
          })()}

          {/* Centered Title / Transparent Stitched Logo Overlay */}
          <motion.div
            style={{ opacity: titleOpacity, y: titleY }}
            className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center px-6 text-center ${
              world.ambientMotifs === 'espada'
                ? 'justify-end pb-7 sm:pb-10'
                : 'justify-center'
            }`}
          >
            <p
              style={{
                color: world.accentText,
                backgroundColor:
                  world.heroCutoutVertical && world.ambientMotifs !== 'espada'
                    ? `${world.surface}D8`
                    : undefined,
              }}
              className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
                world.heroCutoutVertical && world.ambientMotifs !== 'espada'
                  ? 'px-3 py-1 backdrop-blur-sm shadow-sm'
                  : 'drop-shadow-[0_1px_12px_rgba(255,255,255,0.95)]'
              }`}
            >
              {localized.index} · {localized.year} ·{' '}
              {getCategoryLabel(localized.category, lang)}
            </p>

            {localized.logoImage ? (
              <h1 className="-my-3 mt-1 flex items-center justify-center sm:-my-5 sm:mt-2">
                <img
                  src={localized.logoImage}
                  alt={localized.title}
                  referrerPolicy="no-referrer"
                  className="h-auto w-[250px] max-w-[74vw] select-none object-contain drop-shadow-[0_2px_14px_rgba(255,255,255,0.85)] sm:w-[340px] lg:w-[400px]"
                />
              </h1>
            ) : (
              <h1
                style={{ color: world.ink }}
                className={
                  world.ambientMotifs === 'espada'
                    ? 'mt-1.5 font-display text-[clamp(2.4rem,5.6vw,4.6rem)] font-bold uppercase leading-[0.9] tracking-[-0.025em]'
                    : 'mt-3 font-display text-[clamp(3.75rem,9vw,7.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em] drop-shadow-[0_2px_20px_rgba(255,255,255,0.92)]'
                }
              >
                {localized.title}
              </h1>
            )}

            <span
              aria-hidden="true"
              style={{ backgroundColor: world.accent }}
              className={
                world.ambientMotifs === 'espada'
                  ? 'mt-2.5 h-[2px] w-11'
                  : 'mt-3 h-[3px] w-14'
              }
            />

            <p
              style={{
                color: world.ambientMotifs === 'espada' ? world.muted : world.ink,
                backgroundColor:
                  world.heroCutoutVertical && world.ambientMotifs !== 'espada'
                    ? `${world.surface}DC`
                    : undefined,
              }}
              className={
                world.ambientMotifs === 'espada'
                  ? 'mt-2.5 max-w-lg text-sm font-normal leading-relaxed sm:text-[15px]'
                  : `mt-4 max-w-xl text-base font-medium leading-relaxed sm:text-lg ${
                      world.heroCutoutVertical
                        ? 'px-4 py-1.5 backdrop-blur-sm shadow-sm'
                        : 'drop-shadow-[0_1px_14px_rgba(255,255,255,0.95)]'
                    }`
              }
            >
              {localized.subtitle}
            </p>

            <span
              aria-hidden="true"
              style={{ color: world.accentText }}
              className={
                world.ambientMotifs === 'espada'
                  ? 'mt-3 animate-bounce font-mono text-xs font-semibold'
                  : 'mt-6 animate-bounce font-mono text-sm font-semibold'
              }
            >
              ↓
            </span>
          </motion.div>
        </div>
      </section>

        {/* Opening Manifesto inside the terracotta brick introduction for Dinámica Constructiva */}
        {localized.productionLayout === 'dinamica' && (
          <div className="relative z-10 px-5 pt-10 sm:px-8 sm:pt-14 lg:px-10">
            <section className="mx-auto max-w-[1100px] py-2">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-8 border border-[#F3D8C5]/55 bg-[#FFF7EE]/95 px-7 py-7 text-[#221108] shadow-[0_28px_64px_-28px_rgba(24,8,2,0.58)] backdrop-blur-md sm:px-10 sm:py-9 lg:grid-cols-12"
              >
                <div className="lg:col-span-7">
                  <p
                    style={{ color: world.accentText }}
                    className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    01 · {copy.manifestoLabel}
                  </p>
                  <p className="mt-3 text-lg leading-[1.65] text-[#221108] sm:text-[21px]">
                    {localized.manifesto}
                  </p>
                </div>
                <div className="flex flex-col justify-between gap-4 border-t border-[#E2CBB8] pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div>
                    <h2
                      style={{ color: world.accentText }}
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]"
                    >
                      {copy.materialsLabel}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4C3121]">
                      {localized.materials.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <h2
                      style={{ color: world.secondaryAccent }}
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]"
                    >
                      {copy.techniquesLabel}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4C3121]">
                      {localized.techniques.join(' · ')}
                    </p>
                  </div>
                </div>
              </motion.div>
            </section>
          </div>
        )}
      </div>

      {/* =====================================================================
          2. EDITORIAL MANIFESTO & UNIFIED PRODUCTION SERIES
          Bridged softly by atmospheric difuminados (zero connecting lines).
         ===================================================================== */}
      <div
        className={`relative z-10 px-5 sm:px-8 lg:px-10 ${
          hasCustomProcessPlates ? 'pb-8' : 'pb-20'
        }`}
      >
        {localized.productionLayout !== 'dinamica' && (
          <AtmosphericSectionMist
            accent={world.accent}
            secondary={world.secondaryAccent}
          />
        )}

        {/* Staggered Row 1: Fluid Organic Statement or Classic Editorial Manifesto (Dinámica rendered inside opening brick region) */}
        {localized.productionLayout === 'dinamica' ? null : localized.productionLayout === 'movimiento' ||
        localized.productionLayout === 'kimono' ||
        localized.productionLayout === 'poetica' ||
        localized.productionLayout === 'descanso' ||
        localized.productionLayout === 'espada' ? (
          <MovimientoFluidStatement
            project={localized}
            world={world}
            lang={lang}
          />
        ) : (
          <section className="mx-auto grid max-w-[1260px] grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 lg:pr-6"
            >
              <p
                style={{ color: world.accentText }}
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
              >
                01 · {copy.manifestoLabel}
              </p>
              <p
                style={{ color: world.ink }}
                className="mt-4 text-lg leading-[1.7] sm:text-[21px] sm:leading-[1.65]"
              >
                {localized.manifesto}
              </p>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.72)',
                borderColor: world.hairline,
              }}
              className="border p-6 shadow-[0_24px_60px_-34px_rgba(20,20,19,0.14)] backdrop-blur-md sm:p-8 lg:col-span-5 lg:col-start-8 lg:mt-4"
            >
              <div>
                <h2
                  style={{ color: world.accentText }}
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                >
                  {copy.materialsLabel}
                </h2>
                <p
                  style={{ color: world.ink }}
                  className="mt-2.5 text-sm leading-[1.7] sm:text-[15px]"
                >
                  {localized.materials.join(' / ')}
                </p>
              </div>

              <div
                style={{ borderTopColor: world.hairline }}
                className="mt-6 border-t pt-6"
              >
                <h2
                  style={{ color: world.secondaryAccent }}
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                >
                  {copy.techniquesLabel}
                </h2>
                <p
                  style={{ color: world.ink }}
                  className="mt-2.5 text-sm leading-[1.7] sm:text-[15px]"
                >
                  {localized.techniques.join(' / ')}
                </p>
              </div>
            </motion.aside>
          </section>
        )}

        <AtmosphericSectionMist
          accent={world.secondaryAccent}
          secondary={world.accent}
        />

        {/* Curated photo series: Movimiento sequence, Kimono collage + animated floating kimono, or Umbral editorial */}
        {localized.productionGallery && localized.productionGallery.length > 0 ? (
          localized.productionLayout === 'movimiento' ? (
            <MovimientoPhotoSequence
              project={localized}
              world={world}
              lang={lang}
              onSelectPhoto={(index) =>
                setLightboxState({ items: productionGalleryItems, index })
              }
            />
          ) : localized.productionLayout === 'kimono' ? (
            <KimonoEditorialShowcase
              project={localized}
              world={world}
              lang={lang}
              onSelectPhoto={(index) =>
                setLightboxState({ items: productionGalleryItems, index })
              }
              onOpenGallery={(items, startIndex) =>
                setLightboxState({ items, index: startIndex })
              }
            />
          ) : localized.productionLayout === 'poetica' ? (
            <PoeticaEditorialShowcase
              project={localized}
              world={world}
              lang={lang}
              onSelectPhoto={(index) =>
                setLightboxState({ items: productionGalleryItems, index })
              }
              onOpenGallery={(items, startIndex) =>
                setLightboxState({ items, index: startIndex })
              }
            />
          ) : localized.productionLayout === 'descanso' ? (
            <DescansoEditorialShowcase
              project={localized}
              world={world}
              lang={lang}
              activePalette={activeStripePalette}
              onSectionChange={setDescansoSection}
              onMoodOverride={setDescansoMoodOverride}
              onSelectPhoto={(index) =>
                setLightboxState({ items: productionGalleryItems, index })
              }
              onOpenGallery={(items, startIndex) =>
                setLightboxState({ items, index: startIndex })
              }
            />
          ) : localized.productionLayout === 'dinamica' ? (
            <DinamicaEditorialShowcase
              project={localized}
              world={world}
              lang={lang}
              onOpenGallery={(items, startIndex) =>
                setLightboxState({ items, index: startIndex })
              }
            />
          ) : localized.productionLayout === 'espada' ? (
            <>
              <EspadaEditorialShowcase
                world={world}
                lang={lang}
                onOpenLightbox={(src, title, caption) =>
                  openSingleLightbox({
                    src,
                    alt: title,
                    caption: caption ? `${title} — ${caption}` : title,
                  })
                }
                onOpenGallery={(items, startIndex) =>
                  setLightboxState({ items, index: startIndex })
                }
              />
              <div className="mx-auto max-w-[1320px] pt-4 pb-6">
                <p
                  style={{ color: world.muted }}
                  className="font-mono text-[11px] uppercase tracking-[0.08em]"
                >
                  {localized.credits}
                </p>
              </div>
            </>
          ) : (
            <ProjectProductionEditorial
              project={localized}
              world={world}
              lang={lang}
              onSelectPhoto={(index) =>
                setLightboxState({ items: productionGalleryItems, index })
              }
            />
          )
        ) : (
          <section className="mx-auto grid max-w-[1260px] grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Main Garment Print */}
            <motion.figure
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
              style={{
                backgroundColor: world.surface,
                borderColor: world.hairline,
              }}
              className="border p-3 shadow-[0_28px_70px_-34px_rgba(20,20,19,0.22)] sm:p-4 lg:col-span-6"
            >
              <button
                type="button"
                onClick={() =>
                  openSingleLightbox({
                    src: localized.coverImage,
                    alt: localized.coverAlt,
                    caption: copy.lightboxCaption(localized.index, localized.title),
                  })
                }
                data-cursor-color={world.accent}
                aria-label={copy.expandAria(localized.title)}
                className="group block w-full overflow-hidden text-left focus-visible:outline-2"
              >
                <EditorialImage
                  src={localized.coverImage}
                  alt={localized.coverAlt}
                  fallbackTitle={localized.title}
                  fallbackIndex={localized.index}
                  className="aspect-[3/4] w-full"
                  imgClassName={`${localized.coverObjectClass} transition-transform duration-700 group-hover:scale-[1.03]`}
                />
              </button>

              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1 pb-1">
                <span
                  style={{ color: world.muted }}
                  className="font-mono text-[10px] uppercase tracking-[0.08em]"
                >
                  {copy.plate01Prefix} ({localized.season})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    openSingleLightbox({
                      src: localized.coverImage,
                      alt: localized.coverAlt,
                      caption: copy.lightboxCaption(
                        localized.index,
                        localized.title
                      ),
                    })
                  }
                  data-cursor-color={world.accent}
                  style={{
                    backgroundColor: world.accent,
                    color: world.accentInk,
                  }}
                  className="px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  {copy.expand}
                </button>
              </figcaption>
            </motion.figure>

            {/* Right Column: Offset Macro Detail Print + Construction Process Copy */}
            <div className="flex flex-col gap-10 lg:col-span-5 lg:col-start-8 lg:mt-16">
              <motion.figure
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.78, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  backgroundColor: world.surface,
                  borderColor: world.hairline,
                }}
                className="border p-3 shadow-[0_24px_60px_-34px_rgba(20,20,19,0.2)] sm:p-4"
              >
                <button
                  type="button"
                  onClick={() =>
                    openSingleLightbox({
                      src: localized.coverImage,
                      alt: `${localized.macroCaption} — ${localized.title}`,
                      caption: `${localized.index} ${localized.title} — ${localized.macroCaption}`,
                    })
                  }
                  data-cursor-color={world.accent}
                  aria-label={copy.expandAria(localized.title)}
                  className="group block w-full overflow-hidden text-left focus-visible:outline-2"
                >
                  <EditorialImage
                    src={localized.coverImage}
                    alt={`${localized.macroCaption} — ${localized.title}`}
                    fallbackTitle={localized.title}
                    fallbackIndex="02"
                    className="aspect-[4/3] w-full"
                    imgClassName={`${localized.macroObjectClass} transition-transform duration-700 group-hover:scale-[2.2]`}
                  />
                </button>
                <figcaption
                  style={{ color: world.muted }}
                  className="mt-3 px-1 pb-1 font-mono text-[10px] uppercase tracking-[0.08em]"
                >
                  {localized.macroCaption}
                </figcaption>
              </motion.figure>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2
                  style={{ color: world.accentText }}
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                >
                  {copy.processHeading}
                </h2>
                <p
                  style={{ color: world.ink }}
                  className="mt-3.5 text-[15px] leading-[1.8]"
                >
                  {localized.processNote}
                </p>
                <p
                  style={{ color: world.muted }}
                  className="mt-4 text-sm leading-[1.75]"
                >
                  {localized.macroNote}
                </p>

                <dl
                  style={{ borderTopColor: world.hairline }}
                  className="mt-6 grid grid-cols-2 gap-6 border-t pt-5 font-mono text-[11px] uppercase tracking-[0.08em]"
                >
                  <div>
                    <dt style={{ color: world.muted }}>{copy.locationLabel}</dt>
                    <dd
                      style={{ color: world.ink }}
                      className="mt-1 font-medium"
                    >
                      {localized.location}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ color: world.muted }}>{copy.yearLabel}</dt>
                    <dd
                      style={{ color: world.ink }}
                      className="mt-1 font-medium tabular-nums"
                    >
                      {localized.year} · {localized.season}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            </div>
          </section>
        )}

        {/* For projects without uploaded real drawings (and not opted out), keep the vector technical plates bridged softly */}
        {!hasCustomProcessPlates && !localized.hideSyntheticPlates && (
          <>
            <AtmosphericSectionMist
              accent={world.accent}
              secondary={world.secondaryAccent}
            />
            <TechnicalGeometralPlate
              project={localized}
              world={world}
              lang={lang}
            />
            <AtmosphericSectionMist
              accent={world.secondaryAccent}
              secondary={world.accent}
            />
            <FigurinEditorialPlate
              project={localized}
              world={world}
              lang={lang}
            />
          </>
        )}
      </div>

      {/* =====================================================================
          3. REAL CROPPED GEOMETRALES & COLLECTIONS (UMBRAL) OR STANDALONE CLOSING VIMEO FILM (MOVIMIENTO)
         ===================================================================== */}
      {hasDrawingProcessPlates ? (
        <UmbralProcessPlates
          project={localized}
          world={world}
          lang={lang}
          onOpenGallery={(items, startIndex) =>
            setLightboxState({ items, index: startIndex })
          }
        />
      ) : localized.editorialVideo ? (
        <div className="relative z-10">
          <EditorialVimeoBlock
            project={localized}
            video={localized.editorialVideo}
            world={world}
            lang={lang}
          />
          <div className="pb-14 pt-2">
            <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
              <p
                style={{ color: world.muted }}
                className="font-mono text-[11px] uppercase tracking-[0.08em]"
              >
                {localized.credits}
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {/* =====================================================================
          4. WORLD-TRANSITION PORTALS (Previous & Next Project Colorful Worlds)
         ===================================================================== */}
      {adjacent && prevWorld && nextWorld && (
        <ProjectWorldPortals
          currentWorld={world}
          previousProject={adjacent.previous}
          previousWorld={prevWorld}
          nextProject={adjacent.next}
          nextWorld={nextWorld}
          lang={lang}
          navAriaLabel={copy.navAria}
          prevLabel={copy.prevProject}
          nextLabel={copy.nextProject}
          onNavigate={onNavigate}
        />
      )}

      <LightboxModal
        lang={lang}
        image={activeLightboxImage}
        gallery={lightboxState?.items}
        activeIndex={lightboxState?.index ?? 0}
        onSelectIndex={(nextIndex) =>
          setLightboxState((prev) =>
            prev ? { ...prev, index: nextIndex } : null
          )
        }
        onClose={() => setLightboxState(null)}
      />
    </motion.div>
  );
}
