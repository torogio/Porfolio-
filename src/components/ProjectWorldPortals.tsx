import type { Project } from '../data/projects';
import type { Language } from '../data/i18n';
import { EditorialImage } from './EditorialImage';
import {
  getPortalPreviewSpec,
  routeToPath,
  type PortfolioRoute,
} from '../utils/portfolio';
import type { ProjectWorldTheme } from '../utils/projectWorlds';

interface ProjectWorldPortalsProps {
  currentWorld: ProjectWorldTheme;
  previousProject: Project;
  previousWorld: ProjectWorldTheme;
  nextProject: Project;
  nextWorld: ProjectWorldTheme;
  lang: Language;
  navAriaLabel: string;
  prevLabel: string;
  nextLabel: string;
  onNavigate: (route: PortfolioRoute) => void;
}

interface PortalCardProps {
  direction: 'prev' | 'next';
  project: Project;
  targetWorld: ProjectWorldTheme;
  currentHairline: string;
  lang: Language;
  directionLabel: string;
  onNavigate: (route: PortfolioRoute) => void;
}

function PortalPreviewFrame({
  project,
  targetWorld,
}: {
  project: Project;
  targetWorld: ProjectWorldTheme;
}) {
  const preview = getPortalPreviewSpec(project);

  if (preview.isCutout) {
    return (
      <div
        data-testid={`portal-preview-${project.slug}`}
        style={{
          background: `radial-gradient(circle at 50% 56%, ${targetWorld.accent}18 0%, ${targetWorld.surfaceAlt}99 58%, transparent 100%)`,
        }}
        className="relative flex aspect-[16/10] w-full shrink-0 items-center justify-center overflow-visible p-2.5 lg:aspect-[4/3] lg:w-[220px] xl:w-[250px]"
      >
        <img
          src={preview.src}
          alt={preview.alt}
          referrerPolicy="no-referrer"
          style={{
            filter:
              'drop-shadow(0 16px 20px rgba(20, 20, 19, 0.22)) drop-shadow(0 3px 6px rgba(20, 20, 19, 0.1))',
          }}
          className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-[1.07]"
        />
      </div>
    );
  }

  return (
    <div
      data-testid={`portal-preview-${project.slug}`}
      style={{
        backgroundColor: targetWorld.surfaceAlt,
        borderColor: targetWorld.hairline,
      }}
      className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border transition-shadow duration-300 group-hover:shadow-[0_22px_44px_-24px_rgba(20,20,19,0.35)] lg:aspect-[4/3] lg:w-[220px] xl:w-[250px]"
    >
      <EditorialImage
        src={preview.src}
        alt={preview.alt}
        fallbackTitle={project.title}
        fallbackIndex={project.index}
        className="h-full w-full"
        imgClassName={`${preview.objectClass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]`}
      />
      <div
        aria-hidden="true"
        style={{ backgroundColor: targetWorld.accent }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />
    </div>
  );
}

function ProjectPortalCard({
  direction,
  project,
  targetWorld,
  currentHairline,
  lang,
  directionLabel,
  onNavigate,
}: PortalCardProps) {
  const isNext = direction === 'next';
  const targetRoute: PortfolioRoute = {
    page: 'proyecto-detalle',
    slug: project.slug,
  };

  return (
    <a
      href={routeToPath(targetRoute)}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(targetRoute);
      }}
      data-testid={isNext ? 'project-portal-next' : 'project-portal-prev'}
      data-cursor-image="true"
      data-cursor-color={targetWorld.accent}
      style={{
        backgroundColor: targetWorld.bg,
        color: targetWorld.ink,
        borderColor: currentHairline,
      }}
      className={`group relative flex flex-col justify-between gap-6 overflow-hidden px-6 py-8 transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 sm:px-9 sm:py-10 lg:items-center lg:gap-8 ${
        isNext
          ? 'lg:flex-row'
          : 'border-b md:border-b-0 md:border-r lg:flex-row-reverse'
      }`}
    >
      {/* Subtle atmospheric color wash revealed on hover */}
      <div
        aria-hidden="true"
        style={{
          background: isNext
            ? `radial-gradient(circle at 88% 50%, ${targetWorld.accent}20 0%, transparent 62%)`
            : `radial-gradient(circle at 12% 50%, ${targetWorld.accent}20 0%, transparent 62%)`,
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Editorial Copy Block */}
      <div
        className={`relative z-10 flex min-w-0 flex-1 flex-col justify-between gap-5 self-stretch ${
          isNext ? 'text-left lg:text-right' : 'text-left'
        }`}
      >
        <div
          className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] ${
            isNext ? 'justify-between lg:justify-end' : 'justify-between lg:justify-start'
          }`}
        >
          <span
            style={{ color: targetWorld.accentText }}
            className="font-semibold tabular-nums"
          >
            {project.index}
          </span>
          <span
            aria-hidden="true"
            style={{ color: targetWorld.hairline }}
            className="hidden lg:inline"
          >
            /
          </span>
          <span
            style={{ color: targetWorld.muted }}
            className={`inline-block transition-transform duration-200 ${
              isNext
                ? 'group-hover:translate-x-1'
                : 'group-hover:-translate-x-1'
            }`}
          >
            {directionLabel}
          </span>
        </div>

        <div className="my-auto">
          <h2
            className={`font-display text-2xl font-bold uppercase leading-[1.04] tracking-tight text-balance transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-3xl xl:text-[2.1rem] ${
              isNext
                ? 'group-hover:translate-x-1'
                : 'group-hover:-translate-x-1'
            }`}
          >
            {project.title}
          </h2>
          <p
            style={{ color: targetWorld.muted }}
            className="mt-2.5 line-clamp-2 font-mono text-[10px] uppercase tracking-[0.08em] leading-relaxed"
          >
            {targetWorld.worldName[lang]}
          </p>
        </div>

        <div
          className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.09em] ${
            isNext ? 'lg:justify-end' : 'justify-start'
          }`}
          style={{ color: targetWorld.muted }}
        >
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{project.season}</span>
        </div>
      </div>

      {/* Destination Project Preview Image */}
      <div className="relative z-10 w-full lg:w-auto">
        <PortalPreviewFrame project={project} targetWorld={targetWorld} />
      </div>
    </a>
  );
}

export function ProjectWorldPortals({
  currentWorld,
  previousProject,
  previousWorld,
  nextProject,
  nextWorld,
  lang,
  navAriaLabel,
  prevLabel,
  nextLabel,
  onNavigate,
}: ProjectWorldPortalsProps) {
  return (
    <nav
      aria-label={navAriaLabel}
      data-testid="project-world-portals"
      style={{ borderTopColor: currentWorld.hairline }}
      className="relative z-10 grid grid-cols-1 border-t md:grid-cols-2"
    >
      <ProjectPortalCard
        direction="prev"
        project={previousProject}
        targetWorld={previousWorld}
        currentHairline={currentWorld.hairline}
        lang={lang}
        directionLabel={prevLabel}
        onNavigate={onNavigate}
      />

      <ProjectPortalCard
        direction="next"
        project={nextProject}
        targetWorld={nextWorld}
        currentHairline={currentWorld.hairline}
        lang={lang}
        directionLabel={nextLabel}
        onNavigate={onNavigate}
      />
    </nav>
  );
}
