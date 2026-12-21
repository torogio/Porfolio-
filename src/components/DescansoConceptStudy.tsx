import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import {
  bringSpecimenToFront,
  clampSpecimenPosition,
  computeSpecimenCenter,
  isSpecimenClick,
  type SpecimenPosition,
} from '../utils/scientificStudy';
import {
  DESCANSO_RESOURCES,
  buildInitialDescansoPositions,
  type DescansoResourceSpecimen,
  type DescansoStripeMoodId,
} from '../utils/descansoStripes';

interface DescansoConceptStudyProps {
  world: ProjectWorldTheme;
  lang: Language;
  activeAccentText: string;
  onMoodChange: (mood: DescansoStripeMoodId | null) => void;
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
 * Concise, unframed interactive Inspiration & Resources study for Project 5
 * (parallel to Project 4's insect study). Hovering or dragging any of the 4
 * bedding-resource cutouts shifts the striped background colorway in real time.
 */
export function DescansoConceptStudy({
  world,
  lang,
  activeAccentText,
  onMoodChange,
  onOpenGallery,
}: DescansoConceptStudyProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const [positions, setPositions] = useState<Record<string, SpecimenPosition>>(
    () => buildInitialDescansoPositions()
  );
  const [zOrder, setZOrder] = useState<string[]>(() =>
    DESCANSO_RESOURCES.map((s) => s.id)
  );
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hasMovedAny, setHasMovedAny] = useState(false);

  const dragRef = useRef<ActiveDragState | null>(null);

  const lightboxItems: LightboxImageItem[] = [
    ...DESCANSO_RESOURCES.map((s) => ({
      src: s.boardSrc,
      alt: s.alt[lang],
      caption: `${s.code} · ${s.title[lang]} → ${s.transferNote[lang]}`,
    })),
    {
      src: '/assets/aistudio/3.2_Concepto_24cb9f9d.jpg',
      alt:
        lang === 'es'
          ? 'Lámina de rayados pintados a mano: Un buen descanso / Un cuarto'
          : 'Hand-painted stripe study board: A Good Rest / A Room',
      caption:
        lang === 'es'
          ? '05 · UN CUARTO — ESTUDIO DE RAYADOS CROMÁTICOS'
          : '05 · A ROOM — CHROMATIC STRIPE STUDY',
    },
  ];

  const handleResetDesk = () => {
    setPositions(buildInitialDescansoPositions());
    setZOrder(DESCANSO_RESOURCES.map((s) => s.id));
    setActiveId(null);
    setHasMovedAny(false);
    onMoodChange(null);
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    specimen: DescansoResourceSpecimen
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
    onMoodChange(specimen.stripeMoodId);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>,
    specimen: DescansoResourceSpecimen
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
    specimen: DescansoResourceSpecimen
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
      data-testid="descanso-concept-study"
      aria-label={
        lang === 'es'
          ? 'Inspiración y recursos de ropa de cama'
          : 'Bedding inspiration and construction resources'
      }
      className="mx-auto max-w-[1260px]"
    >
      {/* Concise Header */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p
            style={{ color: activeAccentText }}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-700"
          >
            02 ·{' '}
            {lang === 'es'
              ? 'INSPIRACIÓN & RECURSOS — ROPA DE CAMA'
              : 'INSPIRATION & RESOURCES — BEDDING'}
          </p>
          <h2
            style={{ color: world.ink }}
            className="mt-1.5 font-display text-2xl font-bold uppercase leading-[1.04] tracking-[-0.02em] sm:text-3xl"
          >
            {lang === 'es'
              ? 'Una cama, un acolchado, elásticos y cintas'
              : 'A bed, a quilt, elastic gathering & ribbon ties'}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span
            style={{ color: world.muted }}
            className="hidden font-mono text-[10px] uppercase tracking-[0.11em] opacity-80 lg:inline"
          >
            {lang === 'es' ? 'ARRASTRÁ O RECORRÉ LAS PIEZAS' : 'DRAG OR HOVER PIECES'}
          </span>

          <button
            type="button"
            onClick={handleResetDesk}
            data-cursor-color={world.accent}
            style={{
              backgroundColor: hasMovedAny ? world.accent : 'rgba(255,255,255,0.68)',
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
          DESKTOP UNFRAMED FLOATING INSPIRATION & RESOURCES DESK
         ===================================================================== */}
      <div
        ref={stageRef}
        data-testid="descanso-study-stage"
        onMouseLeave={() => {
          if (!dragRef.current) onMoodChange(null);
        }}
        className="relative hidden h-[540px] w-full overflow-hidden select-none lg:block xl:h-[580px]"
      >
        {/* Whisper-subtle SVG editorial thread lines connecting resources */}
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
            stroke="rgba(42, 99, 148, 0.2)"
            strokeWidth="0.15"
            strokeDasharray="0.9 1.1"
          />
          {DESCANSO_RESOURCES.map((specimen) => {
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
                  stroke={isActive ? activeAccentText : 'rgba(42, 99, 148, 0.28)'}
                  strokeWidth={isActive ? '0.24' : '0.14'}
                  strokeDasharray={isActive ? undefined : '0.6 0.8'}
                />
                <circle
                  cx={50}
                  cy={specimen.spineAnchorY}
                  r={isActive ? '0.52' : '0.34'}
                  fill={activeAccentText}
                  opacity={isActive ? 1 : 0.65}
                />
              </g>
            );
          })}
        </svg>

        {/* Unframed Freely Draggable Bedding Resource Cutouts */}
        {DESCANSO_RESOURCES.map((specimen, idx) => {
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
              data-testid={`descanso-specimen-${specimen.id}`}
              data-pos-x={pos.x}
              data-pos-y={pos.y}
              onMouseEnter={() => onMoodChange(specimen.stripeMoodId)}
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
              <div className="relative w-full">
                <img
                  src={specimen.src}
                  alt={specimen.alt[lang]}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`pointer-events-none mx-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(32,42,52,0.16)] ${
                    specimen.id === 'res-cama'
                      ? 'max-h-[275px]'
                      : 'max-h-[182px]'
                  }`}
                />
              </div>

              {/* Clean floating technical note (zero square border) */}
              <div className="mt-2 flex items-center gap-1.5 whitespace-nowrap rounded-sm bg-white/82 px-2.5 py-1 text-center font-mono text-[9.5px] uppercase tracking-[0.09em] backdrop-blur-[2px]">
                <span
                  style={{ color: activeAccentText }}
                  className="font-semibold"
                >
                  {specimen.code}
                </span>
                <span style={{ color: world.ink }}>
                  → {specimen.transferNote[lang]}
                </span>
                <button
                  type="button"
                  data-specimen-zoom="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenGallery(lightboxItems, idx);
                  }}
                  aria-label={`${lang === 'es' ? 'Ampliar lámina' : 'Expand board'} ${specimen.title[lang]}`}
                  style={{ color: world.muted }}
                  className="ml-0.5 text-[10px] opacity-75 transition-opacity hover:opacity-100"
                >
                  ↗
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* =====================================================================
          MOBILE / TABLET CLEAN UNFRAMED GRID
         ===================================================================== */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:hidden">
        {DESCANSO_RESOURCES.map((specimen, idx) => (
          <motion.article
            key={`mobile-${specimen.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            onClick={() => onMoodChange(specimen.stripeMoodId)}
            className="flex flex-col items-center text-center"
          >
            <button
              type="button"
              onClick={() => onOpenGallery(lightboxItems, idx)}
              aria-label={specimen.alt[lang]}
              className="flex h-48 w-full items-center justify-center focus-visible:outline-2"
            >
              <img
                src={specimen.src}
                alt={specimen.alt[lang]}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain drop-shadow-[0_14px_22px_rgba(32,42,52,0.14)]"
              />
            </button>
            <p className="mt-2.5 rounded-sm bg-white/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]">
              <span style={{ color: activeAccentText }} className="font-semibold">
                {specimen.code}
              </span>{' '}
              <span style={{ color: world.ink }}>
                → {specimen.transferNote[lang]}
              </span>
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
