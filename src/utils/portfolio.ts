import { PROJECTS, type Project, type ProjectCategory } from '../data/projects';

export type PortfolioRoute =
  | { page: 'inicio' }
  | { page: 'proyectos' }
  | { page: 'proyecto-detalle'; slug: string }
  | { page: 'sobre-mi' }
  | { page: 'contacto' };

export type ArchiveFilter = 'Todo' | ProjectCategory;

export const ARCHIVE_FILTERS: ArchiveFilter[] = [
  'Todo',
  'Indumentaria',
  'Experimentación',
  'Objetos',
];

/**
 * Parses a browser pathname into a typed PortfolioRoute.
 * Falls back cleanly to Inicio for unknown root paths or Proyectos for invalid slugs.
 */
export function parseRoute(pathname: string, projects: Project[] = PROJECTS): PortfolioRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';

  if (normalized === '/' || normalized === '/inicio') {
    return { page: 'inicio' };
  }

  if (normalized === '/proyectos') {
    return { page: 'proyectos' };
  }

  if (normalized.startsWith('/proyectos/')) {
    const slug = decodeURIComponent(normalized.slice('/proyectos/'.length));
    const exists = projects.some((project) => project.slug === slug);
    return exists ? { page: 'proyecto-detalle', slug } : { page: 'proyectos' };
  }

  if (normalized === '/sobre-mi') {
    return { page: 'sobre-mi' };
  }

  if (normalized === '/contacto') {
    return { page: 'contacto' };
  }

  return { page: 'inicio' };
}

/**
 * Converts a typed PortfolioRoute into its canonical URL pathname.
 */
export function routeToPath(route: PortfolioRoute): string {
  switch (route.page) {
    case 'inicio':
      return '/';
    case 'proyectos':
      return '/proyectos';
    case 'proyecto-detalle':
      return `/proyectos/${encodeURIComponent(route.slug)}`;
    case 'sobre-mi':
      return '/sobre-mi';
    case 'contacto':
      return '/contacto';
  }
}

/**
 * Finds a project by its slug.
 */
export function getProjectBySlug(
  slug: string,
  projects: Project[] = PROJECTS
): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/**
 * Returns the previous and next projects in cyclic archive order.
 */
export function getAdjacentProjects(
  slug: string,
  projects: Project[] = PROJECTS
): { previous: Project; next: Project } | null {
  if (projects.length === 0) {
    return null;
  }

  const currentIndex = projects.findIndex((project) => project.slug === slug);
  if (currentIndex === -1) {
    return null;
  }

  const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
  const nextIndex = (currentIndex + 1) % projects.length;

  return {
    previous: projects[prevIndex],
    next: projects[nextIndex],
  };
}

export interface PortalPreviewSpec {
  src: string;
  alt: string;
  isCutout: boolean;
  objectClass: string;
}

/**
 * Returns the visual preview configuration for a project navigation portal card,
 * preserving contour cutouts (e.g. Siempre quise una espada) without forcing rectangular crops.
 */
export function getPortalPreviewSpec(project: Project): PortalPreviewSpec {
  const isCutout = Boolean(project.coverCutout);
  return {
    src: project.coverImage,
    alt: project.coverAlt,
    isCutout,
    objectClass: isCutout
      ? 'object-contain'
      : project.coverObjectClass || 'object-cover object-center',
  };
}

/**
 * Filters archive projects by category.
 */
export function filterProjectsByCategory(
  filter: ArchiveFilter,
  projects: Project[] = PROJECTS
): Project[] {
  if (filter === 'Todo') {
    return projects;
  }
  return projects.filter((project) => project.category === filter);
}

/**
 * Formats a Date into Buenos Aires (UTC-3 / America/Argentina/Buenos_Aires) HH:MM:SS.
 * Uses pure UTC-3 offset arithmetic so it is deterministic across environments without ICU drift.
 */
export function formatBuenosAiresTime(date: Date): string {
  const argentinaOffsetMs = -3 * 60 * 60 * 1000;
  const local = new Date(date.getTime() + argentinaOffsetMs);
  const hours = String(local.getUTCHours()).padStart(2, '0');
  const minutes = String(local.getUTCMinutes()).padStart(2, '0');
  const seconds = String(local.getUTCSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

/**
 * Determines which top-level navigation tab should be highlighted as active.
 */
export function getActiveNavSection(
  route: PortfolioRoute
): 'inicio' | 'proyectos' | 'sobre-mi' | 'contacto' {
  if (route.page === 'proyecto-detalle') {
    return 'proyectos';
  }
  return route.page;
}
