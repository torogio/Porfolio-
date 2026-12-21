import { motion, useReducedMotion } from 'motion/react';
import type { Project, ProjectGalleryImage } from '../data/projects';
import { UI_COPY, type Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';

interface MovimientoPhotoSequenceProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
  onSelectPhoto: (index: number) => void;
}

interface SequenceFrameProps {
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

function SequenceFrame({
  photo,
  index,
  world,
  lang,
  aspectClass,
  onSelect,
  delay = 0,
  showExpandPill = false,
  className = '',
}: SequenceFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const plateNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        backgroundColor: 'rgba(251, 253, 251, 0.84)',
      }}
      className={`group flex flex-col p-2.5 shadow-[0_28px_68px_-34px_rgba(16,32,28,0.2)] backdrop-blur-[3px] transition-transform duration-500 hover:-translate-y-1 sm:p-3 ${className}`}
    >
      <button
        type="button"
        onClick={onSelect}
        data-cursor-color={world.accent}
        aria-label={
          lang === 'es'
            ? `Ampliar secuencia ${plateNumber}: ${photo.alt}`
            : `Expand sequence ${plateNumber}: ${photo.alt}`
        }
        className={`relative block w-full overflow-hidden bg-[#E1EAE5] text-left focus-visible:outline-2 ${aspectClass}`}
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

      <figcaption className="mt-2 flex items-center justify-between gap-2 px-0.5 pb-0.5 font-mono text-[10px] uppercase tracking-[0.08em]">
        <span style={{ color: world.muted }} className="truncate">
          <span
            style={{ color: world.accentText }}
            className="mr-1.5 font-semibold tabular-nums"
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
            className="shrink-0 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-transform duration-150 hover:-translate-y-0.5"
          >
            {UI_COPY[lang].detail.expand}
          </button>
        )}
      </figcaption>
    </motion.figure>
  );
}

/**
 * Choreographic 5-plate morphological unfolding composition for MOVIMIENTO:
 * structured as a dense 2-tier editorial spread so 3–5 stages read together
 * in one continuous kinetic glance (01 -> 02 -> 03 -> 04 -> 05).
 */
export function MovimientoPhotoSequence({
  project,
  world,
  lang,
  onSelectPhoto,
}: MovimientoPhotoSequenceProps) {
  const photos = project.productionGallery ?? [];
  if (photos.length === 0) return null;

  return (
    <div
      data-testid="movimiento-photo-sequence"
      className="relative mx-auto max-w-[1340px]"
    >
      {/* Sequence Header */}
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.1em]">
        <span style={{ color: world.accentText }} className="font-semibold">
          02 ·{' '}
          {lang === 'es'
            ? 'SUCESIÓN MORFOLÓGICA — CINCO TIEMPOS'
            : 'MORPHOLOGICAL SEQUENCE — FIVE STAGES'}
        </span>
        <span style={{ color: world.muted }} className="tabular-nums">
          {String(photos.length).padStart(2, '0')}{' '}
          {lang === 'es'
            ? 'PLACAS · CLIC PARA AMPLIAR'
            : 'PLATES · CLICK TO EXPAND'}
        </span>
      </div>

      {/* TIER 1 — Three stages side-by-side: Coiled Rest (01), Radial Nucleus (02) & Horizontal Expansion (03) */}
      <section className="relative z-10 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {photos[0] && (
          <SequenceFrame
            photo={photos[0]}
            index={0}
            world={world}
            lang={lang}
            aspectClass="aspect-[4/3]"
            showExpandPill
            onSelect={() => onSelectPhoto(0)}
            className="sm:col-span-2 lg:col-span-5"
          />
        )}

        {photos[1] && (
          <SequenceFrame
            photo={photos[1]}
            index={1}
            world={world}
            lang={lang}
            aspectClass="aspect-[4/5]"
            delay={0.05}
            onSelect={() => onSelectPhoto(1)}
            className="lg:col-span-3"
          />
        )}

        {photos[2] && (
          <SequenceFrame
            photo={photos[2]}
            index={2}
            world={world}
            lang={lang}
            aspectClass="aspect-[4/3]"
            delay={0.1}
            onSelect={() => onSelectPhoto(2)}
            className="lg:col-span-4"
          />
        )}
      </section>

      {/* TIER 2 — Rising Torsion (04) & Standing Vertical Elevation (05) */}
      <section className="relative z-10 mt-4 grid grid-cols-1 items-start gap-4 sm:grid-cols-12 lg:mt-5 lg:gap-5">
        <div className="flex flex-col gap-4 sm:col-span-7 lg:col-span-7">
          {photos[3] && (
            <SequenceFrame
              photo={photos[3]}
              index={3}
              world={world}
              lang={lang}
              aspectClass="aspect-[16/10]"
              delay={0.06}
              onSelect={() => onSelectPhoto(3)}
            />
          )}

          {/* Brief fluid poetic note nestled cleanly beneath Stage 04 */}
          <p
            style={{ color: world.muted }}
            className="max-w-xl px-1 pt-1 text-sm italic leading-relaxed sm:text-[15px]"
          >
            {project.processNote}
          </p>
        </div>

        {photos[4] && (
          <SequenceFrame
            photo={photos[4]}
            index={4}
            world={world}
            lang={lang}
            aspectClass="aspect-[9/10]"
            delay={0.12}
            onSelect={() => onSelectPhoto(4)}
            className="sm:col-span-5 lg:col-span-5"
          />
        )}
      </section>
    </div>
  );
}
