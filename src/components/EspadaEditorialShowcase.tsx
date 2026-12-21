import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import { EspadaObjectsStage } from './EspadaObjectsStage';
import { EspadaSystemStage } from './EspadaSystemStage';
import { EspadaBodyStage } from './EspadaBodyStage';
import { EspadaFlipbookStage } from './EspadaFlipbookStage';

interface EspadaEditorialShowcaseProps {
  world: ProjectWorldTheme;
  lang: Language;
  onOpenLightbox: (src: string, title: string, caption?: string) => void;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

/**
 * Full visual progression after the contour hero for Project 00-7:
 * 1) Interactive suspended cutouts space (9 objects)
 * 2) The complete assembled system ("el sistema en completo")
 * 3) On-body photography mosaic in the backyard patio (7 photographs)
 * 4) Interactive 46-page square artist-book flipbook
 */
export function EspadaEditorialShowcase({
  world,
  lang,
  onOpenLightbox,
  onOpenGallery,
}: EspadaEditorialShowcaseProps) {
  return (
    <div className="space-y-8 sm:space-y-12">
      <EspadaObjectsStage
        world={world}
        lang={lang}
        onInspectObject={(item) =>
          onOpenLightbox(
            item.image,
            `${item.code} · ${item.title[lang]}`,
            item.subtitle[lang],
          )
        }
      />

      {/* Quiet vertical transition bridge */}
      <div
        aria-hidden="true"
        className="mx-auto flex max-w-[1320px] items-center gap-4 px-1"
      >
        <div className="h-px flex-1 bg-[#D8CBB8]" />
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7D6B5B]">
          {lang === 'es' ? 'DEL OBJETO AL SISTEMA' : 'FROM OBJECT TO SYSTEM'}
        </span>
        <div className="h-px flex-1 bg-[#D8CBB8]" />
      </div>

      <EspadaSystemStage
        world={world}
        lang={lang}
        onOpenSystemLightbox={(src, title, caption) =>
          onOpenLightbox(src, title, caption)
        }
      />

      {/* Quiet transition bridge into the backyard on-body series */}
      <div
        aria-hidden="true"
        className="mx-auto flex max-w-[1320px] items-center gap-4 px-1"
      >
        <div className="h-px flex-1 bg-[#CEC6BA]" />
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#695F55]">
          {lang === 'es' ? 'DEL SISTEMA AL CUERPO' : 'FROM SYSTEM TO BODY'}
        </span>
        <div className="h-px flex-1 bg-[#CEC6BA]" />
      </div>

      <EspadaBodyStage
        world={world}
        lang={lang}
        onOpenGallery={onOpenGallery}
      />

      {/* Quiet transition bridge into the 46-page artist book flipbook */}
      <div
        aria-hidden="true"
        className="mx-auto flex max-w-[1320px] items-center gap-4 px-1"
      >
        <div className="h-px flex-1 bg-[#CEC6BA]" />
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#695F55]">
          {lang === 'es' ? 'DEL CUERPO AL LIBRO' : 'FROM BODY TO BOOK'}
        </span>
        <div className="h-px flex-1 bg-[#CEC6BA]" />
      </div>

      <EspadaFlipbookStage
        world={world}
        lang={lang}
        onOpenGallery={onOpenGallery}
      />
    </div>
  );
}
