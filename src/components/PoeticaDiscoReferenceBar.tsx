import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';

interface PoeticaDiscoReferenceBarProps {
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

interface DiscoReferencePlate {
  id: string;
  index: string;
  src: string;
  alt: Record<Language, string>;
  title: Record<Language, string>;
}

const DISCO_REFERENCE_PLATES: DiscoReferencePlate[] = [
  {
    id: 'disco-tipologias',
    index: 'REF. 01',
    src: '/assets/aistudio/poetica_disco_01_tipologias.jpg',
    alt: {
      es: 'Lámina de referencia formal de Disco Elysium: cambios tipológicos y capas',
      en: 'Disco Elysium formal reference plate: typological changes and layering',
    },
    title: {
      es: 'Cambios tipológicos & capas',
      en: 'Typological shifts & layering',
    },
  },
  {
    id: 'disco-anatomia',
    index: 'REF. 02',
    src: '/assets/aistudio/poetica_disco_02_anatomia.jpg',
    alt: {
      es: 'Lámina de referencia formal de Disco Elysium: recorridos anatómicos',
      en: 'Disco Elysium formal reference plate: anatomical trajectories',
    },
    title: {
      es: 'Recorridos anatómicos',
      en: 'Anatomical trajectories',
    },
  },
  {
    id: 'disco-catalogo',
    index: 'REF. 03',
    src: '/assets/aistudio/poetica_disco_03_catalogo.jpg',
    alt: {
      es: 'Lámina de referencia formal de Disco Elysium: catálogo de accesorios y objetos',
      en: 'Disco Elysium formal reference plate: accessory and object catalog',
    },
    title: {
      es: 'Catálogo de accesorios',
      en: 'Accessory catalog',
    },
  },
];

/**
 * Compact horizontal reference strip placed directly before the illustrated Collection.
 * Clarifies that the Disco Elysium plates were taken strictly as a formal/shape reference.
 */
export function PoeticaDiscoReferenceBar({
  world,
  lang,
  onOpenGallery,
}: PoeticaDiscoReferenceBarProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const lightboxItems: LightboxImageItem[] = DISCO_REFERENCE_PLATES.map(
    (plate) => ({
      src: plate.src,
      alt: plate.alt[lang],
      caption: `DISCO ELYSIUM (${
        lang === 'es' ? 'REFERENCIA DE FORMA' : 'FORMAL REFERENCE'
      }) — ${plate.index} · ${plate.title[lang]}`,
    })
  );

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.6));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      data-testid="disco-elysium-reference-bar"
      aria-label={
        lang === 'es'
          ? 'Referencia de forma — Disco Elysium'
          : 'Formal reference — Disco Elysium'
      }
      className="mx-auto max-w-[1260px] pt-2"
    >
      {/* Compact Single-Row Header explicitly stating "Tomado como referencia de forma" */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
          >
            04 · DISCO ELYSIUM
          </p>
          <span
            style={{
              backgroundColor: world.accent,
              color: world.accentInk,
            }}
            className="px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em]"
          >
            {lang === 'es'
              ? 'TOMADO COMO REFERENCIA DE FORMA'
              : 'TAKEN AS FORMAL REFERENCE'}
          </span>
        </div>

        {/* Compact Horizontal Strip Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            data-cursor-color={world.accent}
            aria-label={
              lang === 'es'
                ? 'Desplazar referencias hacia la izquierda'
                : 'Scroll references left'
            }
            style={{
              backgroundColor: world.surface,
              borderColor: world.hairline,
              color: world.ink,
            }}
            className="flex h-8 w-8 items-center justify-center border font-mono text-xs transition-colors hover:opacity-80"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollTrack('next')}
            data-cursor-color={world.accent}
            aria-label={
              lang === 'es'
                ? 'Desplazar referencias hacia la derecha'
                : 'Scroll references right'
            }
            style={{
              backgroundColor: world.surface,
              borderColor: world.hairline,
              color: world.ink,
            }}
            className="flex h-8 w-8 items-center justify-center border font-mono text-xs transition-colors hover:opacity-80"
          >
            →
          </button>
        </div>
      </div>

      {/* Compact Horizontal Breakdown Strip */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scroll-smooth"
      >
        {DISCO_REFERENCE_PLATES.map((plate, idx) => (
          <motion.article
            key={plate.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              backgroundColor: world.surface,
              borderColor: world.hairline,
            }}
            className="group w-[72vw] shrink-0 snap-start border shadow-[0_14px_34px_-26px_rgba(32,18,24,0.18)] sm:w-[310px] lg:w-[340px]"
          >
            <button
              type="button"
              onClick={() => onOpenGallery(lightboxItems, idx)}
              data-cursor-color={world.accent}
              aria-label={plate.alt[lang]}
              className="block w-full overflow-hidden bg-white p-2 text-left focus-visible:outline-2"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-white">
                <img
                  src={plate.src}
                  alt={plate.alt[lang]}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </button>

            <div
              style={{ borderTopColor: world.hairline }}
              className="flex items-center justify-between gap-2 border-t px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p
                  style={{ color: world.accentText }}
                  className="font-mono text-[9px] font-semibold uppercase tracking-[0.11em]"
                >
                  {plate.index}
                </p>
                <h3
                  style={{ color: world.ink }}
                  className="truncate font-display text-xs font-bold uppercase tracking-tight sm:text-[13px]"
                >
                  {plate.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenGallery(lightboxItems, idx)}
                style={{ color: world.muted }}
                className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] transition-opacity hover:opacity-75"
              >
                ↗
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
