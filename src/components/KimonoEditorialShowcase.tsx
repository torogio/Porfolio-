import { motion, useReducedMotion } from 'motion/react';
import type { Project, ProjectGalleryImage } from '../data/projects';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import { KimonoTextileUnfold } from './KimonoTextileUnfold';

interface KimonoEditorialShowcaseProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
  onSelectPhoto: (index: number) => void;
  onOpenGallery?: (items: LightboxImageItem[], startIndex: number) => void;
}

function CollageFrame({
  photo,
  index,
  world,
  lang,
  onSelectPhoto,
  aspectClass,
  fillHeight = false,
  delay = 0,
}: {
  photo: ProjectGalleryImage;
  index: number;
  world: ProjectWorldTheme;
  lang: Language;
  onSelectPhoto: (index: number) => void;
  aspectClass: string;
  fillHeight?: boolean;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.68,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group relative ${fillHeight ? 'h-full' : ''}`}
    >
      <button
        type="button"
        onClick={() => onSelectPhoto(index)}
        data-cursor-color={index % 2 === 0 ? world.secondaryAccent : world.accent}
        aria-label={`${photo.caption} — ${
          lang === 'es' ? 'Ampliar fotografía' : 'Expand photograph'
        }`}
        style={{ backgroundColor: world.surface }}
        className={`relative block w-full overflow-hidden p-1.5 text-left shadow-[0_22px_54px_-28px_rgba(19,32,30,0.22)] transition-transform duration-500 group-hover:z-20 group-hover:scale-[1.008] focus-visible:outline-2 ${
          fillHeight ? 'flex h-full flex-col' : ''
        }`}
      >
        <div
          className={`relative w-full overflow-hidden ${
            fillHeight ? 'h-full min-h-[380px] flex-1 lg:min-h-0' : aspectClass
          }`}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className={`${
              fillHeight ? 'lg:absolute lg:inset-0 ' : ''
            }h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
              photo.objectClass ?? 'object-center'
            }`}
          />

          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/68 via-black/26 to-transparent px-3 pb-2.5 pt-8 font-mono text-[10px] uppercase tracking-[0.08em] text-white/95 opacity-85 transition-opacity duration-300 group-hover:opacity-100">
            <span className="truncate">{photo.caption}</span>
            <span className="shrink-0 font-semibold">↗</span>
          </figcaption>
        </div>
      </button>
    </motion.figure>
  );
}

export function KimonoEditorialShowcase({
  project,
  world,
  lang,
  onSelectPhoto,
  onOpenGallery,
}: KimonoEditorialShowcaseProps) {
  const gallery = project.productionGallery ?? [];
  // Indices 0..6 compose the tight, gap-free 7-photo editorial collage; index 7 is the floating kimono
  const collagePhotos = gallery.slice(0, 7);
  const floatingPhoto = gallery[7];

  return (
    <div className="mx-auto max-w-[1260px]">
      {/* =====================================================================
          02 · TIGHT, GAP-FREE 7-PHOTO EDITORIAL COLLAGE
         ===================================================================== */}
      <section
        aria-label={
          lang === 'es'
            ? 'Collage fotográfico interior y exterior de Kimono'
            : 'Kimono interior and exterior photographic collage'
        }
        className="relative"
      >
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.11em]">
          <span style={{ color: world.secondaryAccent }} className="font-semibold">
            02 · COLLAGE — INTERIOR / EXTERIOR
          </span>
          <span style={{ color: world.muted }}>
            {lang === 'es'
              ? '07 TOMAS DE PRODUCCIÓN · CLIC PARA AMPLIAR'
              : '07 PRODUCTION FRAMES · CLICK TO EXPAND'}
          </span>
        </div>

        <div className="relative">
          {/* Soft atmospheric sky-blue & botanical-green wash unifying the collage block */}
          <div
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(ellipse at 22% 30%, rgba(112, 186, 232, 0.22) 0%, transparent 56%), radial-gradient(ellipse at 78% 68%, rgba(72, 168, 114, 0.2) 0%, transparent 56%)',
            }}
            className="pointer-events-none absolute -inset-x-6 -inset-y-4 blur-3xl"
          />

          <div
            data-testid="kimono-collage-grid"
            className="relative space-y-3 sm:space-y-3.5"
          >
            {/* ROW 1 — 3 upright portraits flush edge-to-edge */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3.5">
              {collagePhotos.slice(0, 3).map((photo, idx) => (
                <CollageFrame
                  key={photo.id}
                  photo={photo}
                  index={idx}
                  world={world}
                  lang={lang}
                  onSelectPhoto={onSelectPhoto}
                  aspectClass="aspect-[2/3]"
                  delay={idx * 0.05}
                />
              ))}
            </div>

            {/* ROW 2 — Dense asymmetric 4-photo interlocking block (subpixel flush) */}
            {collagePhotos.length >= 7 && (
              <div className="grid grid-cols-1 gap-3 sm:gap-3.5 lg:grid-cols-12 lg:items-stretch">
                <div className="lg:col-span-5">
                  <CollageFrame
                    photo={collagePhotos[3]}
                    index={3}
                    world={world}
                    lang={lang}
                    onSelectPhoto={onSelectPhoto}
                    aspectClass="aspect-[3/4]"
                    fillHeight
                    delay={0.04}
                  />
                </div>

                <div className="flex flex-col gap-3 sm:gap-3.5 lg:col-span-7">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                    <CollageFrame
                      photo={collagePhotos[4]}
                      index={4}
                      world={world}
                      lang={lang}
                      onSelectPhoto={onSelectPhoto}
                      aspectClass="aspect-[4/3]"
                      delay={0.08}
                    />
                    <CollageFrame
                      photo={collagePhotos[5]}
                      index={5}
                      world={world}
                      lang={lang}
                      onSelectPhoto={onSelectPhoto}
                      aspectClass="aspect-[4/3]"
                      delay={0.12}
                    />
                  </div>

                  <CollageFrame
                    photo={collagePhotos[6]}
                    index={6}
                    world={world}
                    lang={lang}
                    onSelectPhoto={onSelectPhoto}
                    aspectClass="aspect-[16/9]"
                    delay={0.14}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Soft sky-to-green atmospheric dissolve into the unified floating-to-unfold stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto h-16 max-w-[1260px] select-none sm:h-24"
      >
        <div
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(120, 194, 236, 0.24) 0%, rgba(72, 168, 114, 0.16) 48%, transparent 74%)',
          }}
          className="absolute inset-x-0 top-1/2 h-36 -translate-y-1/2 blur-3xl"
        />
      </div>

      {/* =====================================================================
          03 · UNIFIED SCROLL CHOREOGRAPHY:
               FLOATING KIMONO -> SMOOTH DESCENT & 3D UNFOLD INTO EXTERIOR
               TEXTILE -> SINGLE CLICK ROTATES 180° TO INTERIOR TEXTILE
         ===================================================================== */}
      <KimonoTextileUnfold
        floatingPhoto={floatingPhoto}
        world={world}
        lang={lang}
        onSelectFloatingPhoto={() => onSelectPhoto(7)}
        onOpenGallery={onOpenGallery}
      />
    </div>
  );
}
