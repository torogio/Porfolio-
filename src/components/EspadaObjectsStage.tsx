import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  RotateCcw,
  X,
} from 'lucide-react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import {
  bringEspadaObjectToFront,
  clampEspadaPosition,
  ESPADA_OBJECTS,
  getInitialEspadaPositions,
  hasEspadaObjectsMoved,
  type EspadaObjectItem,
  type EspadaObjectPosition,
} from '../utils/espadaData';

interface EspadaObjectsStageProps {
  world: ProjectWorldTheme;
  lang: Language;
  onInspectObject: (item: EspadaObjectItem) => void;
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
  movedPx: number;
}

const CLICK_DRAG_THRESHOLD_PX = 7;

/**
 * Stage 2 of SIEMPRE QUISE UNA ESPADA:
 * Compact single-viewport interactive space where all 9 cut-out palm,
 * metal, crimson-cord and cobalt-fiber objects float freely without frames.
 * - Drag any piece freely to rearrange the composition.
 * - Click any piece to expand it into a dedicated material & construction plate.
 */
export function EspadaObjectsStage({
  world,
  lang,
  onInspectObject,
}: EspadaObjectsStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<ActiveDragState | null>(null);

  const [positions, setPositions] = useState<
    Record<string, EspadaObjectPosition>
  >(() => getInitialEspadaPositions());
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const objectById = useMemo(() => {
    const map = new Map<string, EspadaObjectItem>();
    for (const item of ESPADA_OBJECTS) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const hasMovedAny = useMemo(
    () => hasEspadaObjectsMoved(positions),
    [positions],
  );

  const expandedItem =
    expandedIndex !== null ? ESPADA_OBJECTS[expandedIndex] ?? null : null;

  // Keyboard navigation & Escape close for the expanded piece material modal
  useEffect(() => {
    if (expandedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setExpandedIndex((prev) =>
          prev === null ? null : (prev + 1) % ESPADA_OBJECTS.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setExpandedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ESPADA_OBJECTS.length) % ESPADA_OBJECTS.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedIndex]);

  const openPieceModalById = (id: string) => {
    const idx = ESPADA_OBJECTS.findIndex((item) => item.id === id);
    if (idx >= 0) {
      setSelectedId(id);
      setExpandedIndex(idx);
    }
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
    id: string,
  ) => {
    if (event.button !== 0) return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const origin = positions[id] ?? { x: 50, y: 50, z: 1 };

    dragRef.current = {
      id,
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      originX: origin.x,
      originY: origin.y,
      stageWidth: Math.max(1, rect.width),
      stageHeight: Math.max(1, rect.height),
      movedPx: 0,
    };

    setDraggingId(id);
    setSelectedId(id);
    setPositions((prev) => bringEspadaObjectToFront(prev, id));
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
    id: string,
  ) => {
    const active = dragRef.current;
    if (!active || active.id !== id || active.pointerId !== event.pointerId) {
      return;
    }

    const dx = event.clientX - active.startClientX;
    const dy = event.clientY - active.startClientY;
    active.movedPx = Math.max(active.movedPx, Math.hypot(dx, dy));

    if (active.movedPx < CLICK_DRAG_THRESHOLD_PX) return;

    const next = clampEspadaPosition(
      active.originX + (dx / active.stageWidth) * 100,
      active.originY + (dy / active.stageHeight) * 100,
    );

    setPositions((prev) => {
      const curr = prev[id];
      if (!curr) return prev;
      return {
        ...prev,
        [id]: { ...curr, x: next.x, y: next.y },
      };
    });
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>,
    id: string,
  ) => {
    const active = dragRef.current;
    if (!active || active.id !== id || active.pointerId !== event.pointerId) {
      return;
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const wasCleanClick = active.movedPx < CLICK_DRAG_THRESHOLD_PX;
    dragRef.current = null;
    setDraggingId(null);

    if (wasCleanClick) {
      openPieceModalById(id);
    }
  };

  const handlePointerCancel = (
    event: React.PointerEvent<HTMLDivElement>,
    id: string,
  ) => {
    const active = dragRef.current;
    if (!active || active.id !== id || active.pointerId !== event.pointerId) {
      return;
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
    setDraggingId(null);
  };

  const handleReset = () => {
    setPositions(getInitialEspadaPositions());
    setSelectedId(null);
  };

  const activeItem =
    (draggingId ? objectById.get(draggingId) : null) ??
    (hoveredId ? objectById.get(hoveredId) : null) ??
    (selectedId ? objectById.get(selectedId) : null);

  return (
    <section
      data-testid="espada-objects-stage"
      aria-label={
        lang === 'es'
          ? 'Objetos expuestos — espacio interactivo'
          : 'Exhibited objects — interactive floating space'
      }
      className="mx-auto max-w-[1320px] py-4 sm:py-6"
    >
      {/* Compact Editorial Header */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-[#DFD2C0] pb-3.5 text-[#1F1610]">
        <div>
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
          >
            {lang === 'es'
              ? '02 · OBJETOS EXPUESTOS'
              : '02 · EXHIBITED OBJECTS'}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-[0.95] tracking-tight sm:text-3xl">
            {lang === 'es' ? 'Piezas recortadas en suspensión' : 'Suspended Cutout Pieces'}
          </h2>
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#5A4A3C] sm:text-sm">
            {lang === 'es'
              ? 'Arrastrá cada pieza para moverla o hacé clic sobre ella para expandirla y conocer sus materiales.'
              : 'Drag any piece to reposition it, or click directly to expand its material and construction breakdown.'}
          </p>
        </div>

        <button
          type="button"
          data-testid="espada-reset-objects"
          onClick={handleReset}
          disabled={!hasMovedAny}
          className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#D4C3AE] bg-[#FFFFFF]/95 px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#1F1610] transition-colors hover:bg-[#F3E9DC] disabled:opacity-40 whitespace-nowrap"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          {lang === 'es' ? 'REORDENAR' : 'RESET LAYOUT'}
        </button>
      </div>

      {/* Compact Interactive Floating Field */}
      <div
        ref={stageRef}
        data-testid="espada-floating-canvas"
        className="relative h-[470px] w-full overflow-hidden border border-[#DFD2C0] bg-[#FBF7F0]/86 select-none sm:h-[520px] lg:h-[560px]"
      >
        {/* Subtle gallery calibration crosshairs in corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-dashed border-[#D9CBB8]/55"
        />

        {ESPADA_OBJECTS.map((item) => {
          const pos = positions[item.id] ?? { x: item.x, y: item.y, z: 1 };
          const isDragging = draggingId === item.id;
          const isHovered = hoveredId === item.id;
          const isSelected = selectedId === item.id;

          return (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-label={
                lang === 'es'
                  ? `Expandir ${item.code} ${item.title.es} — ver materiales`
                  : `Expand ${item.code} ${item.title.en} — inspect materials`
              }
              data-testid={`espada-object-${item.id}`}
              data-x-pct={pos.x.toFixed(1)}
              data-y-pct={pos.y.toFixed(1)}
              onPointerDown={(e) => handlePointerDown(e, item.id)}
              onPointerMove={(e) => handlePointerMove(e, item.id)}
              onPointerUp={(e) => handlePointerUp(e, item.id)}
              onPointerCancel={(e) => handlePointerCancel(e, item.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openPieceModalById(item.id);
                }
              }}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() =>
                setHoveredId((prev) => (prev === item.id ? null : prev))
              }
              data-cursor-color={item.accent}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                zIndex: isDragging ? 50 : pos.z,
                transform: 'translate(-50%, -50%)',
                transition: isDragging
                  ? 'none'
                  : 'left 380ms cubic-bezier(0.22, 1, 0.36, 1), top 380ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className={`absolute touch-none focus-visible:outline-2 ${
                isDragging ? 'cursor-grabbing' : 'cursor-pointer'
              }`}
            >
              <div
                style={
                  prefersReducedMotion || isDragging
                    ? undefined
                    : {
                        animationDuration: `${item.floatDurationSec}s`,
                        animationDelay: `${item.floatDelaySec}s`,
                      }
                }
                className={`flex items-center justify-center ${
                  prefersReducedMotion || isDragging ? '' : 'espada-object-float'
                }`}
              >
                <div
                  style={{
                    width: `${item.widthPx}px`,
                    transform: `rotate(${
                      isDragging || isHovered ? 0 : item.tiltDeg
                    }deg) scale(${
                      isDragging ? 1.09 : isHovered || isSelected ? 1.06 : 1
                    })`,
                    transition: isDragging
                      ? 'transform 120ms ease-out'
                      : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="relative flex origin-center scale-[0.62] items-center justify-center sm:scale-[0.82] lg:scale-100"
                >
                  <img
                    src={item.image}
                    alt={`${item.code} — ${item.title[lang]}`}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    style={{
                      filter: isDragging
                        ? 'drop-shadow(0 20px 18px rgba(34, 22, 12, 0.26))'
                        : isSelected || isHovered
                          ? 'drop-shadow(0 15px 14px rgba(34, 22, 12, 0.2))'
                          : 'drop-shadow(0 10px 11px rgba(34, 22, 12, 0.14))',
                    }}
                    className="max-h-[168px] w-full object-contain pointer-events-none select-none"
                  />
                </div>
              </div>
            </div>
          );
        })}

        {/* Quiet bottom readout & inspect button */}
        <div className="absolute bottom-3 left-3 right-3 z-40 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="pointer-events-auto inline-flex max-w-full items-center gap-2 border border-[#DFD2C0] bg-[#FFFDF9]/95 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.09em] text-[#5A4A3C] shadow-sm">
            {activeItem ? (
              <>
                <span
                  style={{ color: activeItem.accent }}
                  className="font-bold shrink-0"
                >
                  {activeItem.code}
                </span>
                <span aria-hidden="true" className="text-[#C8B8A4]">
                  —
                </span>
                <span className="font-semibold text-[#1F1610] truncate">
                  {activeItem.title[lang]}
                </span>
                <span className="hidden md:inline text-[#736252] normal-case tracking-normal text-[11px] font-sans">
                  · {lang === 'es' ? 'Clic para ver materiales' : 'Click to inspect materials'}
                </span>
              </>
            ) : (
              <span>
                {lang === 'es'
                  ? '9 PIEZAS SUELTAS · ARRASTRÁ PARA MOVER O CLIC PARA VER MATERIALES'
                  : '9 LOOSE PIECES · DRAG TO MOVE OR CLICK TO INSPECT MATERIALS'}
              </span>
            )}
          </div>

          {activeItem && (
            <button
              type="button"
              data-testid="espada-inspect-active"
              onClick={() => openPieceModalById(activeItem.id)}
              aria-label={
                lang === 'es'
                  ? `Ver materiales de ${activeItem.title.es}`
                  : `Inspect materials for ${activeItem.title.en}`
              }
              className="pointer-events-auto inline-flex min-h-[30px] items-center gap-1.5 border border-[#D4C3AE] bg-[#FFFFFF]/95 px-3 font-mono text-[9.5px] font-semibold uppercase tracking-[0.09em] text-[#1F1610] shadow-sm transition-colors hover:bg-[#F3E9DC]"
            >
              <Layers className="h-3 w-3" aria-hidden="true" />
              {lang === 'es' ? 'VER MATERIALES' : 'INSPECT MATERIALS'}
            </button>
          )}
        </div>
      </div>

      {/* =====================================================================
          EXPANDED PIECE & MATERIAL EXPLANATION MODAL
          Opens on clicking any loose floating piece.
         ===================================================================== */}
      <AnimatePresence>
        {expandedItem && expandedIndex !== null && (
          <motion.div
            key="espada-object-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="espada-piece-modal-title"
            data-testid="espada-object-detail-modal"
            onClick={() => setExpandedIndex(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#18130F]/72 p-4 sm:p-6"
          >
            <motion.div
              key={expandedItem.id}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-[960px] grid-cols-1 overflow-y-auto border border-[#CFC3B2] bg-[#FAF6EF] text-[#1F1610] shadow-[0_32px_70px_-18px_rgba(16,12,8,0.55)] md:grid-cols-12 md:overflow-hidden"
            >
              {/* Close button */}
              <button
                type="button"
                data-testid="espada-object-modal-close"
                onClick={() => setExpandedIndex(null)}
                aria-label={lang === 'es' ? 'Cerrar ficha de pieza' : 'Close piece details'}
                className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center border border-[#D4C7B6] bg-[#FFFDF9] text-[#1F1610] transition-colors hover:bg-[#EFE7DB]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* LEFT PLATE: Enlarged Cutout Specimen */}
              <div className="relative flex min-h-[260px] flex-col items-center justify-center border-b border-[#DFD2C0] bg-[#F3ECE1] p-6 sm:min-h-[340px] sm:p-8 md:col-span-6 md:border-b-0 md:border-r">
                {/* Calibration corners */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 border border-dashed border-[#CEC0AC]"
                />

                <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.13em]">
                  <span
                    style={{ color: expandedItem.accent }}
                    className="font-bold"
                  >
                    {expandedItem.code}
                  </span>
                  <span className="text-[#9B8B7A]">
                    · {String(expandedIndex + 1).padStart(2, '0')} /{' '}
                    {String(ESPADA_OBJECTS.length).padStart(2, '0')}
                  </span>
                </div>

                <img
                  src={expandedItem.image}
                  alt={`${expandedItem.code} — ${expandedItem.title[lang]}`}
                  className="relative z-10 max-h-[290px] w-full object-contain drop-shadow-[0_22px_26px_rgba(32,20,10,0.22)] sm:max-h-[360px]"
                />

                <button
                  type="button"
                  onClick={() => {
                    const target = expandedItem;
                    setExpandedIndex(null);
                    onInspectObject(target);
                  }}
                  className="relative z-10 mt-4 inline-flex items-center gap-1.5 border border-[#CFC2B0] bg-[#FFFDF9]/95 px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#4E4034] transition-colors hover:bg-[#EDE4D8] hover:text-[#1F1610]"
                >
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  {lang === 'es' ? 'VER EN PANTALLA COMPLETA' : 'FULLSCREEN VIEW'}
                </button>
              </div>

              {/* RIGHT PANEL: Construction & Detailed Materials Breakdown */}
              <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-6">
                <div>
                  <p
                    style={{ color: expandedItem.accent }}
                    className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                  >
                    {expandedItem.role[lang]}
                  </p>
                  <h3
                    id="espada-piece-modal-title"
                    className="mt-1.5 pr-8 font-display text-2xl font-bold uppercase leading-[0.95] tracking-tight text-[#1F1610] sm:text-3xl"
                  >
                    {expandedItem.title[lang]}
                  </h3>

                  <p className="mt-3 text-xs leading-[1.7] text-[#4C4137] sm:text-[13.5px]">
                    {expandedItem.constructionNote[lang]}
                  </p>

                  {/* Piece-specific Material Breakdown */}
                  <div className="mt-5 border-t border-[#DFD2C0] pt-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-[#7A6959]">
                      {lang === 'es'
                        ? 'MATERIALES DE ESTA PIEZA'
                        : 'MATERIALS IN THIS PIECE'}
                    </p>

                    <ul className="mt-3 space-y-2.5">
                      {expandedItem.materials.map((mat) => (
                        <li
                          key={mat.name.es}
                          className="flex items-start gap-3 border border-[#E2D6C6] bg-[#FFFDF9] p-3"
                        >
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: mat.swatch }}
                            className="mt-1 h-3 w-3 shrink-0 border border-black/15"
                          />
                          <div className="min-w-0">
                            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#1F1610]">
                              {mat.name[lang]}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#5C4E42]">
                              {mat.detail[lang]}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Prev / Next piece navigation */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#DFD2C0] pt-4">
                  <button
                    type="button"
                    data-testid="espada-object-modal-prev"
                    onClick={() =>
                      setExpandedIndex(
                        (expandedIndex - 1 + ESPADA_OBJECTS.length) %
                          ESPADA_OBJECTS.length,
                      )
                    }
                    className="inline-flex min-h-[34px] items-center gap-1 border border-[#CFC2B0] bg-[#FFFDF9] px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#1F1610] transition-colors hover:bg-[#EFE7DB]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    {lang === 'es' ? 'ANTERIOR' : 'PREV'}
                  </button>

                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7A6959] tabular-nums">
                    {expandedItem.code}
                  </span>

                  <button
                    type="button"
                    data-testid="espada-object-modal-next"
                    onClick={() =>
                      setExpandedIndex((expandedIndex + 1) % ESPADA_OBJECTS.length)
                    }
                    className="inline-flex min-h-[34px] items-center gap-1 border border-[#1F1610] bg-[#1F1610] px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#FFFDF9] transition-colors hover:bg-[#3A2D24]"
                  >
                    {lang === 'es' ? 'SIGUIENTE' : 'NEXT'}
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
