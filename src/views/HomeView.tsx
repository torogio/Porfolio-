import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { type Project } from '../data/projects';
import { getLocalizedProjects, UI_COPY, type Language } from '../data/i18n';
import { EditorialImage } from '../components/EditorialImage';
import { KineticQuoteSection } from '../components/KineticQuoteSection';
import { routeToPath, type PortfolioRoute } from '../utils/portfolio';
import {
  clampDragOffset,
  FLOATING_PLACEMENTS,
  isDragGesture,
  normalizePointerInBounds,
  type FloatingPlacement,
  type Point2D,
} from '../utils/floatingStage';

interface HomeViewProps {
  lang: Language;
  onNavigate: (route: PortfolioRoute) => void;
}

interface FloatingPlateProps {
  project: Project;
  placement: FloatingPlacement;
  lang: Language;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  dragOffset: Point2D;
  zIndex: number;
  stageRef: React.RefObject<HTMLDivElement | null>;
  onBringToFront: (slug: string) => void;
  onUpdateOffset: (slug: string, offset: Point2D) => void;
  onNavigate: (route: PortfolioRoute) => void;
}

function FloatingDesktopPlate({
  project,
  placement,
  lang,
  pointerX,
  pointerY,
  dragOffset,
  zIndex,
  stageRef,
  onBringToFront,
  onUpdateOffset,
  onNavigate,
}: FloatingPlateProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  const copy = UI_COPY[lang].home;

  const dragStateRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
    didDrag: boolean;
  } | null>(null);

  const parallaxX = useTransform(pointerX, (nx) =>
    prefersReducedMotion ? 0 : nx * placement.depth
  );
  const parallaxY = useTransform(pointerY, (ny) =>
    prefersReducedMotion ? 0 : ny * placement.depth * 0.75
  );

  const targetOffsetX = useMotionValue(dragOffset.x);
  const targetOffsetY = useMotionValue(dragOffset.y);
  const smoothOffsetX = useSpring(targetOffsetX, {
    stiffness: 260,
    damping: 28,
    mass: 0.7,
  });
  const smoothOffsetY = useSpring(targetOffsetY, {
    stiffness: 260,
    damping: 28,
    mass: 0.7,
  });

  useEffect(() => {
    targetOffsetX.set(dragOffset.x);
    targetOffsetY.set(dragOffset.y);
  }, [dragOffset.x, dragOffset.y, targetOffsetX, targetOffsetY]);

  const combinedX = useTransform(
    [parallaxX, smoothOffsetX],
    ([px, ox]: number[]) => px + ox
  );
  const combinedY = useTransform(
    [parallaxY, smoothOffsetY],
    ([py, oy]: number[]) => py + oy
  );

  const targetRoute: PortfolioRoute = {
    page: 'proyecto-detalle',
    slug: project.slug,
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (event.button !== 0) return;
    onBringToFront(project.slug);
    dragStateRef.current = {
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      originX: dragOffset.x,
      originY: dragOffset.y,
      didDrag: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const active = dragStateRef.current;
    if (!active || active.pointerId !== event.pointerId) return;

    const dx = event.clientX - active.startClientX;
    const dy = event.clientY - active.startClientY;

    if (!active.didDrag && isDragGesture(dx, dy)) {
      active.didDrag = true;
      setIsDragging(true);
    }

    if (active.didDrag) {
      const stageRect = stageRef.current?.getBoundingClientRect();
      const maxAbsX = stageRect ? stageRect.width * 0.45 : 520;
      const maxAbsY = stageRect ? stageRect.height * 0.42 : 360;
      const clamped = clampDragOffset(
        { x: active.originX + dx, y: active.originY + dy },
        maxAbsX,
        maxAbsY
      );
      onUpdateOffset(project.slug, clamped);
    }
  };

  const lastDragEndRef = useRef<number>(0);

  const handlePointerUpOrCancel = (
    event: React.PointerEvent<HTMLAnchorElement>
  ) => {
    const active = dragStateRef.current;
    if (!active || active.pointerId !== event.pointerId) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const wasDrag = active.didDrag;
    dragStateRef.current = null;
    setIsDragging(false);

    if (wasDrag) {
      event.preventDefault();
      lastDragEndRef.current = Date.now();
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (Date.now() - lastDragEndRef.current < 220) {
      return;
    }
    onNavigate(targetRoute);
  };

  return (
    <motion.article
      data-testid={`floating-plate-${project.slug}`}
      style={{
        left: `${placement.xPct}%`,
        top: `${placement.yPct}%`,
        width: `${placement.widthPct}%`,
        zIndex,
        x: combinedX,
        y: combinedY,
      }}
      initial={{ opacity: 0, scale: 0.96, rotate: placement.restRotateDeg }}
      animate={{
        opacity: 1,
        scale: isDragging ? 1.03 : 1,
        rotate: isDragging ? 0 : placement.restRotateDeg,
      }}
      whileHover={{
        scale: isDragging ? 1.04 : 1.035,
        rotate: 0,
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="absolute select-none"
    >
      <a
        href={routeToPath(targetRoute)}
        data-cursor-image="true"
        data-cursor-color={project.accentColor}
        draggable={false}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        onClick={handleClick}
        aria-label={copy.plateAria(project.index, project.title)}
        className={`group relative block touch-none transition-shadow duration-300 ${
          project.coverCutout
            ? ''
            : isDragging
              ? 'shadow-[0_30px_64px_-20px_rgba(20,20,19,0.3)]'
              : 'shadow-[0_18px_42px_-24px_rgba(20,20,19,0.22)] hover:shadow-[0_28px_56px_-22px_rgba(20,20,19,0.28)]'
        }`}
      >
        {project.coverCutout ? (
          <div
            data-testid={`floating-plate-cutout-${project.slug}`}
            className={`relative flex items-center justify-center ${placement.aspectClass}`}
          >
            <img
              src={project.coverImage}
              alt={project.coverAlt}
              draggable={false}
              referrerPolicy="no-referrer"
              style={{
                filter: isDragging
                  ? 'drop-shadow(0 26px 26px rgba(20, 20, 19, 0.30)) drop-shadow(0 6px 10px rgba(20, 20, 19, 0.14))'
                  : 'drop-shadow(0 16px 22px rgba(20, 20, 19, 0.22)) drop-shadow(0 4px 8px rgba(20, 20, 19, 0.10))',
              }}
              className="h-full w-full object-contain pointer-events-none select-none transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          </div>
        ) : (
          <div
            className="relative overflow-hidden ring-2 ring-transparent transition-all duration-200 group-hover:ring-current"
            style={{ color: project.accentColor }}
          >
            <EditorialImage
              src={project.coverImage}
              alt={project.coverAlt}
              fallbackTitle={project.title}
              fallbackIndex={project.index}
              className={placement.aspectClass}
              imgClassName={`${project.coverObjectClass} pointer-events-none select-none group-hover:scale-[1.04]`}
            />
          </div>
        )}

        {/* Clean Hover Label: ONLY Project Name in Playful Project Color */}
        <div
          aria-hidden="true"
          data-testid={`floating-plate-label-${project.slug}`}
          style={{
            backgroundColor: project.accentColor,
            color: project.accentInk,
          }}
          className={`pointer-events-none absolute bottom-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center px-3.5 py-1.5 font-display text-lg font-bold uppercase leading-none tracking-[0.04em] shadow-[0_8px_20px_-6px_rgba(20,20,19,0.35)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isDragging
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-2 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100'
          }`}
        >
          <span className="truncate">{project.title}</span>
        </div>
      </a>
    </motion.article>
  );
}

export function HomeView({ lang, onNavigate }: HomeViewProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const copy = UI_COPY[lang].home;
  const localizedProjects = getLocalizedProjects(lang);

  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const smoothPointerX = useSpring(rawPointerX, {
    stiffness: 65,
    damping: 20,
    mass: 0.9,
  });
  const smoothPointerY = useSpring(rawPointerY, {
    stiffness: 65,
    damping: 20,
    mass: 0.9,
  });

  const [offsets, setOffsets] = useState<Record<string, Point2D>>(() => {
    const initial: Record<string, Point2D> = {};
    for (const p of FLOATING_PLACEMENTS) {
      initial[p.slug] = { x: 0, y: 0 };
    }
    return initial;
  });

  const [zMap, setZMap] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const p of FLOATING_PLACEMENTS) {
      initial[p.slug] = p.baseZ;
    }
    return initial;
  });

  const topZRef = useRef(10);

  const hasMovedAny = Object.values(offsets).some(
    (pt) => Math.abs(pt.x) > 1 || Math.abs(pt.y) > 1
  );

  const handleBringToFront = useCallback((slug: string) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZMap((prev) => ({ ...prev, [slug]: nextZ }));
  }, []);

  const handleUpdateOffset = useCallback((slug: string, offset: Point2D) => {
    setOffsets((prev) => ({ ...prev, [slug]: offset }));
  }, []);

  const handleResetLayout = useCallback(() => {
    const reset: Record<string, Point2D> = {};
    for (const p of FLOATING_PLACEMENTS) {
      reset[p.slug] = { x: 0, y: 0 };
    }
    setOffsets(reset);
  }, []);

  const handleStageMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const norm = normalizePointerInBounds(event.clientX, event.clientY, rect);
    rawPointerX.set(norm.x);
    rawPointerY.set(norm.y);
  };

  const handleStageMouseLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  const pairedProjects = FLOATING_PLACEMENTS.map((placement) => ({
    placement,
    project: localizedProjects.find((p) => p.slug === placement.slug)!,
  })).filter((item) => Boolean(item.project));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10"
    >
      <h1 className="sr-only">{copy.srTitle}</h1>

      {/* Desktop Interactive Floating Gallery Stage */}
      <section aria-label={copy.srTitle} className="hidden md:block">
        <div
          ref={stageRef}
          data-testid="floating-gallery-stage"
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative h-[calc(100vh-8.5rem)] min-h-[680px] max-h-[920px] w-full overflow-hidden"
        >
          {/* Soft Sunlit Playful Color Washes behind Floating Studio Prints */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -left-16 h-80 w-80 rounded-full bg-[#F4B41A]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 right-12 h-80 w-80 rounded-full bg-[#244CE6]/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/3 h-72 w-72 rounded-full bg-[#E6392E]/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-1/4 -bottom-10 h-64 w-64 rounded-full bg-[#139A63]/14 blur-3xl"
          />

          {pairedProjects.map(({ project, placement }) => (
            <FloatingDesktopPlate
              key={project.slug}
              project={project}
              placement={placement}
              lang={lang}
              pointerX={smoothPointerX}
              pointerY={smoothPointerY}
              dragOffset={offsets[project.slug] ?? { x: 0, y: 0 }}
              zIndex={zMap[project.slug] ?? placement.baseZ}
              stageRef={stageRef}
              onBringToFront={handleBringToFront}
              onUpdateOffset={handleUpdateOffset}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* Playful Colorful Floating Canvas Bottom Strip */}
        <div className="flex items-center justify-between gap-6 border-t border-[#E0D9CC] py-4 font-mono text-[11px] uppercase tracking-[0.06em] text-[#57534C]">
          <p className="flex items-center gap-2.5 truncate">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#F4B41A]"
            />
            <span className="truncate">{copy.tagline}</span>
          </p>

          <div className="flex items-center gap-5 shrink-0">
            <span className="hidden lg:inline text-[#57534C]">
              {copy.dragHint}
            </span>

            {hasMovedAny && (
              <button
                type="button"
                onClick={handleResetLayout}
                data-cursor-color="#E6392E"
                className="min-h-[32px] bg-[#E6392E] px-3.5 py-1 font-semibold text-[#FFFFFF] transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                {copy.resetOrder}
              </button>
            )}

            <a
              href={routeToPath({ page: 'proyectos' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'proyectos' });
              }}
              data-cursor-color="#244CE6"
              className="inline-flex min-h-[32px] items-center bg-[#244CE6] px-3.5 py-1 font-semibold text-[#FFFFFF] transition-transform hover:-translate-y-0.5 hover:bg-[#1B3CC2] whitespace-nowrap shrink-0"
            >
              {copy.viewArchive(String(localizedProjects.length).padStart(2, '0'))}
            </a>
          </div>
        </div>
      </section>

      {/* Mobile Organic Floating Editorial Flow (< md) */}
      <section aria-label={copy.srTitle} className="py-8 md:hidden">
        <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.06em] text-[#57534C]">
          {copy.tagline}
        </p>

        <div className="mt-8 space-y-12">
          {pairedProjects.map(({ project, placement }, idx) => {
            const targetRoute: PortfolioRoute = {
              page: 'proyecto-detalle',
              slug: project.slug,
            };
            const alignClass =
              idx % 2 === 0 ? 'mr-auto w-[88%]' : 'ml-auto w-[88%]';

            return (
              <article key={project.slug} className={alignClass}>
                <a
                  href={routeToPath(targetRoute)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(targetRoute);
                  }}
                  aria-label={project.title}
                  className={`group relative block ${
                    project.coverCutout
                      ? ''
                      : 'shadow-[0_14px_34px_-20px_rgba(20,20,19,0.24)]'
                  }`}
                >
                  {project.coverCutout ? (
                    <div
                      className={`relative flex items-center justify-center p-2 ${placement.aspectClass}`}
                    >
                      <img
                        src={project.coverImage}
                        alt={project.coverAlt}
                        referrerPolicy="no-referrer"
                        style={{
                          filter:
                            'drop-shadow(0 16px 20px rgba(20, 20, 19, 0.22))',
                        }}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <EditorialImage
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fallbackTitle={project.title}
                      fallbackIndex={project.index}
                      className={placement.aspectClass}
                      imgClassName={`${project.coverObjectClass} group-hover:scale-[1.03]`}
                    />
                  )}
                  <span
                    style={{
                      backgroundColor: project.accentColor,
                      color: project.accentInk,
                    }}
                    className="absolute bottom-3 left-3 px-3 py-1 font-display text-base font-bold uppercase tracking-[0.04em]"
                  >
                    {project.title}
                  </span>
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-12 border-t border-[#E0D9CC] pt-6">
          <a
            href={routeToPath({ page: 'proyectos' })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'proyectos' });
            }}
            className="inline-flex min-h-[44px] items-center gap-3 bg-[#244CE6] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#FFFFFF]"
          >
            <span>{copy.viewAllMobile}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Post-Gallery Interactive Signature Phrases Section */}
      <KineticQuoteSection lang={lang} />
    </motion.div>
  );
}
