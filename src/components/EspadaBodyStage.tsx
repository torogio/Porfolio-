import { Maximize2 } from 'lucide-react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import {
  ESPADA_BODY_PHOTOS,
  type EspadaBodyPhoto,
} from '../utils/espadaData';

interface EspadaBodyStageProps {
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

/**
 * Stage 4 of SIEMPRE QUISE UNA ESPADA:
 * Compact, high-density photographic contact mosaic in the backyard patio.
 * Displays all 7 photographs cleanly across 2 balanced rows so multiple
 * frames are visible simultaneously; descriptions are intentionally hidden
 * on the page and revealed only when entering a photograph in the Lightbox.
 */
export function EspadaBodyStage({
  world,
  lang,
  onOpenGallery,
}: EspadaBodyStageProps) {
  const galleryItems: LightboxImageItem[] = ESPADA_BODY_PHOTOS.map((photo) => ({
    src: photo.src,
    alt: photo.alt[lang],
    caption: `${photo.index} · ${photo.title[lang]} — ${photo.caption[lang]}`,
  }));

  const openAt = (index: number) => {
    onOpenGallery(galleryItems, index);
  };

  const [
    totemMask,
    patioGrass,
    macroChest,
    shieldHide,
    swordProfile,
    wingedBow,
    gripMacro,
  ] = ESPADA_BODY_PHOTOS;

  const renderTile = (
    photo: EspadaBodyPhoto,
    index: number,
    heightClass: string,
    colClass = '',
  ) => (
    <div
      key={photo.id}
      data-testid={`espada-body-card-${photo.index}`}
      className={`group border border-[#CFC8BC]/90 bg-[#FFFDF9]/95 p-1.5 shadow-[0_14px_32px_-24px_rgba(24,20,16,0.22)] transition-transform duration-300 hover:-translate-y-0.5 sm:p-2 ${colClass}`}
    >
      <button
        type="button"
        onClick={() => openAt(index)}
        data-cursor-color={world.accent}
        aria-label={
          lang === 'es'
            ? `Abrir fotografía ${photo.index}: ${photo.title.es}`
            : `Open photograph ${photo.index}: ${photo.title.en}`
        }
        className={`relative block w-full overflow-hidden bg-[#DCD8D0] text-left focus-visible:outline-2 ${heightClass}`}
      >
        <img
          src={photo.src}
          alt={photo.alt[lang]}
          loading="eager"
          referrerPolicy="no-referrer"
          className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
            photo.imgClass ?? 'object-cover object-center'
          }`}
        />

        {/* Hover-only quiet index & expand cue (zero resting text/descriptions) */}
        <span className="pointer-events-none absolute right-2 top-2 inline-flex items-center gap-1 border border-white/60 bg-[#1F1610]/75 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.11em] text-[#FFFDF9] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span>{photo.index}</span>
          <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
        </span>
      </button>
    </div>
  );

  return (
    <section
      data-testid="espada-body-stage"
      aria-label={
        lang === 'es'
          ? 'En el cuerpo — producción fotográfica en el patio'
          : 'On the body — backyard photography series'
      }
      className="mx-auto max-w-[1320px] pt-4 pb-6 sm:pt-6 sm:pb-10"
    >
      {/* Compact Editorial Header */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-[#CEC6BA] pb-4 text-[#1F1610]">
        <div className="max-w-xl">
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
          >
            {lang === 'es'
              ? '04 · EN EL CUERPO — EL PATIO'
              : '04 · ON THE BODY — THE BACKYARD'}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-[0.95] tracking-tight sm:text-4xl">
            {lang === 'es'
              ? 'Producción fotográfica'
              : 'On-Body Photography'}
          </h2>
        </div>

        <button
          type="button"
          data-testid="espada-open-body-gallery"
          onClick={() => openAt(0)}
          className="inline-flex min-h-[34px] items-center gap-2 border border-[#C8BFB2] bg-[#FFFDF9]/95 px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#1F1610] transition-colors hover:bg-[#EFEAE1] whitespace-nowrap"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          {lang === 'es' ? 'VER SERIE (07)' : 'VIEW SERIES (07)'}
        </button>
      </div>

      {/* Dense 2-Row Multi-Photo Contact Mosaic (All 7 Photographs Visible Together) */}
      <div className="space-y-3 sm:space-y-3.5">
        {/* ROW 1 — Main Hero Photo (01 Máscara tótem, 6 cols) + 02 Patio (3.5/3) + 03 Macro (3) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-12">
          {renderTile(
            totemMask,
            0,
            'aspect-[4/3] lg:aspect-auto lg:h-[340px] xl:h-[370px]',
            'sm:col-span-2 lg:col-span-6',
          )}
          {renderTile(
            patioGrass,
            1,
            'aspect-[4/3] lg:aspect-auto lg:h-[340px] xl:h-[370px]',
            'lg:col-span-3',
          )}
          {renderTile(
            macroChest,
            2,
            'aspect-[4/3] lg:aspect-auto lg:h-[340px] xl:h-[370px]',
            'lg:col-span-3',
          )}
        </div>

        {/* ROW 2 — Remaining 4 photographs side by side (equal quarters on desktop) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-4">
          {renderTile(
            shieldHide,
            3,
            'aspect-[4/3] lg:aspect-auto lg:h-[230px] xl:h-[250px]',
          )}
          {renderTile(
            swordProfile,
            4,
            'aspect-[4/3] lg:aspect-auto lg:h-[230px] xl:h-[250px]',
          )}
          {renderTile(
            wingedBow,
            5,
            'aspect-[4/3] lg:aspect-auto lg:h-[230px] xl:h-[250px]',
          )}
          {renderTile(
            gripMacro,
            6,
            'aspect-[4/3] lg:aspect-auto lg:h-[230px] xl:h-[250px]',
          )}
        </div>
      </div>
    </section>
  );
}
