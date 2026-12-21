import { Maximize2 } from 'lucide-react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import {
  ESPADA_SYSTEM_CUTOUT,
  ESPADA_SYSTEM_NOTES,
  ESPADA_SYSTEM_ORIGINAL,
} from '../utils/espadaData';

interface EspadaSystemStageProps {
  world: ProjectWorldTheme;
  lang: Language;
  onOpenSystemLightbox: (src: string, title: string, caption: string) => void;
}

/**
 * Stage 3 of SIEMPRE QUISE UNA ESPADA:
 * Full overhead presentation of the complete sculptural system ("el sistema en completo")
 * rendered cleanly as an unframed studio cutout over warm parchment, with lightbox zoom
 * and a concise 4-part material anatomy index underneath.
 */
export function EspadaSystemStage({
  world,
  lang,
  onOpenSystemLightbox,
}: EspadaSystemStageProps) {
  const systemTitle =
    lang === 'es'
      ? 'Sistema completo — Siempre quise una espada'
      : 'Complete System — I Always Wanted a Sword';
  const systemCaption =
    lang === 'es'
      ? 'Vista cenital del conjunto completo: espada de hoja de palmera, peto, escudo, yelmo, arco alado, greba y detalles en globos de látex sin inflar y silicona azul con color.'
      : 'Overhead view of the complete system: palm-leaf sword, breastplate, buckler, folded helm, winged bow, greave & details in uninflated latex balloons and tinted blue silicone.';

  return (
    <section
      data-testid="espada-system-stage"
      aria-label={
        lang === 'es'
          ? 'El sistema completo'
          : 'The complete system'
      }
      className="mx-auto max-w-[1320px] pt-6 pb-8 sm:pt-10 sm:pb-12"
    >
      {/* Section Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#DFD2C0] pb-4 text-[#1F1610]">
        <div>
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
          >
            {lang === 'es'
              ? '03 · EL SISTEMA COMPLETO'
              : '03 · THE COMPLETE SYSTEM'}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-[0.95] tracking-tight sm:text-4xl">
            {lang === 'es'
              ? 'Anatomía del conjunto'
              : 'Anatomy of the Full System'}
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#5A4A3C] sm:text-sm">
            {lang === 'es'
              ? 'Todas las piezas reunidas como un solo cuerpo modulable: materia vegetal cruda, tensión elástica y herrajes de protección.'
              : 'Every piece gathered as one modular body: raw botanical matter, elastic tension and protective hardware.'}
          </p>
        </div>

        <button
          type="button"
          data-testid="espada-open-system-lightbox"
          onClick={() =>
            onOpenSystemLightbox(
              ESPADA_SYSTEM_ORIGINAL,
              systemTitle,
              systemCaption,
            )
          }
          className="inline-flex min-h-[36px] items-center gap-2 border border-[#D4C3AE] bg-[#FFFFFF] px-4 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#1F1610] transition-colors hover:bg-[#F3E9DC] whitespace-nowrap"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          {lang === 'es' ? 'VER EN DETALLE' : 'EXPAND VIEW'}
        </button>
      </div>

      {/* Main Complete-System Gallery Plate */}
      <div className="relative border border-[#DDD1C0] bg-[#FBF7F0]/86 px-4 py-8 sm:px-10 sm:py-12">
        <button
          type="button"
          data-testid="espada-system-plate-button"
          onClick={() =>
            onOpenSystemLightbox(
              ESPADA_SYSTEM_ORIGINAL,
              systemTitle,
              systemCaption,
            )
          }
          aria-label={
            lang === 'es'
              ? 'Ampliar fotografía completa del sistema Siempre quise una espada'
              : 'Expand complete system photograph of I Always Wanted a Sword'
          }
          data-cursor-color={world.accent}
          className="group relative block w-full cursor-zoom-in text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D12B2B]"
        >
          <img
            src={ESPADA_SYSTEM_CUTOUT}
            alt={systemTitle}
            referrerPolicy="no-referrer"
            style={{
              filter:
                'drop-shadow(0 22px 28px rgba(36, 24, 14, 0.16)) drop-shadow(0 5px 10px rgba(36, 24, 14, 0.08))',
            }}
            className="mx-auto max-h-[68vh] w-full max-w-[1120px] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />

          <span className="pointer-events-none mt-5 flex items-center justify-between border-t border-[#E6DAC8] pt-3 font-mono text-[10px] uppercase tracking-[0.11em] text-[#6A5848]">
            <span>
              {lang === 'es'
                ? 'REGISTRO DE CONJUNTO · 10 COMPONENTES MODULARES'
                : 'FULL SYSTEM PLATE · 10 MODULAR COMPONENTS'}
            </span>
            <span className="font-semibold text-[#1F1610] transition-colors group-hover:text-[#9E1F1F]">
              {lang === 'es' ? 'CLIC PARA AMPLIAR ↗' : 'CLICK TO EXPAND ↗'}
            </span>
          </span>
        </button>
      </div>

      {/* 4-Column Material & Construction Anatomy */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ESPADA_SYSTEM_NOTES.map((note) => (
          <div
            key={note.code}
            className="border border-[#E2D5C3] bg-[#FFFDF9]/90 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#736252]">
                {note.code}
              </span>
              <span
                aria-hidden="true"
                style={{ backgroundColor: note.swatch }}
                className="h-2.5 w-2.5 shrink-0 border border-black/15"
              />
            </div>
            <h3 className="mt-2 font-display text-sm font-bold uppercase tracking-tight text-[#1F1610]">
              {note.label[lang]}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#5A4A3C]">
              {note.detail[lang]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
