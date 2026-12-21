import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  getLocalizedProjects,
  UI_COPY,
  type Language,
} from '../data/i18n';
import { EditorialImage } from '../components/EditorialImage';
import {
  ARCHIVE_FILTERS,
  filterProjectsByCategory,
  routeToPath,
  type ArchiveFilter,
  type PortfolioRoute,
} from '../utils/portfolio';

interface ProjectsViewProps {
  lang: Language;
  onNavigate: (route: PortfolioRoute) => void;
}

const FILTER_COLORS: Record<ArchiveFilter, string> = {
  Todo: '#141413',
  Indumentaria: '#E6392E',
  Experimentación: '#244CE6',
  Objetos: '#139A63',
};

export function ProjectsView({ lang, onNavigate }: ProjectsViewProps) {
  const [activeFilter, setActiveFilter] = useState<ArchiveFilter>('Todo');
  const prefersReducedMotion = useReducedMotion();
  const copy = UI_COPY[lang].projects;
  const allProjects = getLocalizedProjects(lang);
  const visibleProjects = filterProjectsByCategory(activeFilter, allProjects);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10"
    >
      <h1 className="sr-only">{copy.heading}</h1>

      {/* Clean, unboxed single-row discipline filter bar */}
      <nav
        aria-label={copy.filterAria}
        className="flex flex-wrap items-center justify-between gap-4 pt-8 pb-6 sm:pt-12 sm:pb-8"
      >
        <div
          role="group"
          aria-label={copy.filterAria}
          className="flex flex-wrap items-center gap-x-7 gap-y-2 sm:gap-x-9"
        >
          {ARCHIVE_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            const accent = FILTER_COLORS[filter];
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isSelected}
                data-cursor-color={accent}
                className={`relative min-h-[40px] py-2 text-sm font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-[15px] ${
                  isSelected
                    ? 'text-[#141413]'
                    : 'text-[#746F67] hover:text-[#141413]'
                }`}
              >
                {copy.filters[filter]}
                {isSelected && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : 'projects-filter-line'
                    }
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    style={{ backgroundColor: accent }}
                    className="absolute inset-x-0 bottom-0.5 h-[2px]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Pure, uncluttered editorial gallery */}
      <section aria-label={copy.heading} className="pb-16 pt-2 sm:pb-24">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
          {visibleProjects.map((project) => {
            const targetRoute: PortfolioRoute = {
              page: 'proyecto-detalle',
              slug: project.slug,
            };

            return (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <a
                  href={routeToPath(targetRoute)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(targetRoute);
                  }}
                  data-cursor-color={project.accentColor}
                  aria-label={copy.openAria(project.index, project.title)}
                  className="block focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {project.coverCutout ? (
                    <div className="flex aspect-[3/4] items-center justify-center p-4">
                      <img
                        src={project.coverImage}
                        alt={project.coverAlt}
                        referrerPolicy="no-referrer"
                        style={{
                          filter:
                            'drop-shadow(0 18px 24px rgba(20, 20, 19, 0.2))',
                        }}
                        className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                  ) : (
                    <div className="overflow-hidden bg-[#F2EDE2] transition-shadow duration-300 group-hover:shadow-[0_24px_50px_-28px_rgba(20,20,19,0.28)]">
                      <EditorialImage
                        src={project.coverImage}
                        alt={project.coverAlt}
                        fallbackTitle={project.title}
                        fallbackIndex={project.index}
                        className="aspect-[3/4]"
                        imgClassName={`${project.coverObjectClass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
                      />
                    </div>
                  )}

                  <div className="mt-3.5 flex items-baseline justify-between gap-4">
                    <h2 className="font-display text-xl font-bold uppercase tracking-tight text-[#141413] transition-colors duration-200 group-hover:text-[#244CE6] sm:text-2xl">
                      {project.title}
                    </h2>
                    <span className="font-mono text-[11px] text-[#746F67] tabular-nums">
                      {project.year}
                    </span>
                  </div>
                </a>
              </motion.article>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
