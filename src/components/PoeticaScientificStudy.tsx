import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import {
  POETICA_SPECIMENS,
  bringSpecimenToFront,
  buildInitialSpecimenPositions,
  clampSpecimenPosition,
  computeSpecimenCenter,
  isSpecimenClick,
  type ScientificSpecimen,
  type SpecimenPosition,
} from '../utils/scientificStudy';

interface PoeticaScientificStudyProps {
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

interface ActiveDragState {
  id: string;
  pointerId: number;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
  stageWidth: number;
  stageHeight: number;
  moved: boolean;
}

/**
 * Concise, unframed interactive entomological study (1 insect, carapace, wings, textures).
 * Specimens float freely without rectangular boxes and can be dragged smoothly by the cursor.
 */
export function PoeticaScientificStudy({
  world,
  lang,
  onOpenGallery,
}: PoeticaScientificStudyProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const [positions, setPositions] = useState<Record<string, SpecimenPosition>>(
    () => buildInitialSpecimenPositions()
  );
  const [zOrder, setZOrder] = useState<string[]>(() =>
    POETICA_SPECIMENS.map((s) => s.id)
  );
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hasMovedAny, setHasMovedAny] = useState(false);

  const dragRef = useRef<ActiveDragState | null>(null);

  const lightboxItems: LightboxImageItem[] = POETICA_SPECIMENS.map((s) => ({
    src: s.src,
    alt: s.alt[lang],
    caption: `${s.code} · ${s.title[lang]} → ${s.transferNote[lang]}`,
  }));

  const handleResetDesk = () => {
    setPositions(buildInitialSpecimenPositions());
    setZOrder(POETICA_SPECIMENS.map((s) => s.id));
    setActiveId(null);
    setHasMovedAny(false);
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    specimen: ScientificSpecimen
  ) => {
    if ((e.target as HTMLElement).closest('button[data-specimen-zoom="true"]')) {
      return;
    }
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const currentPos = positions[specimen.id] ?? {
      x: specimen.initialX,
      y: specimen.initialY,
    };

    dragRef.current = {
      id: specimen.id,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: currentPos.x,
      originY: currentPos.y,
      stageWidth: rect.width,
      stageHeight: rect.height,
      moved: false,
    };

    setZOrder((prev) => bringSpecimenToFront(prev, specimen.id));
    setActiveId(specimen.id);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>,
    specimen: ScientificSpecimen
  ) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== specimen.id || drag.pointerId !== e.pointerId) {
      return;
    }

    const dxPx = e.clientX - drag.startClientX;
    const dyPx = e.clientY - drag.startClientY;

    if (!isSpecimenClick(dxPx, dyPx)) {
      drag.moved = true;
      setHasMovedAny(true);
    }

    const dxPct = (dxPx / drag.stageWidth) * 100;
    const dyPct = (dyPx / drag.stageHeight) * 100;

    const clamped = clampSpecimenPosition(
      drag.originX + dxPct,
      drag.originY + dyPct,
      specimen.widthPct,
      specimen.heightPct
    );

    setPositions((prev) => ({
      ...prev,
      [specimen.id]: clamped,
    }));
  };

  const handlePointerUpOrCancel = (
    e: React.PointerEvent<HTMLDivElement>,
    specimen: ScientificSpecimen
  ) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== specimen.id || drag.pointerId !== e.pointerId) {
      return;
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setActiveId(null);
  };

  return (
    <section
      aria-label={
        lang === 'es'
          ? 'Estudio científico resumido: insecto y traje de moto'
          : 'Concise scientific study: insect and motorcycle suit'
      }
      className="mx-auto max-w-[1260px]"
    >
      {/* Compact Header */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"
          >
            02 ·{' '}
            {lang === 'es'
              ? 'ESTUDIO — INSECTO ↔ TRAJE DE MOTO'
              : 'STUDY — INSECT ↔ MOTO SUIT'}
          </p>
          <h2
            style={{ color: world.ink }}
            className="mt-1.5 font-display text-2xl font-bold uppercase leading-[1.04] tracking-[-0.02em] sm:text-3xl"
          >
            {lang === 'es'
              ? 'Caparazón, alas, morfología y texturas'
              : 'Carapace, wings, morphology & textures'}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span
            style={{ color: world.muted }}
            className="hidden font-mono text-[10px] uppercase tracking-[0.11em] opacity-80 lg:inline"
          >
            {lang === 'es' ? 'ARRASTRÁ LAS PIEZAS' : 'DRAG SPECIMENS'}
          </span>

          <button
            type="button"
            onClick={handleResetDesk}
            data-cursor-color={world.accent}
            style={{
              backgroundColor: hasMovedAny ? world.accent : 'transparent',
              color: hasMovedAny ? world.accentInk : world.muted,
              borderColor: hasMovedAny ? world.accent : world.hairline,
            }}
            className="hidden min-h-[32px] items-center border px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-all duration-200 hover:opacity-85 lg:inline-flex"
          >
            {lang === 'es' ? 'REORGANIZAR ↺' : 'RESET ↺'}
          </button>
        </div>
      </div>

      {/* =====================================================================
          DESKTOP UNFRAMED FLOATING SCIENTIFIC STUDY (ZERO SQUARE BOXES)
         ===================================================================== */}
      <div
        ref={stageRef}
        data-testid="scientific-study-stage"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(184, 85, 126, 0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        className="relative hidden h-[540px] w-full overflow-hidden select-none lg:block xl:h-[580px]"
      >
        {/* Whisper-subtle SVG anatomical callout lines converging at center */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        >
          <line
            x1="50"
            y1="8"
            x2="50"
            y2="92"
            stroke="rgba(184, 85, 126, 0.24)"
            strokeWidth="0.16"
            strokeDasharray="0.9 1.1"
          />
          {POETICA_SPECIMENS.map((specimen) => {
            const pos = positions[specimen.id] ?? {
              x: specimen.initialX,
              y: specimen.initialY,
            };
            const center = computeSpecimenCenter(
              pos,
              specimen.widthPct,
              specimen.heightPct
            );
            const isActive = activeId === specimen.id;

            return (
              <g key={`wire-${specimen.id}`}>
                <line
                  x1={center.x}
                  y1={center.y}
                  x2={50}
                  y2={specimen.spineAnchorY}
                  stroke={isActive ? '#D96B99' : 'rgba(184, 85, 126, 0.34)'}
                  strokeWidth={isActive ? '0.26' : '0.15'}
                  strokeDasharray={isActive ? undefined : '0.6 0.8'}
                />
                <circle
                  cx={50}
                  cy={specimen.spineAnchorY}
                  r={isActive ? '0.52' : '0.35'}
                  fill="#E488AE"
                  opacity={isActive ? 1 : 0.72}
                />
              </g>
            );
          })}
        </svg>

        {/* Unframed Freely Draggable Organic Specimens */}
        {POETICA_SPECIMENS.map((specimen, idx) => {
          const pos = positions[specimen.id] ?? {
            x: specimen.initialX,
            y: specimen.initialY,
          };
          const stackIdx = zOrder.indexOf(specimen.id);
          const zIndex = 10 + (stackIdx >= 0 ? stackIdx : idx);
          const isDragging = activeId === specimen.id;

          return (
            <div
              key={specimen.id}
              data-testid={`specimen-${specimen.id}`}
              data-pos-x={pos.x}
              data-pos-y={pos.y}
              onPointerDown={(e) => handlePointerDown(e, specimen)}
              onPointerMove={(e) => handlePointerMove(e, specimen)}
              onPointerUp={(e) => handlePointerUpOrCancel(e, specimen)}
              onPointerCancel={(e) => handlePointerUpOrCancel(e, specimen)}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                width: `${specimen.widthPct}%`,
                zIndex,
                transform: `rotate(${isDragging ? 0 : specimen.restRotateDeg}deg) scale(${
                  isDragging ? 1.04 : 1
                })`,
                transition: isDragging
                  ? 'transform 160ms ease'
                  : 'left 320ms cubic-bezier(0.22,1,0.36,1), top 320ms cubic-bezier(0.22,1,0.36,1), transform 240ms ease',
              }}
              className={`group absolute flex flex-col items-center touch-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* Unframed Organic Image Cutout */}
              <div className="relative w-full">
                <img
                  src={specimen.src}
                  alt={specimen.alt[lang]}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`pointer-events-none mx-auto w-full object-contain transition-[filter] duration-300 ${
                    specimen.isWideStrip
                      ? 'max-h-[112px] mix-blend-multiply'
                      : specimen.id === 'sci-dorsal'
                        ? 'max-h-[250px] drop-shadow-[0_20px_28px_rgba(32,38,30,0.18)]'
                        : 'max-h-[195px] drop-shadow-[0_18px_26px_rgba(32,38,30,0.18)]'
                  }`}
                />
              </div>

              {/* Whisper-Clean Floating Scientific Label (zero square border) */}
              <div className="mt-2 flex items-center gap-2 text-center font-mono text-[9.5px] uppercase tracking-[0.11em]">
                <span
                  style={{ color: world.accentText }}
                  className="font-semibold"
                >
                  {specimen.code}
                </span>
                <span style={{ color: world.muted }}>
                  → {specimen.transferNote[lang]}
                </span>
                <button
                  type="button"
                  data-specimen-zoom="true"
                  onClick={() => onOpenGallery(lightboxItems, idx)}
                  aria-label={
                    lang === 'es'
                      ? `Ampliar ${specimen.title.es}`
                      : `Expand ${specimen.title.en}`
                  }
                  style={{ color: world.accentText }}
                  className="px-1 font-bold opacity-60 transition-opacity hover:opacity-100"
                >
                  ↗
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* =====================================================================
          MOBILE / TABLET UNFRAMED FLOW
         ===================================================================== */}
      <div className="grid grid-cols-1 gap-8 py-4 sm:grid-cols-2 lg:hidden">
        {POETICA_SPECIMENS.map((specimen, idx) => (
          <motion.div
            key={`mobile-${specimen.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="flex flex-col items-center text-center"
          >
            <button
              type="button"
              onClick={() => onOpenGallery(lightboxItems, idx)}
              aria-label={specimen.alt[lang]}
              className="block w-full focus-visible:outline-2"
            >
              <img
                src={specimen.src}
                alt={specimen.alt[lang]}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className={`mx-auto max-h-48 w-full object-contain ${
                  specimen.isWideStrip ? 'mix-blend-multiply' : ''
                }`}
              />
            </button>
            <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.11em]">
              <span
                style={{ color: world.accentText }}
                className="font-semibold"
              >
                {specimen.code}
              </span>{' '}
              <span style={{ color: world.muted }}>
                → {specimen.transferNote[lang]}
              </span>
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
