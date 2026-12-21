import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Project } from '../data/projects';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import { DescansoConceptStudy } from './DescansoConceptStudy';
import type {
  DescansoSectionStage,
  DescansoStripeMoodId,
  DescansoStripePalette,
} from '../utils/descansoStripes';

interface DescansoEditorialShowcaseProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
  activePalette: DescansoStripePalette;
  onSectionChange: (section: DescansoSectionStage) => void;
  onMoodOverride: (mood: DescansoStripeMoodId | null) => void;
  onSelectPhoto: (index: number) => void;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

const PHOTO_STRIPE_MOODS: Array<{
  mood: DescansoStripeMoodId;
  tag: Record<Language, string>;
}> = [
  {
    mood: 'butter-blue',
    tag: { es: 'ACOLCHADO & DESCANSO', en: 'QUILT & REST' },
  },
  {
    mood: 'sky-terracotta',
    tag: { es: 'ENVOLVENTE TRASLÚCIDA', en: 'TRANSLUCENT VEIL' },
  },
  {
    mood: 'blush-ticking',
    tag: { es: 'ROSA & CINTAS', en: 'BLUSH & RIBBONS' },
  },
  {
    mood: 'blush-ticking',
    tag: { es: 'BOLSILLO & FRUNCE', en: 'GATHERED POCKET' },
  },
  {
    mood: 'sage-rhythm',
    tag: { es: 'ALMOHADÓN & CALMA', en: 'PILLOW & CALM' },
  },
  {
    mood: 'butter-blue',
    tag: { es: 'REFUGIO AL SOL', en: 'SUNLIT SHELTER' },
  },
];

/**
 * Complete editorial flow for Project 5 ("Poética Constructiva · Un buen descanso"):
 *  - Concise, unframed draggable Inspiration & Bedding Resources study
 *  - Balanced 6-photo production gallery whose scroll bands & photo hovers
 *    dynamically drive the hand-painted watercolor striped background.
 */
export function DescansoEditorialShowcase({
  project,
  world,
  lang,
  activePalette,
  onSectionChange,
  onMoodOverride,
  onSelectPhoto,
  onOpenGallery,
}: DescansoEditorialShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const studySentinelRef = useRef<HTMLDivElement>(null);
  const upperGalleryRef = useRef<HTMLDivElement>(null);
  const lowerGalleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const entriesMap = new Map<Element, DescansoSectionStage>();
    const studyEl = studySentinelRef.current;
    const upperEl = upperGalleryRef.current;
    const lowerEl = lowerGalleryRef.current;

    if (studyEl) entriesMap.set(studyEl, 'study');
    if (upperEl) entriesMap.set(upperEl, 'gallery-upper');
    if (lowerEl) entriesMap.set(lowerEl, 'gallery-lower');

    const updateFromScroll = () => {
      const vh = window.innerHeight || 900;
      const focusY = vh * 0.45;

      const lowerRect = lowerEl?.getBoundingClientRect();
      if (lowerRect && lowerRect.top <= focusY) {
        onSectionChange('gallery-lower');
        return;
      }
      const upperRect = upperEl?.getBoundingClientRect();
      if (upperRect && upperRect.top <= focusY) {
        onSectionChange('gallery-upper');
        return;
      }
      const studyRect = studyEl?.getBoundingClientRect();
      if (studyRect && studyRect.top <= focusY + 120) {
        onSectionChange('study');
        return;
      }
      onSectionChange('hero');
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateFromScroll);
  }, [onSectionChange]);

  const photos = project.productionGallery ?? [];

  const renderPhotoCard = (
    photoIndex: number,
    className: string,
    aspectClass: string
  ) => {
    const photo = photos[photoIndex];
    if (!photo) return null;
    const photoMood = PHOTO_STRIPE_MOODS[photoIndex % PHOTO_STRIPE_MOODS.length];

    return (
      <motion.figure
        key={photo.id}
        data-testid={`descanso-photo-${photoIndex}`}
        data-photo-mood={photoMood.mood}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => onMoodOverride(photoMood.mood)}
        onMouseLeave={() => onMoodOverride(null)}
        onFocus={() => onMoodOverride(photoMood.mood)}
        onBlur={() => onMoodOverride(null)}
        className={`group relative overflow-hidden border border-[#243442]/12 bg-white/88 p-2.5 shadow-[0_24px_60px_-34px_rgba(24,34,46,0.2)] backdrop-blur-[2px] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_32px_72px_-30px_rgba(24,34,46,0.28)] sm:p-3 ${className}`}
      >
        <button
          type="button"
          onClick={() => onSelectPhoto(photoIndex)}
          data-cursor-color={activePalette.wideStripe}
          aria-label={photo.alt}
          className="block w-full overflow-hidden text-left focus-visible:outline-2"
        >
          <div className={`relative w-full overflow-hidden ${aspectClass}`}>
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${
                photo.objectClass ?? 'object-center'
              }`}
            />
          </div>

          <figcaption className="mt-2.5 flex items-center justify-between gap-3 px-1 pb-0.5 font-mono text-[10px] uppercase tracking-[0.09em]">
            <span style={{ color: world.muted }} className="truncate">
              {photo.caption}
            </span>
            <span
              style={{ color: activePalette.accentText }}
              className="shrink-0 font-semibold transition-colors duration-500"
            >
              {photoMood.tag[lang]} ↗
            </span>
          </figcaption>
        </button>
      </motion.figure>
    );
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. Concise Unframed Inspiration & Bedding Resources Study */}
      <div ref={studySentinelRef}>
        <DescansoConceptStudy
          world={world}
          lang={lang}
          activeAccentText={activePalette.accentText}
          onMoodChange={onMoodOverride}
          onOpenGallery={onOpenGallery}
        />
      </div>

      {/* 2. Curated 6-Photo Production Sequence */}
      {photos.length > 0 && (
        <section
          data-testid="descanso-production-gallery"
          aria-label={
            lang === 'es'
              ? 'Producción fotográfica — Un buen descanso'
              : 'Editorial photography production — A good rest'
          }
          className="mx-auto max-w-[1260px]"
        >
          <div ref={upperGalleryRef} className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                style={{ color: activePalette.accentText }}
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-700"
              >
                03 · {lang === 'es' ? 'PRODUCCIÓN — UN BUEN DESCANSO' : 'PRODUCTION — A GOOD REST'}
              </p>
              <h2
                style={{ color: world.ink }}
                className="mt-1.5 font-display text-3xl font-bold uppercase leading-[1.02] tracking-[-0.02em] sm:text-4xl"
              >
                {lang === 'es'
                  ? 'Refugio, capas blandas y reposo'
                  : 'Shelter, soft layers & repose'}
              </h2>
            </div>

            <p
              style={{ color: world.muted }}
              className="rounded-sm bg-white/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.11em] backdrop-blur-[2px]"
            >
              ● {activePalette.label[lang]}
            </p>
          </div>

          <div className="space-y-6 lg:space-y-7">
            {/* Row 1: Vertical Portrait Triptych (Nightstand, Plastic Veil, Intimate Duo) */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
              {renderPhotoCard(0, '', 'aspect-[3/4]')}
              {renderPhotoCard(1, '', 'aspect-[3/4]')}
              {renderPhotoCard(2, '', 'aspect-[3/4]')}
            </div>

            {/* Row 2: Horizontal Diptych (Gathered Pockets + Resting on Pillows) */}
            <div
              ref={lowerGalleryRef}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7"
            >
              {renderPhotoCard(3, '', 'aspect-[3/2]')}
              {renderPhotoCard(4, '', 'aspect-[3/2]')}
            </div>

            {/* Row 3: Closing Sunlit Patio Panorama */}
            <div>
              {renderPhotoCard(5, '', 'aspect-[3/2] sm:h-[560px]')}
            </div>
          </div>

          {/* Closing archival credits */}
          <p
            style={{ color: world.muted }}
            className="mt-12 inline-block rounded-sm bg-white/72 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] backdrop-blur-[2px]"
          >
            {project.credits}
          </p>
        </section>
      )}
    </div>
  );
}
