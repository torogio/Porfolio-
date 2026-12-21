import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type {
  Project,
  ProjectIllustratedCollection,
} from '../data/projects';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import { EditorialVimeoBlock } from './EditorialVimeoBlock';
import type { LightboxImageItem } from './LightboxModal';

interface UmbralProcessPlatesProps {
  project: Project;
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

type CollectionViewMode = 'front' | 'threeQuarter' | 'back' | 'both';

function IllustratedCollectionBlock({
  collection,
  world,
  lang,
  onOpenGallery,
}: {
  collection: ProjectIllustratedCollection;
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}) {
  const [viewMode, setViewMode] = useState<CollectionViewMode>('front');
  const prefersReducedMotion = useReducedMotion();

  const hasThreeQuarter = collection.layers.some((layer) =>
    Boolean(layer.threeQuarterSrc)
  );

  const allCollectionLightboxItems: LightboxImageItem[] = [];
  const layerLightboxIndices = collection.layers.map((layer) => {
    const frontIdx = allCollectionLightboxItems.length;
    allCollectionLightboxItems.push({
      src: layer.frontSrc,
      alt: layer.frontAlt,
      caption: `${collection.title[lang]} — ${layer.label[lang]} (${
        lang === 'es' ? 'FRENTE' : 'FRONT'
      })`,
    });

    let threeQuarterIdx = frontIdx;
    if (layer.threeQuarterSrc) {
      threeQuarterIdx = allCollectionLightboxItems.length;
      allCollectionLightboxItems.push({
        src: layer.threeQuarterSrc,
        alt: layer.threeQuarterAlt ?? layer.frontAlt,
        caption: `${collection.title[lang]} — ${layer.label[lang]} (3/4)`,
      });
    }

    const backIdx = allCollectionLightboxItems.length;
    allCollectionLightboxItems.push({
      src: layer.backSrc,
      alt: layer.backAlt,
      caption: `${collection.title[lang]} — ${layer.label[lang]} (${
        lang === 'es' ? 'ESPALDA' : 'BACK'
      })`,
    });

    return { frontIdx, threeQuarterIdx, backIdx };
  });

  const modes: Array<{ id: CollectionViewMode; label: string }> = [
    { id: 'front', label: lang === 'es' ? 'FRENTE' : 'FRONT' },
    ...(hasThreeQuarter ? [{ id: 'threeQuarter' as const, label: '3/4' }] : []),
    { id: 'back', label: lang === 'es' ? 'ESPALDA' : 'BACK' },
    {
      id: 'both',
      label: hasThreeQuarter
        ? lang === 'es'
          ? 'TODAS'
          : 'ALL'
        : lang === 'es'
          ? 'AMBOS'
          : 'BOTH',
    },
  ];

  const isMinimal = Boolean(collection.minimalHeader);
  const matchesWorldAccent =
    collection.accentColor.toLowerCase() === world.accent.toLowerCase();
  const labelAccentColor = matchesWorldAccent
    ? world.accentText
    : collection.accentColor;
  const activeButtonTextColor = matchesWorldAccent
    ? world.accentInk
    : '#FFFFFF';

  return (
    <div
      style={{
        background: `linear-gradient(180deg, rgba(255,255,255,0) 0%, ${collection.tintBg} 12%, ${collection.tintBg} 88%, rgba(255,255,255,0) 100%)`,
      }}
      className="relative py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        {/* Collection Header & Front/Back View Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            {isMinimal ? (
              <>
                <p
                  style={{ color: labelAccentColor }}
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  {collection.sectionNumber ?? '05'} ·{' '}
                  {lang === 'es' ? 'DISEÑO EN DIBUJO' : 'ILLUSTRATED DESIGNS'}
                </p>
                <h2
                  style={{ color: world.ink }}
                  className="mt-2 font-display text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] sm:text-5xl"
                >
                  {collection.title[lang]}
                </h2>
              </>
            ) : (
              <>
                <p
                  style={{ color: labelAccentColor }}
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
                >
                  {collection.sectionNumber
                    ? `${collection.sectionNumber} · ${
                        lang === 'es' ? 'DISEÑO EN DIBUJO' : 'ILLUSTRATED DESIGNS'
                      }`
                    : `${lang === 'es' ? 'COLECCIÓN' : 'COLLECTION'} ${collection.index}`}
                </p>
                <h3
                  style={{ color: world.ink }}
                  className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.02em] sm:text-5xl"
                >
                  {collection.title[lang]}
                </h3>
                <p
                  style={{ color: world.muted }}
                  className="mt-2 max-w-2xl text-sm leading-relaxed"
                >
                  {collection.subtitle[lang]}
                </p>
              </>
            )}
          </div>

          <div
            role="group"
            aria-label={
              lang === 'es'
                ? `Vista de ${collection.title.es}`
                : `View mode for ${collection.title.en}`
            }
            className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em]"
          >
            {modes.map((mode) => {
              const active = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setViewMode(mode.id)}
                  aria-pressed={active}
                  data-cursor-color={collection.accentColor}
                  style={
                    active
                      ? {
                          backgroundColor: collection.accentColor,
                          color: activeButtonTextColor,
                        }
                      : {
                          backgroundColor: 'rgba(255,255,255,0.75)',
                          color: world.muted,
                        }
                  }
                  className="min-h-[34px] px-3.5 font-semibold transition-all duration-200 hover:opacity-90"
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Illustrated Plates */}
        <div className="mt-10 space-y-10">
          {collection.layers.map((layer, layerIndex) => {
            const { frontIdx, threeQuarterIdx, backIdx } =
              layerLightboxIndices[layerIndex];

            const activeSrc =
              viewMode === 'front'
                ? layer.frontSrc
                : viewMode === 'threeQuarter' && layer.threeQuarterSrc
                  ? layer.threeQuarterSrc
                  : layer.backSrc;
            const activeAlt =
              viewMode === 'front'
                ? layer.frontAlt
                : viewMode === 'threeQuarter' && layer.threeQuarterSrc
                  ? layer.threeQuarterAlt ?? layer.frontAlt
                  : layer.backAlt;
            const activeIdx =
              viewMode === 'front'
                ? frontIdx
                : viewMode === 'threeQuarter' && layer.threeQuarterSrc
                  ? threeQuarterIdx
                  : backIdx;

            return (
              <div key={layer.id} className="space-y-3">
                <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span
                    style={{ color: labelAccentColor }}
                    className="font-semibold tabular-nums"
                  >
                    {isMinimal ? `0${layerIndex + 1}` : layer.label[lang]}
                  </span>
                  <span style={{ color: world.muted }}>
                    {(() => {
                      const count = collection.lookCount ?? 8;
                      if (viewMode === 'front') {
                        return lang === 'es'
                          ? `FRENTE · ${count} CONJUNTOS`
                          : `FRONT · ${count} LOOKS`;
                      }
                      if (viewMode === 'threeQuarter') {
                        return lang === 'es'
                          ? `VISTA 3/4 · ${count} CONJUNTOS`
                          : `3/4 VIEW · ${count} LOOKS`;
                      }
                      if (viewMode === 'back') {
                        return lang === 'es'
                          ? `ESPALDA · ${count} CONJUNTOS`
                          : `BACK · ${count} LOOKS`;
                      }
                      return hasThreeQuarter
                        ? lang === 'es'
                          ? `FRENTE, 3/4 & ESPALDA · ${count} CONJUNTOS`
                          : `FRONT, 3/4 & BACK · ${count} LOOKS`
                        : lang === 'es'
                          ? `FRENTE & ESPALDA · ${count} CONJUNTOS`
                          : `FRONT & BACK · ${count} LOOKS`;
                    })()}
                  </span>
                </div>

                {viewMode === 'both' ? (
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenGallery(allCollectionLightboxItems, frontIdx)
                      }
                      data-cursor-color={collection.accentColor}
                      aria-label={layer.frontAlt}
                      className="group block w-full overflow-hidden bg-white/90 p-3 shadow-[0_20px_55px_-34px_rgba(18,24,38,0.14)] transition-transform duration-500 hover:-translate-y-0.5 sm:p-5"
                    >
                      <img
                        src={layer.frontSrc}
                        alt={layer.frontAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-auto w-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.015]"
                      />
                    </button>
                    {layer.threeQuarterSrc && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenGallery(
                            allCollectionLightboxItems,
                            threeQuarterIdx
                          )
                        }
                        data-cursor-color={collection.accentColor}
                        aria-label={layer.threeQuarterAlt ?? layer.frontAlt}
                        className="group block w-full overflow-hidden bg-white/90 p-3 shadow-[0_20px_55px_-34px_rgba(18,24,38,0.14)] transition-transform duration-500 hover:-translate-y-0.5 sm:p-5"
                      >
                        <img
                          src={layer.threeQuarterSrc}
                          alt={layer.threeQuarterAlt ?? layer.frontAlt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-auto w-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.015]"
                        />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        onOpenGallery(allCollectionLightboxItems, backIdx)
                      }
                      data-cursor-color={collection.accentColor}
                      aria-label={layer.backAlt}
                      className="group block w-full overflow-hidden bg-white/90 p-3 shadow-[0_20px_55px_-34px_rgba(18,24,38,0.14)] transition-transform duration-500 hover:-translate-y-0.5 sm:p-5"
                    >
                      <img
                        src={layer.backSrc}
                        alt={layer.backAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-auto w-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.015]"
                      />
                    </button>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.button
                      key={`${layer.id}-${viewMode}`}
                      type="button"
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, filter: 'blur(4px)' }
                      }
                      animate={{ opacity: 1, filter: 'blur(0px)' }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, filter: 'blur(4px)' }
                      }
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() =>
                        onOpenGallery(allCollectionLightboxItems, activeIdx)
                      }
                      data-cursor-color={collection.accentColor}
                      aria-label={activeAlt}
                      className="group block w-full overflow-hidden bg-white/90 p-3 shadow-[0_20px_55px_-34px_rgba(18,24,38,0.14)] transition-transform duration-500 hover:-translate-y-0.5 sm:p-5"
                    >
                      <img
                        src={activeSrc}
                        alt={activeAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-auto w-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.015]"
                      />
                    </motion.button>
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Renders the project's real cropped geometrales (short focused section)
 * followed by the two distinct illustrated collections emerging from the process,
 * seamlessly bridged via soft atmospheric difuminados.
 */
export function UmbralProcessPlates({
  project,
  world,
  lang,
  onOpenGallery,
}: UmbralProcessPlatesProps) {
  const prefersReducedMotion = useReducedMotion();
  const geometrales = project.geometralesGallery ?? [];
  const collections = project.illustratedCollections ?? [];
  const editorialVideo = project.editorialVideo;

  const geometralLightboxItems: LightboxImageItem[] = geometrales.map(
    (item, idx) => ({
      src: item.src,
      alt: item.alt,
      caption: `${project.title} — ${
        lang === 'es' ? 'Geometral' : 'Technical flat'
      } 0${idx + 1} · ${item.label[lang]}`,
    })
  );

  return (
    <div className="relative w-full">
      {/* Soft atmospheric difuminado from world canvas into crisp white paper for the drawings */}
      <div
        aria-hidden="true"
        style={{
          background: `linear-gradient(180deg, ${world.bg} 0%, rgba(255,255,255,0.92) 65%, #FFFFFF 100%)`,
        }}
        className="h-24 w-full sm:h-32"
      />

      {/* =====================================================================
          SHORT GEOMETRALES SECTION — ONLY the real cropped garment drawings
         ===================================================================== */}
      {geometrales.length > 0 && (
        <section
          aria-label={lang === 'es' ? 'Geometrales técnicos' : 'Technical flats'}
          className="relative bg-[#FFFFFF] pb-16 pt-2 sm:pb-24"
        >
          <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.1em]">
              <span style={{ color: world.accentText }} className="font-semibold">
                03 · {lang === 'es' ? 'GEOMETRALES' : 'TECHNICAL FLATS'}
              </span>
              <span style={{ color: world.muted }}>
                {lang === 'es'
                  ? 'PRIMERA, SEGUNDA Y TERCERA PIEL · CLIC PARA AMPLIAR'
                  : 'FIRST, SECOND & THIRD SKIN · CLICK TO EXPAND'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {geometrales.map((item, idx) => (
                <motion.figure
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col justify-between bg-[#F9FBFA] p-5 transition-colors duration-300 hover:bg-[#F2F6F5] sm:p-7"
                >
                  <button
                    type="button"
                    onClick={() => onOpenGallery(geometralLightboxItems, idx)}
                    data-cursor-color={world.accent}
                    aria-label={item.alt}
                    className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden focus-visible:outline-2"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>

                  <figcaption className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em]">
                    <span style={{ color: world.muted }}>
                      <span
                        style={{ color: world.accentText }}
                        className="mr-2 font-semibold tabular-nums"
                      >
                        0{idx + 1}
                      </span>
                      {item.label[lang]}
                    </span>
                    <span style={{ color: world.muted }} className="opacity-70">
                      ↗
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          ILLUSTRATED COLLECTIONS SECTION
         ===================================================================== */}
      {collections.length > 0 && (
        <section
          aria-label={
            lang === 'es'
              ? 'Colección ilustrada del proceso'
              : 'Illustrated collection from the process'
          }
          className="relative bg-[#FFFFFF] pt-4"
        >
          {collections.length > 1 && (
            <div className="mx-auto max-w-[1260px] px-5 pb-4 sm:px-8 lg:px-10">
              <p
                style={{ color: world.accentText }}
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
              >
                {collections[0]?.sectionNumber ?? '04'} ·{' '}
                {lang === 'es'
                  ? 'COLECCIONES DEL PROCESO — DISEÑO EN DIBUJO'
                  : 'PROCESS COLLECTIONS — ILLUSTRATED DESIGNS'}
              </p>
              <h2
                style={{ color: world.ink }}
                className="mt-3 max-w-3xl font-display text-3xl font-bold uppercase leading-[1.02] tracking-[-0.02em] sm:text-5xl"
              >
                {lang === 'es'
                  ? 'Dos líneas separadas nacidas del universo Umbral'
                  : 'Two distinct lines born from the Umbral universe'}
              </h2>
            </div>
          )}

          <div className="space-y-6">
            {collections.map((collection) => (
              <IllustratedCollectionBlock
                key={collection.id}
                collection={collection}
                world={world}
                lang={lang}
                onOpenGallery={onOpenGallery}
              />
            ))}
          </div>
        </section>
      )}

      {/* =====================================================================
          EDITORIAL VIDEO SECTION — Click-to-play HD poster -> Vimeo embed
         ===================================================================== */}
      {editorialVideo && (
        <EditorialVimeoBlock
          project={project}
          video={editorialVideo}
          world={world}
          lang={lang}
          fadeFromWhite
        />
      )}

      {/* Closing archival credits & soft difuminado back into world tint before portals */}
      <div
        style={{
          background: editorialVideo
            ? world.bg
            : `linear-gradient(180deg, #FFFFFF 0%, ${world.bg} 100%)`,
        }}
        className="pb-14 pt-6"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
          <p
            style={{ color: world.muted }}
            className="font-mono text-[11px] uppercase tracking-[0.08em]"
          >
            {project.credits}
          </p>
        </div>
      </div>
    </div>
  );
}
