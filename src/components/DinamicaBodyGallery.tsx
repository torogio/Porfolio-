import { motion } from 'motion/react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import { DINAMICA_BODY_PHOTOS } from '../utils/dinamicaData';

interface DinamicaBodyGalleryProps {
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

/**
 * Stage 3 of Dinámica Constructiva:
 * Editorial photography of the sculptural objects worn on the body ("fotos en el cuerpo").
 * Structured as a tight, balanced 3-row composition (portrait triptych -> hand/forearm pair ->
 * closing finger/fist tension diptych) floating cleanly over the terracotta fluted brick.
 */
export function DinamicaBodyGallery({
  world,
  lang,
  onOpenGallery,
}: DinamicaBodyGalleryProps) {
  const lightboxItems: LightboxImageItem[] = DINAMICA_BODY_PHOTOS.map(
    (photo) => ({
      src: photo.src,
      alt: photo.alt[lang],
      caption: photo.caption[lang],
    })
  );

  const triptych = DINAMICA_BODY_PHOTOS.slice(0, 3);
  const middlePair = DINAMICA_BODY_PHOTOS.slice(3, 5);
  const closingPair = DINAMICA_BODY_PHOTOS.slice(5, 7);

  return (
    <section
      data-testid="dinamica-body-gallery"
      aria-label={
        lang === 'es'
          ? 'Fotografías en el cuerpo'
          : 'On-body editorial photography'
      }
      className="mx-auto max-w-[1320px] py-8 sm:py-14"
    >
      {/* Editorial Header */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[#E3CFC0] pb-6 text-[#221108]"
      >
        <div>
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            {lang === 'es'
              ? '04 · EN EL CUERPO'
              : '04 · ON THE BODY'}
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight sm:text-4xl">
            {lang === 'es'
              ? 'El objeto habitado'
              : 'The Inhabited Object'}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#573A2A]">
          {lang === 'es'
            ? 'Rostro, oreja, nudillos, muñeca y puños: cada pieza activa su tensión cuando el cuerpo presiona, calza o sostiene el ladrillo.'
            : 'Face, ear, knuckles, wrist, and fists: each piece activates its tension when the body presses, wears, or holds the brick.'}
        </p>
      </motion.div>

      {/* Row 1: Vertical Editorial Portrait Triptych (Visor / Ear / Knuckles) */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {triptych.map((photo, idx) => (
          <motion.figure
            key={photo.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{
              duration: 0.72,
              delay: idx * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="border border-[#E5D3C3] bg-[#FFFFFF] p-2.5 shadow-[0_22px_48px_-28px_rgba(38,16,6,0.2)]"
          >
            <button
              type="button"
              onClick={() => onOpenGallery(lightboxItems, idx)}
              data-cursor-color={world.accent}
              aria-label={photo.caption[lang]}
              className="group block w-full overflow-hidden text-left focus-visible:outline-2"
            >
              <img
                src={photo.src}
                alt={photo.alt[lang]}
                referrerPolicy="no-referrer"
                className={`aspect-[3/4] w-full object-cover ${
                  photo.objectClass ?? 'object-center'
                } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]`}
              />
            </button>
            <figcaption className="mt-2.5 px-1 pb-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6B4834]">
              {photo.caption[lang]}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Row 2: Balanced Hand & Forearm Pair (5 + 7 columns matched to same clean visual height) */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
        {middlePair.map((photo, idx) => {
          const globalIdx = 3 + idx;
          const colSpan = idx === 0 ? 'md:col-span-5' : 'md:col-span-7';
          const aspectClass =
            idx === 0 ? 'aspect-square md:aspect-[5/4.4]' : 'aspect-[4/3] md:aspect-[7/4.4]';
          return (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.72,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`${colSpan} border border-[#E5D3C3] bg-[#FFFFFF] p-2.5 shadow-[0_22px_48px_-28px_rgba(38,16,6,0.2)]`}
            >
              <button
                type="button"
                onClick={() => onOpenGallery(lightboxItems, globalIdx)}
                data-cursor-color={world.secondaryAccent}
                aria-label={photo.caption[lang]}
                className="group block w-full overflow-hidden text-left focus-visible:outline-2"
              >
                <img
                  src={photo.src}
                  alt={photo.alt[lang]}
                  referrerPolicy="no-referrer"
                  className={`${aspectClass} w-full object-cover ${
                    photo.objectClass ?? 'object-center'
                  } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]`}
                />
              </button>
              <figcaption className="mt-2.5 px-1 pb-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6B4834]">
                {photo.caption[lang]}
              </figcaption>
            </motion.figure>
          );
        })}
      </div>

      {/* Row 3: Closing Tension Diptych (Fingers Pink + Fists Yellow) */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        {closingPair.map((photo, idx) => {
          const globalIdx = 5 + idx;
          return (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.72,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border border-[#E5D3C3] bg-[#FFFFFF] p-2.5 shadow-[0_22px_48px_-28px_rgba(38,16,6,0.2)]"
            >
              <button
                type="button"
                onClick={() => onOpenGallery(lightboxItems, globalIdx)}
                data-cursor-color={world.accent}
                aria-label={photo.caption[lang]}
                className="group block w-full overflow-hidden text-left focus-visible:outline-2"
              >
                <img
                  src={photo.src}
                  alt={photo.alt[lang]}
                  referrerPolicy="no-referrer"
                  className={`aspect-[3/2] w-full object-cover ${
                    photo.objectClass ?? 'object-center'
                  } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]`}
                />
              </button>
              <figcaption className="mt-2.5 px-1 pb-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6B4834]">
                {photo.caption[lang]}
              </figcaption>
            </motion.figure>
          );
        })}
      </div>
    </section>
  );
}
