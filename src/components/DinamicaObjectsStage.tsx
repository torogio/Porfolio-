import { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import {
  bringFloatingObjectToFront,
  clampFloatingObjectPosition,
  DINAMICA_FLOATING_LAYOUT,
  DINAMICA_SINGULAR_OBJECTS,
  getInitialFloatingPositions,
  type DinamicaSingularObject,
  type FloatingObjectPosition,
} from '../utils/dinamicaData';

interface DinamicaObjectsStageProps {
  world: ProjectWorldTheme;
  lang: Language;
}

interface ActiveDragState {
  id: string;
  pointerId: number;
  startClientX: number;
  startClientY: number;
  originPos: FloatingObjectPosition;
  stageWidth: number;
  stageHeight: number;
}

/**
 * Stage 1 of Dinámica Constructiva:
 * Compact, single-viewport floating stage where all 14 loose sculptural objects
 * (13 transparent cutouts + 1 looping yellow pneumatic video piece) float gently
 * in open space and can be grabbed and moved freely by the user (zero 3D spin).
 */
export function DinamicaObjectsStage({
  world,
  lang,
}: DinamicaObjectsStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [positions, setPositions] = useState<
    Record<string, FloatingObjectPosition>
  >(() => getInitialFloatingPositions());
  const [zOrder, setZOrder] = useState<string[]>(() =>
    DINAMICA_SINGULAR_OBJECTS.map((obj) => obj.id)
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hasMovedAny, setHasMovedAny] = useState(false);

  const dragRef = useRef<ActiveDragState | null>(null);

  const layoutById = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of DINAMICA_FLOATING_LAYOUT) {
      map.set(item.id, item.widthPx);
    }
    return map;
  }, []);

  const objectById = useMemo(() => {
    const map = new Map<string, DinamicaSingularObject>();
    for (const obj of DINAMICA_SINGULAR_OBJECTS) {
      map.set(obj.id, obj);
    }
    return map;
  }, []);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
    id: string
  ) => {
    if (event.button !== 0) return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const originPos = positions[id] ?? { xPct: 50, yPct: 50 };

    dragRef.current = {
      id,
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      originPos,
      stageWidth: Math.max(1, rect.width),
      stageHeight: Math.max(1, rect.height),
    };

    setDraggingId(id);
    setZOrder((prev) => bringFloatingObjectToFront(prev, id));
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
    id: string
  ) => {
    const active = dragRef.current;
    if (!active || active.id !== id || active.pointerId !== event.pointerId) {
      return;
    }

    const dxPct = ((event.clientX - active.startClientX) / active.stageWidth) * 100;
    const dyPct = ((event.clientY - active.startClientY) / active.stageHeight) * 100;

    if (!hasMovedAny && (Math.abs(dxPct) > 0.4 || Math.abs(dyPct) > 0.4)) {
      setHasMovedAny(true);
    }

    const nextPos = clampFloatingObjectPosition({
      xPct: active.originPos.xPct + dxPct,
      yPct: active.originPos.yPct + dyPct,
    });

    setPositions((prev) => ({
      ...prev,
      [id]: nextPos,
    }));
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>,
    id: string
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
    setPositions(getInitialFloatingPositions());
    setZOrder(DINAMICA_SINGULAR_OBJECTS.map((obj) => obj.id));
    setHasMovedAny(false);
  };

  const activeCaptionObject =
    (draggingId ? objectById.get(draggingId) : null) ??
    (hoveredId ? objectById.get(hoveredId) : null);

  return (
    <section
      data-testid="dinamica-objects-stage"
      aria-label={
        lang === 'es'
          ? 'Objetos en singular — campo flotante interactivo'
          : 'Singular objects — interactive floating field'
      }
      className="mx-auto max-w-[1320px] py-4 sm:py-6"
    >
      {/* Compact Editorial Header */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-[#E3CFC0] pb-3.5 text-[#221108]">
        <div>
          <p
            style={{ color: world.accentText }}
            className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
          >
            {lang === 'es'
              ? '02 · OBJETOS EN SINGULAR'
              : '02 · SINGULAR OBJECTS'}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-[0.95] tracking-tight sm:text-3xl">
            {lang === 'es' ? 'Esculturas flotantes' : 'Floating Sculptures'}
          </h2>
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#573A2A] sm:text-sm">
            {lang === 'es'
              ? 'Agarrá y mové libremente cada objeto por el espacio.'
              : 'Grab and move each sculptural piece freely across the floating stage.'}
          </p>
        </div>

        <button
          type="button"
          data-testid="dinamica-reset-objects"
          onClick={handleReset}
          disabled={!hasMovedAny}
          className="inline-flex min-h-[34px] items-center border border-[#D8BFA9] bg-[#FFFFFF] px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#221108] transition-colors hover:bg-[#F5E7DA] disabled:opacity-40 whitespace-nowrap"
        >
          {lang === 'es' ? 'REORDENAR' : 'RESET LAYOUT'}
        </button>
      </div>

      {/* Compact Single-Viewport Draggable Floating Stage */}
      <div
        ref={stageRef}
        data-testid="dinamica-floating-canvas"
        className="relative h-[470px] w-full overflow-hidden border border-[#E5D3C3]/80 bg-[#FAF4EC]/75 select-none sm:h-[520px] lg:h-[560px]"
      >
        {DINAMICA_SINGULAR_OBJECTS.map((item) => {
          const pos = positions[item.id] ?? { xPct: 50, yPct: 50 };
          const widthPx = layoutById.get(item.id) ?? 130;
          const zIndex = Math.max(1, zOrder.indexOf(item.id) + 1);
          const isDragging = draggingId === item.id;
          const isHovered = hoveredId === item.id;

          return (
            <div
              key={item.id}
              data-testid={`dinamica-object-${item.id}`}
              data-x-pct={pos.xPct}
              data-y-pct={pos.yPct}
              onPointerDown={(e) => handlePointerDown(e, item.id)}
              onPointerMove={(e) => handlePointerMove(e, item.id)}
              onPointerUp={(e) => handlePointerUp(e, item.id)}
              onPointerCancel={(e) => handlePointerUp(e, item.id)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() =>
                setHoveredId((prev) => (prev === item.id ? null : prev))
              }
              data-cursor-color={item.accent}
              style={{
                left: `${pos.xPct}%`,
                top: `${pos.yPct}%`,
                zIndex: isDragging ? 40 : zIndex,
                transform: 'translate(-50%, -50%)',
                transition: isDragging
                  ? 'none'
                  : 'left 380ms cubic-bezier(0.22, 1, 0.36, 1), top 380ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className={`absolute touch-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <motion.div
                animate={
                  prefersReducedMotion || isDragging
                    ? { y: 0 }
                    : { y: [0, -7, 0] }
                }
                transition={
                  prefersReducedMotion || isDragging
                    ? { duration: 0.18 }
                    : {
                        duration: 4.4 + (item.floatDelay % 1.4),
                        delay: item.floatDelay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }
                }
                className="flex items-center justify-center"
              >
                <div
                  style={{
                    width: `${widthPx}px`,
                    transform: `rotate(${
                      isDragging || isHovered ? 0 : item.restRotateDeg
                    }deg) scale(${isDragging ? 1.09 : isHovered ? 1.05 : 1})`,
                    transition: isDragging
                      ? 'transform 120ms ease-out'
                      : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="relative flex origin-center scale-[0.68] items-center justify-center sm:scale-[0.86] lg:scale-100"
                >
                  {item.kind === 'video' ? (
                    <div className="relative flex items-center justify-center">
                      <div
                        style={{
                          width: `${widthPx}px`,
                          height: `${widthPx}px`,
                          boxShadow: isDragging
                            ? '0 26px 44px -14px rgba(42, 18, 8, 0.36), 0 0 0 2px rgba(242, 222, 56, 0.9)'
                            : '0 18px 34px -14px rgba(42, 18, 8, 0.25), 0 0 0 2px rgba(242, 222, 56, 0.72)',
                        }}
                        className="relative overflow-hidden rounded-full bg-white"
                      >
                        <video
                          data-testid="dinamica-singular-object-video"
                          src={item.src}
                          poster={item.posterSrc}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="auto"
                          aria-label={item.title[lang]}
                          className="h-full w-full scale-[1.22] object-cover object-center pointer-events-none"
                        />
                      </div>
                      <span className="pointer-events-none absolute -top-2 right-0 inline-flex items-center gap-1 border border-[#E5D3C3] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-[#2B150A] shadow-sm">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#C85328]"
                        />
                        VIDEO
                      </span>
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title[lang]}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      style={{
                        filter: isDragging
                          ? 'drop-shadow(0 24px 22px rgba(42, 18, 8, 0.28)) drop-shadow(0 6px 8px rgba(42, 18, 8, 0.14))'
                          : 'drop-shadow(0 14px 16px rgba(42, 18, 8, 0.18)) drop-shadow(0 4px 6px rgba(42, 18, 8, 0.09))',
                      }}
                      className="max-h-[150px] w-full object-contain pointer-events-none select-none"
                    />
                  )}
                </div>
              </motion.div>
            </div>
          );
        })}

        {/* Quiet bottom-left readout showing whichever floating piece is hovered or moved */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-30 flex items-center gap-2 border border-[#E3CFC0] bg-[#FFFBF6]/95 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#573A2A] shadow-sm">
          {activeCaptionObject ? (
            <>
              <span
                style={{ color: world.accentText }}
                className="font-bold text-[#7A3114]"
              >
                {activeCaptionObject.code}
              </span>
              <span aria-hidden="true" className="text-[#CBB3A0]">
                —
              </span>
              <span className="font-semibold text-[#221108]">
                {activeCaptionObject.title[lang]}
              </span>
            </>
          ) : (
            <span>
              {lang === 'es'
                ? '14 OBJETOS SUELTOS · ARRASTRÁ PARA MOVER'
                : '14 LOOSE OBJECTS · DRAG TO MOVE'}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
