import type { Language } from '../data/i18n';
import type { SpecimenPosition } from './scientificStudy';

export type DescansoStripeMoodId =
  | 'sky-terracotta'
  | 'butter-blue'
  | 'sage-rhythm'
  | 'blush-ticking';

export type DescansoSectionStage =
  | 'hero'
  | 'study'
  | 'gallery-upper'
  | 'gallery-lower';

export interface DescansoStripePalette {
  id: DescansoStripeMoodId;
  label: Record<Language, string>;
  /** Warm linen ground beneath the hand-painted watercolor stripes */
  canvasBg: string;
  /** Primary wide hand-painted vertical stripe wash */
  wideStripe: string;
  /** Secondary thin irregular hand-drawn vertical stripe line */
  thinStripe: string;
  /** Soft secondary stripe wash for organic watercolor depth */
  softStripe: string;
  /** Accent ink for subtle technical labels matching the active stripe mood */
  accentText: string;
  /** Pattern rhythm: 'dual' (wide + thin pin-lines) or 'rhythm' (even organic sage bands) */
  patternVariant: 'dual' | 'rhythm';
}

/**
 * Hand-painted watercolor stripe palettes derived directly from board 3.2_Concepto ("Un cuarto")
 * plus the blush-pink ticking accent present in the garment production photographs.
 */
export const DESCANSO_STRIPE_PALETTES: Record<
  DescansoStripeMoodId,
  DescansoStripePalette
> = {
  'sky-terracotta': {
    id: 'sky-terracotta',
    label: {
      es: 'CELESTE & TERRACOTA · UN CUARTO',
      en: 'SKY BLUE & TERRACOTTA · A ROOM',
    },
    canvasBg: '#FAF7F1',
    wideStripe: '#9ECDF6',
    thinStripe: '#C2543E',
    softStripe: '#C7E2FA',
    accentText: '#2A6394',
    patternVariant: 'dual',
  },
  'butter-blue': {
    id: 'butter-blue',
    label: {
      es: 'MANTECA & AZUL POLVO · ACOLCHADO',
      en: 'BUTTER YELLOW & DUSTY BLUE · QUILT',
    },
    canvasBg: '#FBF8F0',
    wideStripe: '#F7D87C',
    thinStripe: '#6895BC',
    softStripe: '#FCE8AC',
    accentText: '#8A6714',
    patternVariant: 'dual',
  },
  'sage-rhythm': {
    id: 'sage-rhythm',
    label: {
      es: 'SALVIA & LINO · DESCANSO',
      en: 'SAGE GREEN & LINEN · REST',
    },
    canvasBg: '#F8FAF2',
    wideStripe: '#B8C996',
    thinStripe: '#8FA66F',
    softStripe: '#D1DDBA',
    accentText: '#496336',
    patternVariant: 'rhythm',
  },
  'blush-ticking': {
    id: 'blush-ticking',
    label: {
      es: 'ROSA & RAYADO COLCHÓN · DETALLE',
      en: 'BLUSH & MATTRESS TICKING · DETAIL',
    },
    canvasBg: '#FBF5F7',
    wideStripe: '#EBB6CA',
    thinStripe: '#6A8EB8',
    softStripe: '#F4D2DF',
    accentText: '#9C486C',
    patternVariant: 'dual',
  },
};

export const SECTION_DEFAULT_MOOD: Record<
  DescansoSectionStage,
  DescansoStripeMoodId
> = {
  hero: 'sky-terracotta',
  study: 'butter-blue',
  'gallery-upper': 'sage-rhythm',
  'gallery-lower': 'blush-ticking',
};

/**
 * Resolves the active hand-painted stripe palette from the current scroll section
 * and any interactive hover/drag override on screen.
 */
export function resolveActiveStripePalette(
  section: DescansoSectionStage,
  overrideMood: DescansoStripeMoodId | null
): DescansoStripePalette {
  const moodId = overrideMood ?? SECTION_DEFAULT_MOOD[section] ?? 'sky-terracotta';
  return DESCANSO_STRIPE_PALETTES[moodId];
}

export interface DescansoResourceSpecimen {
  id: string;
  code: string;
  title: Record<Language, string>;
  transferNote: Record<Language, string>;
  /** Unframed cutout shown directly on the interactive desk */
  src: string;
  /** Full original FADU board opened in lightbox when zoomed */
  boardSrc: string;
  alt: Record<Language, string>;
  stripeMoodId: DescansoStripeMoodId;
  initialX: number;
  initialY: number;
  widthPct: number;
  heightPct: number;
  restRotateDeg: number;
  spineAnchorY: number;
}

/**
 * 4 concise, unframed inspiration & bedding-resource pieces (parallel to Project 4's insect study).
 */
export const DESCANSO_RESOURCES: DescansoResourceSpecimen[] = [
  {
    id: 'res-cama',
    code: '01 · UNA CAMA',
    title: { es: 'Colchón & volumen', en: 'Mattress & volume' },
    transferNote: {
      es: 'CAPAS ACOLCHADAS & REFUGIO',
      en: 'QUILTED LAYERS & SHELTER',
    },
    src: '/assets/aistudio/descanso_res_01_cama.png',
    boardSrc: '/assets/aistudio/3._Concepto_24b94b9b.jpg',
    alt: {
      es: 'Inspiración Una cama: colchoneta rayada matelaseada y superposición de capas blandas',
      en: 'Inspiration A Bed: tufted striped mattress pad and stacked soft layers',
    },
    stripeMoodId: 'sky-terracotta',
    initialX: 7,
    initialY: 9,
    widthPct: 16,
    heightPct: 54,
    restRotateDeg: -2,
    spineAnchorY: 36,
  },
  {
    id: 'res-acolchado',
    code: '02 · UN ACOLCHADO',
    title: { es: 'Matelaseado plegado', en: 'Folded tufted quilt' },
    transferNote: {
      es: 'RELLENO, VOLUMEN & RAYAS',
      en: 'PADDING, VOLUME & STRIPES',
    },
    src: '/assets/aistudio/descanso_res_02_acolchado.png',
    boardSrc: '/assets/aistudio/3.1_Concepto_23904326.jpg',
    alt: {
      es: 'Inspiración Un acolchado: edredón rayado doblado con pespuntes y relleno mullido',
      en: 'Inspiration A Quilt: folded striped comforter with tufted stitching and soft loft',
    },
    stripeMoodId: 'butter-blue',
    initialX: 33,
    initialY: 6,
    widthPct: 23,
    heightPct: 38,
    restRotateDeg: 1.5,
    spineAnchorY: 34,
  },
  {
    id: 'res-elastico',
    code: '03 · ELÁSTICOS',
    title: { es: 'Ajuste mediante elásticos', en: 'Elasticated gathering' },
    transferNote: {
      es: 'FRUNCE & TENSIÓN EN BORDES',
      en: 'GATHERING & EDGE TENSION',
    },
    src: '/assets/aistudio/descanso_res_03_elastico.png',
    boardSrc: '/assets/aistudio/3.6_Concepto_4a43e351.jpg',
    alt: {
      es: 'Recurso ropa de cama: esquina de sábana ajustable con elástico fruncido',
      en: 'Bedding resource: fitted sheet corner gathered with elastic',
    },
    stripeMoodId: 'sage-rhythm',
    initialX: 66,
    initialY: 10,
    widthPct: 22,
    heightPct: 40,
    restRotateDeg: -1.6,
    spineAnchorY: 34,
  },
  {
    id: 'res-cintas',
    code: '04 · CINTAS',
    title: { es: 'Unión mediante cintas', en: 'Ribbon-tied seams' },
    transferNote: {
      es: 'UNIÓN DE PLANOS & LAZOS',
      en: 'PANEL JOINING & TIES',
    },
    src: '/assets/aistudio/descanso_res_04_cintas.png',
    boardSrc: '/assets/aistudio/3.6_Concepto_4a43e351.jpg',
    alt: {
      es: 'Recurso ropa de cama: funda de almohada rayada celeste unida con cintas de algodón blancas',
      en: 'Bedding resource: sky-blue striped pillowcase joined with white cotton ribbons',
    },
    stripeMoodId: 'blush-ticking',
    initialX: 40,
    initialY: 56,
    widthPct: 20,
    heightPct: 38,
    restRotateDeg: 1.8,
    spineAnchorY: 74,
  },
];

export function buildInitialDescansoPositions(): Record<string, SpecimenPosition> {
  const initial: Record<string, SpecimenPosition> = {};
  for (const item of DESCANSO_RESOURCES) {
    initial[item.id] = { x: item.initialX, y: item.initialY };
  }
  return initial;
}
