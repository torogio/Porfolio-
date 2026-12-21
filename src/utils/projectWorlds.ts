import type { Language } from '../data/i18n';

export type WorldMotif =
  | 'basting'
  | 'radial'
  | 'selvedge'
  | 'cables'
  | 'origami';

export interface ProjectWorldTheme {
  slug: string;
  isDark: boolean;
  /** Luminous tinted world canvas (never dark/black so colorful work shines) */
  bg: string;
  /** Subtle painterly gradient wash spanning the unified project page */
  ambientGradient: string;
  /** Crisp light card/plate surface */
  surface: string;
  /** Soft secondary studio surface */
  surfaceAlt: string;
  /** Deep editorial ink for primary copy */
  ink: string;
  /** Secondary muted ink for technical metadata */
  muted: string;
  /** Subtle structural hairline matching the world palette */
  hairline: string;
  /** Vibrant primary project accent color */
  accent: string;
  /** High-contrast accent ink for typography on light surfaces */
  accentText: string;
  /** Contrasting ink placed directly on accent fills */
  accentInk: string;
  /** Playful secondary accent color for headings & details */
  secondaryAccent: string;
  /** Vector flat garment fill inside technical diagrams */
  sketchFill: string;
  /** Sticky header translucent tint matching the world canvas */
  headerBg: string;
  /** Full-bleed hero backdrop image that scales down into a loose floating print on scroll */
  heroBackdropImage: string;
  /** Render hero image as an unframed vertical cutout PNG floating directly on the world canvas (no white box) */
  heroCutoutVertical?: boolean;
  /** Optional looping full-bleed hero video that replaces the static backdrop image and shares the exact same scroll-detach transition */
  heroBackdropVideo?: string;
  /** Optional back-face hero composition revealed via 3D Y-axis rotation on scroll (e.g. Kimono interior) */
  heroFlipBackImage?: string;
  /** Localized labels for front/back sides of a 3D flip hero */
  heroFlipLabels?: {
    front: Record<Language, string>;
    back: Record<Language, string>;
  };
  /** Optional continuously moving or scroll-evolving graphic background motifs derived from the project composition */
  ambientMotifs?: 'movimiento' | 'espada';
  /** Optional full-viewport hand-painted watercolor striped background that shifts color with screen activity */
  dynamicStripes?: boolean;
  /** Optional continuous full-viewport textured photography backdrop (e.g. fluted terracotta brick) */
  brickBackdropImage?: string;
  /** Architectural motif identifier */
  motif: WorldMotif;
  /** Localized world subtitle shown on loose print & world transition portals */
  worldName: Record<Language, string>;
}

export const UNIVERSO_BACKDROP_IMAGE =
  '/assets/aistudio/08_.Universo__0768bf13.jpg';

export const MOVIMIENTO_HERO_VIDEO =
  '/assets/aistudio/Generated_Video_December_11__2026_-_6_15PM_848e912e.mp4';

export const KIMONO_EXTERIOR_IMAGE =
  '/assets/aistudio/kimono_universo_exterior.jpg';

export const KIMONO_INTERIOR_IMAGE =
  '/assets/aistudio/UNIVERSO_INTERIOR_5f26e631.jpg';

export const POETICA_HERO_IMAGE =
  '/assets/aistudio/poetica_universo_hero_cutout.png';

export const DESCANSO_HERO_IMAGE =
  '/assets/aistudio/8._Universo_1624a0e2.jpg';

export const DINAMICA_HERO_VIDEO =
  '/assets/aistudio/Generated_Video_December_10__2026_-_7_00PM_495d466d.mp4';

export const DINAMICA_BRICK_BACKDROP =
  '/assets/aistudio/Mesa_de_trabajo_1_copia_23-100_b47163fc.jpg';

export const ESPADA_HERO_IMAGE =
  '/assets/aistudio/espada_cover_cutout.png';

export const PROJECT_WORLDS: Record<string, ProjectWorldTheme> = {
  umbral: {
    slug: 'umbral',
    isDark: false,
    bg: '#EDF4F2',
    ambientGradient:
      'radial-gradient(circle at 12% 16%, rgba(202, 224, 246, 0.62) 0%, transparent 48%), radial-gradient(circle at 86% 42%, rgba(248, 214, 206, 0.48) 0%, transparent 52%), radial-gradient(circle at 24% 84%, rgba(214, 236, 228, 0.72) 0%, transparent 50%)',
    surface: '#FAFDFC',
    surfaceAlt: '#DCEAE6',
    ink: '#121826',
    muted: '#52606B',
    hairline: '#CEDED9',
    accent: '#1F4BD8',
    accentText: '#1A3FB8',
    accentInk: '#FFFFFF',
    secondaryAccent: '#D62828',
    sketchFill: '#F4F9F7',
    headerBg: 'rgba(237, 244, 242, 0.92)',
    heroBackdropImage: UNIVERSO_BACKDROP_IMAGE,
    motif: 'basting',
    worldName: {
      es: 'MUNDO 01 · UMBRAL — FRONTERA, CUERPO & CANCHA',
      en: 'WORLD 01 · UMBRAL — THRESHOLD, BODY & COURT',
    },
  },
  movimiento: {
    slug: 'movimiento',
    isDark: false,
    bg: '#F0F6F1',
    ambientGradient:
      'radial-gradient(circle at 14% 18%, rgba(73, 178, 168, 0.22) 0%, transparent 50%), radial-gradient(circle at 86% 42%, rgba(226, 185, 59, 0.2) 0%, transparent 52%), radial-gradient(circle at 28% 84%, rgba(37, 72, 158, 0.14) 0%, transparent 50%)',
    surface: '#FBFDFB',
    surfaceAlt: '#DFEFE7',
    ink: '#101D1B',
    muted: '#4B635E',
    hairline: '#CAE0D6',
    accent: '#0E8F7B',
    accentText: '#0A6F5F',
    accentInk: '#FFFFFF',
    secondaryAccent: '#C99614',
    sketchFill: '#F4FAF6',
    headerBg: 'rgba(240, 246, 241, 0.92)',
    heroBackdropImage: '/assets/aistudio/IMG_7953_03298612.JPG',
    heroBackdropVideo: MOVIMIENTO_HERO_VIDEO,
    ambientMotifs: 'movimiento',
    motif: 'radial',
    worldName: {
      es: 'MUNDO 02 · MOVIMIENTO — ORGANISMO TEXTIL & DESPLIEGUE',
      en: 'WORLD 02 · MOVIMIENTO — TEXTILE ORGANISM & UNFOLDING',
    },
  },
  kimono: {
    slug: 'kimono',
    isDark: false,
    bg: '#E4F1EC',
    ambientGradient:
      'linear-gradient(155deg, rgba(164, 214, 240, 0.42) 0%, rgba(196, 232, 224, 0.32) 48%, rgba(164, 214, 176, 0.44) 100%), radial-gradient(circle at 16% 18%, rgba(120, 194, 236, 0.36) 0%, transparent 52%), radial-gradient(circle at 84% 48%, rgba(110, 184, 130, 0.32) 0%, transparent 54%), radial-gradient(circle at 30% 86%, rgba(142, 206, 230, 0.3) 0%, transparent 52%)',
    surface: '#F7FCFA',
    surfaceAlt: '#D4E8E3',
    ink: '#13201E',
    muted: '#465F5B',
    hairline: '#C3DDD6',
    accent: '#B92B27',
    accentText: '#961F1C',
    accentInk: '#FFFFFF',
    secondaryAccent: '#23784A',
    sketchFill: '#EFF8F5',
    headerBg: 'rgba(228, 241, 236, 0.9)',
    heroBackdropImage: KIMONO_EXTERIOR_IMAGE,
    heroFlipBackImage: KIMONO_INTERIOR_IMAGE,
    heroFlipLabels: {
      front: {
        es: 'UNIVERSO EXTERIOR',
        en: 'EXTERIOR UNIVERSE',
      },
      back: {
        es: 'UNIVERSO INTERIOR',
        en: 'INTERIOR UNIVERSE',
      },
    },
    motif: 'selvedge',
    worldName: {
      es: 'MUNDO 03 · KIMONO — RELACIÓN INTERIOR / EXTERIOR',
      en: 'WORLD 03 · KIMONO — INTERIOR / EXTERIOR DUALITY',
    },
  },
  'poetica-constructiva': {
    slug: 'poetica-constructiva',
    isDark: false,
    bg: '#F4F1F2',
    ambientGradient:
      'radial-gradient(circle at 18% 18%, rgba(242, 175, 200, 0.34) 0%, transparent 50%), radial-gradient(circle at 84% 40%, rgba(162, 198, 154, 0.24) 0%, transparent 52%), radial-gradient(circle at 28% 84%, rgba(244, 196, 214, 0.32) 0%, transparent 52%)',
    surface: '#FCF9FA',
    surfaceAlt: '#EFE1E7',
    ink: '#1A1819',
    muted: '#5E5358',
    hairline: '#E2CFD7',
    accent: '#F2AFC8',
    accentText: '#B8557E',
    accentInk: '#2E1621',
    secondaryAccent: '#E595B6',
    sketchFill: '#FAF4F6',
    headerBg: 'rgba(244, 241, 242, 0.92)',
    heroBackdropImage: POETICA_HERO_IMAGE,
    heroCutoutVertical: true,
    motif: 'cables',
    worldName: {
      es: 'MUNDO 04 · POÉTICA CONSTRUCTIVA — INSECTO, BOSQUE & TRAJE DE MOTO',
      en: 'WORLD 04 · POÉTICA CONSTRUCTIVA — INSECT, WOODS & MOTO SUIT',
    },
  },
  'vestir-portar': {
    slug: 'vestir-portar',
    isDark: false,
    bg: '#FAF7F1',
    ambientGradient: 'none',
    surface: '#FFFDF9',
    surfaceAlt: '#EFE8DC',
    ink: '#1A232B',
    muted: '#55616D',
    hairline: '#DDD5C7',
    accent: '#9ECDF6',
    accentText: '#2A6394',
    accentInk: '#152A3D',
    secondaryAccent: '#C2543E',
    sketchFill: '#F8F4EC',
    headerBg: 'rgba(250, 247, 241, 0.92)',
    heroBackdropImage: DESCANSO_HERO_IMAGE,
    dynamicStripes: true,
    motif: 'origami',
    worldName: {
      es: 'MUNDO 05 · VESTIR PORTAR — UN BUEN DESCANSO',
      en: 'WORLD 05 · VESTIR PORTAR — A GOOD REST',
    },
  },
  'dinamica-constructiva': {
    slug: 'dinamica-constructiva',
    isDark: false,
    bg: '#F7E9DE',
    ambientGradient:
      'radial-gradient(circle at 20% 20%, rgba(217, 90, 43, 0.24) 0%, transparent 52%), radial-gradient(circle at 82% 48%, rgba(242, 108, 167, 0.2) 0%, transparent 52%)',
    surface: '#FFF7EE',
    surfaceAlt: '#EFE0D3',
    ink: '#221108',
    muted: '#6B4834',
    hairline: '#E2CBB8',
    accent: '#D95A2B',
    accentText: '#9A3F1B',
    accentInk: '#FFFFFF',
    secondaryAccent: '#F26CA7',
    sketchFill: '#FCF3EB',
    headerBg: 'rgba(255, 247, 238, 0.94)',
    heroBackdropImage: '/assets/aistudio/dinamica_plan_01.jpg',
    heroBackdropVideo: DINAMICA_HERO_VIDEO,
    brickBackdropImage: DINAMICA_BRICK_BACKDROP,
    motif: 'radial',
    worldName: {
      es: 'MUNDO 06 · DINÁMICA CONSTRUCTIVA — GLOBOS DE LÁTEX, LADRILLOS & OBJETOS',
      en: 'WORLD 06 · DINÁMICA CONSTRUCTIVA — LATEX BALLOONS, BRICKS & OBJECTS',
    },
  },
  'siempre-quise-una-espada': {
    slug: 'siempre-quise-una-espada',
    isDark: false,
    bg: '#F5EFE6',
    ambientGradient:
      'radial-gradient(circle at 16% 18%, rgba(209, 43, 43, 0.12) 0%, transparent 50%), radial-gradient(circle at 84% 38%, rgba(38, 86, 184, 0.11) 0%, transparent 52%), radial-gradient(circle at 34% 84%, rgba(185, 154, 115, 0.2) 0%, transparent 52%)',
    surface: '#FFFDF9',
    surfaceAlt: '#EBE1D2',
    ink: '#1F1610',
    muted: '#615244',
    hairline: '#DFD2C0',
    accent: '#D12B2B',
    accentText: '#9E1F1F',
    accentInk: '#FFFFFF',
    secondaryAccent: '#2656B8',
    sketchFill: '#FBF7F0',
    headerBg: 'rgba(245, 239, 230, 0.93)',
    heroBackdropImage: ESPADA_HERO_IMAGE,
    heroCutoutVertical: true,
    ambientMotifs: 'espada',
    motif: 'basting',
    worldName: {
      es: 'MUNDO 07 · SIEMPRE QUISE UNA ESPADA — EL PATIO & EL ARSENAL',
      en: 'WORLD 07 · SIEMPRE QUISE UNA ESPADA — THE BACKYARD & THE ARSENAL',
    },
  },
};

export function getProjectWorldTheme(slug: string): ProjectWorldTheme {
  return PROJECT_WORLDS[slug] ?? PROJECT_WORLDS.umbral;
}

export function getAllProjectWorldSlugs(): string[] {
  return Object.keys(PROJECT_WORLDS);
}
