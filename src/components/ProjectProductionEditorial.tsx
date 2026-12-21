import { motion, useReducedMotion } from 'motion/react';
import type { Project, ProjectGalleryImage } from '../data/projects';
import { UI_COPY, type Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';

interface ProjectProductionEditorialProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
  onSelectPhoto: (index: number) => void;
}

interface UnifiedPrintFrameProps {
  photo: ProjectGalleryImage;
  index: number;
  world: ProjectWorldTheme;
  lang: Language;
  aspectClass: string;
  onSelect: () => void;
  delay?: number;
  showExpandPill?: boolean;
  className?: string;
}

function UnifiedPrintFrame({
  photo,
  index,
  world,
  lang,
  aspectClass,
  onSelect,
  delay = 0,
  showExpandPill = false,
  className = '',
}: UnifiedPrintFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const plateNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        backgroundColor: world.surface,
        borderColor: world.hairline,
      }}
      className={`group flex flex-col border p-2.5 shadow-[0_24px_60px_-34px_rgba(18,24,38,0.16)] transition-transform duration-500 hover:-translate-y-1 sm:p-3 ${className}`}
    >
      <button
        type="button"
        onClick={onSelect}
        data-cursor-color={world.accent}
        aria-label={
          lang === 'es'
            ? `Ampliar placa ${plateNumber} de ${photo.alt}`
            : `Expand plate ${plateNumber}: ${photo.alt}`
        }
        className={`relative block w-full overflow-hidden bg-[#E5ECEA] text-left focus-visible:outline-2 ${aspectClass}`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover ${
            photo.objectClass ?? 'object-center'
          } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
        />
      </button>

      <figcaption className="mt-2.5 flex items-center justify-between gap-3 px-1 pb-0.5 font-mono text-[10px] uppercase tracking-[0.08em]">
        <span style={{ color: world.muted }} className="truncate">
          <span
            style={{ color: world.accentText }}
            className="mr-2 font-semibold tabular-nums"
          >
            {plateNumber}
          </span>
          {photo.caption.replace(/^\d+\s*—\s*/, '')}
        </span>

        {showExpandPill && (
          <button
            type="button"
            onClick={onSelect}
            data-cursor-color={world.accent}
            style={{
              backgroundColor: world.accent,
              color: world.accentInk,
            }}
            className="shrink-0 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-transform duration-150 hover:-translate-y-0.5"
          >
            {UI_COPY[lang].detail.expand}
          </button>
        )}
      </figcaption>
    </motion.figure>
  );
}

/**
 * Soft atmospheric color-mist difuminado bridging editorial photo acts
 * without any drawn lines or hard borders.
 */
function SoftMistBridge({
  colorA,
  colorB,
  align = 'center',
}: {
  colorA: string;
  colorB: string;
  align?: 'left' | 'center' | 'right';
}) {
  const positionClass =
    align === 'left'
      ? 'left-[8%]'
      : align === 'right'
        ? 'right-[8%]'
        : 'left-1/2 -translate-x-1/2';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto h-14 max-w-[1260px] select-none sm:h-20"
    >
      <div
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${colorA} 0%, ${colorB} 46%, transparent 74%)`,
        }}
        className={`absolute top-1/2 h-36 w-[70%] -translate-y-1/2 blur-3xl ${positionClass}`}
      />
    </div>
  );
}

/**
 * Curated unified editorial layout for a complete final fashion production series.
 * Acts flow seamlessly through soft chromatic difuminados rather than drawn lines.
 */
export function ProjectProductionEditorial({
  project,
  world,
  lang,
  onSelectPhoto,
}: ProjectProductionEditorialProps) {
  const photos = project.productionGallery ?? [];
  if (photos.length === 0) return null;

  const copy = UI_COPY[lang].detail;

  return (
    <div className="relative mx-auto max-w-[1260px]">
      {/* Series Header Strip */}
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.1em]">
        <span style={{ color: world.accentText }} className="font-semibold">
          02 ·{' '}
          {lang === 'es'
            ? 'PRODUCCIÓN FINAL — SERIE EDITORIAL UNIFICADA'
            : 'FINAL PRODUCTION — UNIFIED EDITORIAL SERIES'}
        </span>
        <span style={{ color: world.muted }} className="tabular-nums">
          {String(photos.length).padStart(2, '0')}{' '}
          {lang === 'es' ? 'PLACAS · CLIC PARA AMPLIAR' : 'PLATES · CLICK TO EXPAND'}
        </span>
      </div>

      {/* ACT I — Opening Duo (Portrait 01) + Threshold Scene (Landscape 02) & Construction Process */}
      <section className="relative z-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {photos[0] && (
          <UnifiedPrintFrame
            photo={photos[0]}
            index={0}
            world={world}
            lang={lang}
            aspectClass="aspect-[2/3]"
            showExpandPill
            onSelect={() => onSelectPhoto(0)}
            className="lg:col-span-6"
          />
        )}

        <div className="flex flex-col gap-8 lg:col-span-6 lg:pt-8">
          {photos[1] && (
            <UnifiedPrintFrame
              photo={photos[1]}
              index={1}
              world={world}
              lang={lang}
              aspectClass="aspect-[3/2]"
              delay={0.08}
              onSelect={() => onSelectPhoto(1)}
            />
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              backgroundColor: 'rgba(250, 253, 252, 0.76)',
              borderColor: world.hairline,
            }}
            className="border p-6 backdrop-blur-sm sm:p-8"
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
              {project.processNote}
            </p>
          </motion.div>
        </div>
      </section>

      <SoftMistBridge
        colorA="rgba(31, 75, 216, 0.14)"
        colorB="rgba(214, 40, 40, 0.08)"
        align="right"
      />

      {/* ACT II — Architectural Scale (Portrait 03) + Overhead Court (04) & Silhouette Diptych (05, 06) */}
      <section className="relative z-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {photos[2] && (
          <UnifiedPrintFrame
            photo={photos[2]}
            index={2}
            world={world}
            lang={lang}
            aspectClass="aspect-[2/3]"
            onSelect={() => onSelectPhoto(2)}
            className="lg:col-span-5"
          />
        )}

        <div className="flex flex-col gap-6 lg:col-span-7 lg:gap-8">
          {photos[3] && (
            <UnifiedPrintFrame
              photo={photos[3]}
              index={3}
              world={world}
              lang={lang}
              aspectClass="aspect-[3/2]"
              delay={0.06}
              onSelect={() => onSelectPhoto(3)}
            />
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
            {photos[4] && (
              <UnifiedPrintFrame
                photo={photos[4]}
                index={4}
                world={world}
                lang={lang}
                aspectClass="aspect-[2/3]"
                delay={0.1}
                onSelect={() => onSelectPhoto(4)}
              />
            )}
            {photos[5] && (
              <UnifiedPrintFrame
                photo={photos[5]}
                index={5}
                world={world}
                lang={lang}
                aspectClass="aspect-[2/3]"
                delay={0.16}
                onSelect={() => onSelectPhoto(5)}
              />
            )}
          </div>
        </div>
      </section>

      <SoftMistBridge
        colorA="rgba(214, 40, 40, 0.12)"
        colorB="rgba(31, 75, 216, 0.09)"
        align="left"
      />

      {/* ACT III — Intimate Portrait (07) + Macro Stitched Headgear (08) */}
      <section className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {photos[6] && (
          <UnifiedPrintFrame
            photo={photos[6]}
            index={6}
            world={world}
            lang={lang}
            aspectClass="aspect-[3/2]"
            onSelect={() => onSelectPhoto(6)}
            className="lg:col-span-7"
          />
        )}
        {photos[7] && (
          <UnifiedPrintFrame
            photo={photos[7]}
            index={7}
            world={world}
            lang={lang}
            aspectClass="aspect-[3/2]"
            delay={0.1}
            onSelect={() => onSelectPhoto(7)}
            className="lg:col-span-5 lg:mt-12"
          />
        )}
      </section>

      <SoftMistBridge
        colorA="rgba(242, 193, 158, 0.24)"
        colorB="rgba(31, 75, 216, 0.1)"
        align="center"
      />

      {/* ACT IV — Look II Profile & Back (09, 10) + Court Line #5 Stillness Anchor (11) */}
      <section className="relative z-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-7 lg:gap-8">
          {photos[8] && (
            <UnifiedPrintFrame
              photo={photos[8]}
              index={8}
              world={world}
              lang={lang}
              aspectClass="aspect-[3/2]"
              onSelect={() => onSelectPhoto(8)}
            />
          )}
          {photos[9] && (
            <UnifiedPrintFrame
              photo={photos[9]}
              index={9}
              world={world}
              lang={lang}
              aspectClass="aspect-[3/2]"
              delay={0.08}
              onSelect={() => onSelectPhoto(9)}
            />
          )}
        </div>

        {photos[10] && (
          <UnifiedPrintFrame
            photo={photos[10]}
            index={10}
            world={world}
            lang={lang}
            aspectClass="aspect-[2/3]"
            delay={0.12}
            onSelect={() => onSelectPhoto(10)}
            className="lg:col-span-5 lg:mt-10"
          />
        )}
      </section>
    </div>
  );
}
