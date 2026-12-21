import { motion } from 'motion/react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import { DINAMICA_PLAN_PLATES } from '../utils/dinamicaData';

interface DinamicaPlanViewProps {
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

/**
 * Stage 2 of Dinámica Constructiva:
 * Side-by-side overhead plan view ("objetos en planta") presenting both
 * catalog plates at the exact same height and on the same cool studio backdrop.
 */
export function DinamicaPlanView({
  world,
  lang,
  onOpenGallery,
}: DinamicaPlanViewProps) {
  const lightboxItems: LightboxImageItem[] = DINAMICA_PLAN_PLATES.map(
    (plate) => ({
      src: plate.src,
      alt: plate.alt[lang],
      caption: `${plate.code} — ${plate.title[lang]}`,
    })
  );

  const [cutoutPlate, tablePlate] = DINAMICA_PLAN_PLATES;

  return (
    <section
      data-testid="dinamica-plan-view"
      aria-label={
        lang === 'es'
          ? 'Objetos en planta — vista cenital'
          : 'Objects in plan view — overhead catalog'
      }
      className="relative -mx-5 my-14 px-5 py-20 sm:-mx-8 sm:my-20 sm:px-8 sm:py-24 lg:-mx-10 lg:px-10"
    >
      {/* Smooth studio drafting-table shift from warm #FAF4EE into pure architectural white and back */}
      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(180deg, rgba(250, 244, 238, 0) 0%, #FFFFFF 14%, #FFFFFF 86%, rgba(250, 244, 238, 0) 100%)',
        }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* Clean Section Label (subtitle removed per user direction) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 border-b border-[#D8BFA9]/70 pb-4"
        >
          <h2
            style={{ color: world.accentText }}
            className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            {lang === 'es'
              ? '03 · OBJETOS EN PLANTA'
              : '03 · OBJECTS IN PLAN VIEW'}
          </h2>
        </motion.div>

        {/* Both Overhead Plan Plates side-by-side at identical height & unified pale-blue studio backdrop */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* Plate 1: Transparent Cutout Catalog placed on the exact same studio sweep color as Plate 2 */}
          <motion.figure
            data-testid="dinamica-plan-plate-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col border border-[#DEC9B7] bg-[#FFFFFF] p-3 shadow-[0_24px_60px_-30px_rgba(36,14,6,0.24)] sm:p-4"
          >
            <button
              type="button"
              onClick={() => onOpenGallery(lightboxItems, 0)}
              data-cursor-color={world.accent}
              aria-label={
                lang === 'es'
                  ? `Ampliar ${cutoutPlate.title.es}`
                  : `Expand ${cutoutPlate.title.en}`
              }
              className="group relative flex flex-1 flex-col text-left focus-visible:outline-2"
            >
              <div
                style={{
                  background:
                    'linear-gradient(128deg, #E1F8FF 0%, #CEE8FF 52%, #B4D7FF 100%)',
                }}
                className="flex aspect-[3/2] w-full items-center justify-center overflow-hidden p-5 sm:p-7"
              >
                <img
                  src={cutoutPlate.src}
                  alt={cutoutPlate.alt[lang]}
                  referrerPolicy="no-referrer"
                  style={{
                    filter:
                      'drop-shadow(0 14px 18px rgba(48, 76, 108, 0.16)) drop-shadow(0 4px 8px rgba(48, 76, 108, 0.08))',
                  }}
                  className="h-full w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 px-1 pb-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B4834]">
                <span className="truncate">
                  {cutoutPlate.code} — {cutoutPlate.title[lang]}
                </span>
                <span className="shrink-0 font-semibold text-[#9A3F1B]">
                  {lang === 'es' ? 'AMPLIAR ↗' : 'EXPAND ↗'}
                </span>
              </div>
            </button>
          </motion.figure>

          {/* Plate 2: Studio Overhead Flat-Lay Photograph */}
          <motion.figure
            data-testid="dinamica-plan-plate-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col border border-[#DEC9B7] bg-[#FFFFFF] p-3 shadow-[0_24px_60px_-30px_rgba(36,14,6,0.24)] sm:p-4"
          >
            <button
              type="button"
              onClick={() => onOpenGallery(lightboxItems, 1)}
              data-cursor-color={world.secondaryAccent}
              aria-label={
                lang === 'es'
                  ? `Ampliar ${tablePlate.title.es}`
                  : `Expand ${tablePlate.title.en}`
              }
              className="group relative flex flex-1 flex-col text-left focus-visible:outline-2"
            >
              <div
                style={{
                  background:
                    'linear-gradient(128deg, #E1F8FF 0%, #CEE8FF 52%, #B4D7FF 100%)',
                }}
                className="aspect-[3/2] w-full overflow-hidden"
              >
                <img
                  src={tablePlate.src}
                  alt={tablePlate.alt[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 px-1 pb-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B4834]">
                <span className="truncate">
                  {tablePlate.code} — {tablePlate.title[lang]}
                </span>
                <span className="shrink-0 font-semibold text-[#9A3F1B]">
                  {lang === 'es' ? 'AMPLIAR ↗' : 'EXPAND ↗'}
                </span>
              </div>
            </button>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
