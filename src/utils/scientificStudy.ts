import type { Language } from '../data/i18n';

export interface ScientificSpecimen {
  id: string;
  code: string;
  src: string;
  alt: Record<Language, string>;
  title: Record<Language, string>;
  transferNote: Record<Language, string>;
  /** Initial desktop top-left coordinates as percentage of stage width/height */
  initialX: number;
  initialY: number;
  /** Desktop floating visual width as percentage of stage width */
  widthPct: number;
  /** Approximate height as percentage of stage height for safe clamping */
  heightPct: number;
  /** Subtle organic rest rotation in degrees */
  restRotateDeg: number;
  /** Anchor Y (percentage) along the central axis where dotted leader line connects */
  spineAnchorY: number;
  /** Wide horizontal strip (e.g. microscopy texture band) */
  isWideStrip?: boolean;
}

export interface SpecimenPosition {
  x: number;
  y: number;
}

export const SPECIMEN_DRAG_THRESHOLD_PX = 6;

/**
 * Concise, unframed 4-specimen biomorphological study:
 * 1 single insect, wings, carapace, and microscopy textures — freely draggable.
 */
export const POETICA_SPECIMENS: ScientificSpecimen[] = [
  {
    id: 'sci-carapace',
    code: '01 · CAPARAZÓN',
    src: '/assets/aistudio/poetica_sci_01_carapace_cutout.png',
    alt: {
      es: 'Caparazón y pronoto espinoso del insecto referente',
      en: 'Spiny carapace and pronotum of the reference insect',
    },
    title: {
      es: 'Caparazón',
      en: 'Carapace',
    },
    transferNote: {
      es: 'Peto & hombreras rígidas',
      en: 'Chest shield & shoulder armor',
    },
    initialX: 4,
    initialY: 10,
    widthPct: 24,
    heightPct: 44,
    restRotateDeg: -2.2,
    spineAnchorY: 28,
  },
  {
    id: 'sci-dorsal',
    code: '02 · ESPECIMEN',
    src: '/assets/aistudio/poetica_sci_04_dorsal.png',
    alt: {
      es: 'Vista dorsal completa del insecto referente con extremidades articuladas',
      en: 'Full dorsal view of the reference insect with articulated limbs',
    },
    title: {
      es: 'Morfología dorsal',
      en: 'Dorsal morphology',
    },
    transferNote: {
      es: 'Articulación ergonómica',
      en: 'Ergonomic joint patterning',
    },
    initialX: 39,
    initialY: 6,
    widthPct: 21,
    heightPct: 54,
    restRotateDeg: 0.8,
    spineAnchorY: 36,
  },
  {
    id: 'sci-wings',
    code: '03 · ALAS',
    src: '/assets/aistudio/poetica_sci_02_wings.png',
    alt: {
      es: 'Estudio de alas y élitro desplegado del insecto referente',
      en: 'Study of unfolded wings and elytron of the reference insect',
    },
    title: {
      es: 'Alas & élitro',
      en: 'Wings & elytron',
    },
    transferNote: {
      es: 'Capas & fuelles laterales',
      en: 'Layers & expansion gussets',
    },
    initialX: 72,
    initialY: 9,
    widthPct: 23,
    heightPct: 46,
    restRotateDeg: 2.0,
    spineAnchorY: 30,
  },
  {
    id: 'sci-textures',
    code: '04 · TEXTURAS',
    src: '/assets/aistudio/poetica_sci_06_textures.jpg',
    alt: {
      es: 'Muestras microscópicas de venación y superficies del insecto',
      en: 'Microscopic swatches of insect venation and surfaces',
    },
    title: {
      es: 'Micro-texturas',
      en: 'Micro-textures',
    },
    transferNote: {
      es: 'Acolchado, relieves & cordón',
      en: 'Quilting, reliefs & lacing',
    },
    initialX: 24,
    initialY: 68,
    widthPct: 52,
    heightPct: 26,
    restRotateDeg: -0.4,
    spineAnchorY: 79,
    isWideStrip: true,
  },
];

export function buildInitialSpecimenPositions(
  specimens: readonly ScientificSpecimen[] = POETICA_SPECIMENS
): Record<string, SpecimenPosition> {
  const map: Record<string, SpecimenPosition> = {};
  for (const specimen of specimens) {
    map[specimen.id] = { x: specimen.initialX, y: specimen.initialY };
  }
  return map;
}

export function clampSpecimenPosition(
  xPct: number,
  yPct: number,
  widthPct: number,
  heightPct: number,
  marginPct: number = 1.5
): SpecimenPosition {
  const maxX = Math.max(marginPct, 100 - widthPct - marginPct);
  const maxY = Math.max(marginPct, 100 - heightPct - marginPct);
  return {
    x: Number(Math.max(marginPct, Math.min(maxX, xPct)).toFixed(2)),
    y: Number(Math.max(marginPct, Math.min(maxY, yPct)).toFixed(2)),
  };
}

export function bringSpecimenToFront(
  order: readonly string[],
  id: string
): string[] {
  const filtered = order.filter((item) => item !== id);
  filtered.push(id);
  return filtered;
}

export function isSpecimenClick(
  dxPx: number,
  dyPx: number,
  thresholdPx: number = SPECIMEN_DRAG_THRESHOLD_PX
): boolean {
  return Math.hypot(dxPx, dyPx) < thresholdPx;
}

export function computeSpecimenCenter(
  pos: SpecimenPosition,
  widthPct: number,
  heightPct: number
): SpecimenPosition {
  return {
    x: Number((pos.x + widthPct / 2).toFixed(2)),
    y: Number((pos.y + heightPct / 2).toFixed(2)),
  };
}
