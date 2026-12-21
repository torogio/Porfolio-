import type { Language } from '../data/i18n';

export const DINAMICA_BRICK_BG =
  '/assets/aistudio/Mesa_de_trabajo_1_copia_23-100_b47163fc.jpg';

export const DINAMICA_HERO_VIDEO =
  '/assets/aistudio/Generated_Video_December_10__2026_-_7_00PM_495d466d.mp4';

export const DINAMICA_OBJECT_VIDEO =
  '/assets/aistudio/Generated_Video_December_10__2026_-_6_54PM_f9f76822.mp4';

export interface DinamicaSingularObject {
  id: string;
  code: string;
  kind: 'image' | 'video';
  src: string;
  posterSrc?: string;
  title: Record<Language, string>;
  note: Record<Language, string>;
  accent: string;
  size: 'sm' | 'md' | 'lg';
  floatDelay: number;
  restRotateDeg: number;
}

export interface DinamicaPlanPlate {
  id: string;
  code: string;
  src: string;
  isCutout?: boolean;
  alt: Record<Language, string>;
  title: Record<Language, string>;
  caption: Record<Language, string>;
}

export interface DinamicaBodyPhoto {
  id: string;
  src: string;
  alt: Record<Language, string>;
  caption: Record<Language, string>;
  orientation: 'portrait' | 'landscape' | 'square';
  objectClass?: string;
}

export interface DinamicaFlipbookPage {
  pageNumber: number;
  src: string;
  label: Record<Language, string>;
  alt: Record<Language, string>;
}

export interface ObjectSpinState {
  rotateY: number;
  rotateX: number;
}

export const DINAMICA_SINGULAR_OBJECTS: DinamicaSingularObject[] = [
  {
    id: 'obj-01-cuatro-globos',
    code: 'OBJ·01',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_01.png',
    title: {
      es: 'Mordaza de cuatro globos de látex inflados',
      en: 'Four Inflated Latex Balloons Clamp',
    },
    note: {
      es: 'Cuatro globos de látex rosas inflados tensionados a través de dientes de ladrillo hueco.',
      en: 'Four inflated pink latex balloons tensioned through slotted terracotta brick teeth.',
    },
    accent: '#F58AB4',
    size: 'lg',
    floatDelay: 0,
    restRotateDeg: -3,
  },
  {
    id: 'obj-02-domo-amarillo-video',
    code: 'OBJ·02 · VIDEO',
    kind: 'video',
    src: DINAMICA_OBJECT_VIDEO,
    posterSrc: '/assets/aistudio/dinamica_obj_02.png',
    title: {
      es: 'Globo de látex inflado en acción',
      en: 'Inflated Latex Balloon in Motion',
    },
    note: {
      es: 'Registro cinético del globo de látex amarillo inflándose y abrazando cuatro módulos de ladrillo.',
      en: 'Kinetic study of the yellow latex balloon inflating around four brick segments.',
    },
    accent: '#F2DE38',
    size: 'lg',
    floatDelay: 0.4,
    restRotateDeg: 1.5,
  },
  {
    id: 'obj-03-triangulo-amarillo',
    code: 'OBJ·03',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_03.png',
    title: {
      es: 'Tensor triangular de globo de látex',
      en: 'Triangular Latex Balloon Tensioner',
    },
    note: {
      es: 'Globo de látex amarillo en máxima tracción sobre un fragmento recto de cerámica.',
      en: 'Yellow latex balloon pulled into triangular tension against a brick anchor.',
    },
    accent: '#F2DE38',
    size: 'md',
    floatDelay: 0.8,
    restRotateDeg: 4,
  },
  {
    id: 'obj-04-peine-verde',
    code: 'OBJ·04',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_04.png',
    title: {
      es: 'Peine de ladrillo y globo de látex',
      en: 'Latex Balloon-Bound Brick Comb',
    },
    note: {
      es: 'Ladrillo acanalado seccionado y ceñido con globo de látex verde y alambre.',
      en: 'Sectioned fluted brick bound along its crest with a green latex balloon and wire.',
    },
    accent: '#6BDC4F',
    size: 'md',
    floatDelay: 1.1,
    restRotateDeg: -2.5,
  },
  {
    id: 'obj-05-corona-rosa',
    code: 'OBJ·05',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_05.png',
    title: {
      es: 'Trama trenzada de globos de látex inflados',
      en: 'Braided Inflated Latex Balloons Wreath',
    },
    note: {
      es: 'Anillo modular de globos de látex rosas inflados y anudados con globo de látex amarillo.',
      en: 'Modular ring of twisted inflated pink latex balloons clasped with a yellow latex balloon.',
    },
    accent: '#F25C9B',
    size: 'lg',
    floatDelay: 0.3,
    restRotateDeg: 3,
  },
  {
    id: 'obj-06-bolso-violeta',
    code: 'OBJ·06',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_06.png',
    title: {
      es: 'Contenedor de globos de látex inflados',
      en: 'Inflated Latex Balloons Vessel',
    },
    note: {
      es: 'Núcleo de ladrillo envuelto en globos de látex violetas inflados con correa de globo de látex amarillo.',
      en: 'Brick core wrapped in inflated violet latex balloons suspended from a yellow latex balloon strap.',
    },
    accent: '#A17CE0',
    size: 'lg',
    floatDelay: 0.9,
    restRotateDeg: -2,
  },
  {
    id: 'obj-07-abrazo-diagonal',
    code: 'OBJ·07',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_07.png',
    title: {
      es: 'Abrazo diagonal de globo de látex inflado',
      en: 'Diagonal Inflated Latex Balloon Embrace',
    },
    note: {
      es: 'Globo de látex rosa inflado estrangulado en diagonal por una hilera de ladrillo.',
      en: 'Inflated pink latex balloon cinched diagonally across a terracotta strip.',
    },
    accent: '#F6B1CC',
    size: 'md',
    floatDelay: 1.3,
    restRotateDeg: -4,
  },
  {
    id: 'obj-08-anillo-policromo',
    code: 'OBJ·08',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_08.png',
    title: {
      es: 'Brazalete policromo de globos de látex',
      en: 'Polychrome Latex Balloons Cuff',
    },
    note: {
      es: 'Módulos cerámicos recubiertos en globos de látex verdes, corales y celestes cerrados con globo de látex amarillo.',
      en: 'Ceramic modules sheathed in green, coral, and sky latex balloons tied with a yellow latex balloon.',
    },
    accent: '#49B8E6',
    size: 'md',
    floatDelay: 0.5,
    restRotateDeg: 2.5,
  },
  {
    id: 'obj-09-colgante-celeste',
    code: 'OBJ·09',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_09.png',
    title: {
      es: 'Colgante acordonado con globos de látex',
      en: 'Latex Balloon-Laced Pendant',
    },
    note: {
      es: 'Gota de ladrillo enmarcada en globo de látex rosa con entramado frontal y cinta de globo de látex celeste.',
      en: 'Teardrop brick framed in a pink latex balloon with sky-blue latex balloon criss-cross lacing.',
    },
    accent: '#49B8E6',
    size: 'md',
    floatDelay: 1.5,
    restRotateDeg: -1.5,
  },
  {
    id: 'obj-10-barra-esfera',
    code: 'OBJ·10',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_10.png',
    title: {
      es: 'Visor vertical y globo de látex inflado',
      en: 'Vertical Visor & Inflated Latex Balloon',
    },
    note: {
      es: 'Eje cerámico ribeteado en globo de látex verde perforado por un globo de látex rosa inflado.',
      en: 'Ceramic spine trimmed in a green latex balloon pierced by an inflated pink latex balloon.',
    },
    accent: '#6BDC4F',
    size: 'md',
    floatDelay: 0.2,
    restRotateDeg: 2,
  },
  {
    id: 'obj-11-gemelas-amarillas',
    code: 'OBJ·11',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_11.png',
    title: {
      es: 'Dos globos de látex amarillos inflados',
      en: 'Twin Inflated Yellow Latex Balloons',
    },
    note: {
      es: 'Dos globos de látex amarillos inflados brotando desde una base cerámica verde.',
      en: 'Two inflated yellow latex balloons emerging from a green-rimmed ceramic plinth.',
    },
    accent: '#F2DE38',
    size: 'sm',
    floatDelay: 1.0,
    restRotateDeg: -3,
  },
  {
    id: 'obj-12-brote-verde',
    code: 'OBJ·12',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_12.png',
    title: {
      es: 'Globo de látex verde inflado en cuña',
      en: 'Inflated Green Latex Balloon Wedge',
    },
    note: {
      es: 'Globo de látex verde inflado en cuña entre dos bloques apilados de ladrillo.',
      en: 'Inflated green latex balloon wedged between two stacked brick blocks.',
    },
    accent: '#58D647',
    size: 'md',
    floatDelay: 0.7,
    restRotateDeg: 3.5,
  },
  {
    id: 'obj-13-arco-rosa',
    code: 'OBJ·13',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_13.png',
    title: {
      es: 'Arco de globos de látex inflados',
      en: 'Inflated Latex Balloons Arch',
    },
    note: {
      es: 'Arco de globos de látex rosas inflados y tirantes anclados en base cerámica.',
      en: 'Inflated pink latex balloons arch and straps anchored to a yellow-bound brick base.',
    },
    accent: '#F59CC0',
    size: 'md',
    floatDelay: 1.2,
    restRotateDeg: -2,
  },
  {
    id: 'obj-14-montura-rosa',
    code: 'OBJ·14',
    kind: 'image',
    src: '/assets/aistudio/dinamica_obj_14.png',
    title: {
      es: 'Montura de globos de látex inflados',
      en: 'Inflated Latex Balloons Saddle',
    },
    note: {
      es: 'Base blanda de tres globos de látex rosas inflados sosteniendo un ángulo rígido de ladrillo.',
      en: 'Soft base of three inflated pink latex balloons carrying an angled terracotta brick saddle.',
    },
    accent: '#F58AB4',
    size: 'sm',
    floatDelay: 0.6,
    restRotateDeg: 2.5,
  },
];

export const DINAMICA_PLAN_PLATES: DinamicaPlanPlate[] = [
  {
    id: 'plan-01-catalogo',
    code: 'PLANTA · 01',
    src: '/assets/aistudio/dinamica_plan_02.png',
    isCutout: true,
    alt: {
      es: 'Catálogo en planta recortado de diez objetos escultóricos de ladrillo y globos de látex ordenados en tres hileras',
      en: 'Cutout plan-view catalog of ten brick-and-latex-balloon sculptural objects arranged in three rows',
    },
    title: {
      es: 'Sistema en planta · 10 módulos',
      en: 'Plan System · 10 Modules',
    },
    caption: {
      es: 'Diálogo entre globos de látex y fragmentos de ladrillo con alambre.',
      en: 'Dialogue between latex balloons and wired brick fragments.',
    },
  },
  {
    id: 'plan-02-mesa',
    code: 'PLANTA · 02',
    src: '/assets/aistudio/dinamica_plan_01.jpg',
    isCutout: false,
    alt: {
      es: 'Vista cenital en mesa de estudio con la familia completa de doce objetos de ladrillo hueco y globos de látex',
      en: 'Overhead studio table flat-lay showing the full family of twelve hollow-brick and latex-balloon accessories',
    },
    title: {
      es: 'Inventario en mesa de taller',
      en: 'Studio Table Inventory',
    },
    caption: {
      es: 'Familia completa dispuesta en escala comparativa antes de pasar al cuerpo.',
      en: 'Full family laid out at comparative scale prior to body placement.',
    },
  },
];

export const DINAMICA_BODY_PHOTOS: DinamicaBodyPhoto[] = [
  {
    id: 'body-06-ojo',
    src: '/assets/aistudio/dinamica_body_06.jpg',
    alt: {
      es: 'Retrato frontal con barra de ladrillo ribeteada en globo de látex verde y globo de látex rosa inflado cubriendo un ojo',
      en: 'Front portrait holding green latex balloon-trimmed brick bar with an inflated pink latex balloon over one eye',
    },
    caption: {
      es: '01 — VISOR / LADRILLO Y GLOBO DE LÁTEX ROSA INFLADO SOBRE EL ROSTRO',
      en: '01 — VISOR / BRICK & INFLATED PINK LATEX BALLOON OVER THE FACE',
    },
    orientation: 'portrait',
    objectClass: 'object-[50%_24%]',
  },
  {
    id: 'body-05-oreja',
    src: '/assets/aistudio/dinamica_body_05.jpg',
    alt: {
      es: 'Perfil de modelo con accesorio auricular escultórico de ladrillo hueco y globo de látex verde inflado',
      en: 'Side profile wearing hollow-brick and inflated green latex balloon sculptural ear piece',
    },
    caption: {
      es: '02 — PERFIL / PIEZA AURICULAR EN LADRILLO Y GLOBO DE LÁTEX VERDE INFLADO',
      en: '02 — PROFILE / BRICK & INFLATED GREEN LATEX BALLOON EAR PIECE',
    },
    orientation: 'portrait',
    objectClass: 'object-[50%_26%]',
  },
  {
    id: 'body-03-nudillos',
    src: '/assets/aistudio/dinamica_body_03.jpg',
    alt: {
      es: 'Mano vistiendo anillo escultórico policromo de módulos de ladrillo envueltos en globos de látex verdes, rosas, celestes y amarillos',
      en: 'Hand wearing polychrome sculptural knuckle piece of brick modules wrapped in green, pink, sky, and yellow latex balloons',
    },
    caption: {
      es: '03 — NUDILLOS / ANILLO MODULAR EN GLOBOS DE LÁTEX Y CERÁMICA',
      en: '03 — KNUCKLES / LATEX BALLOONS & CERAMIC MODULAR RING',
    },
    orientation: 'portrait',
    objectClass: 'object-[50%_38%]',
  },
  {
    id: 'body-01-mano-amarilla',
    src: '/assets/aistudio/dinamica_body_01.jpg',
    alt: {
      es: 'Globo de látex amarillo inflado con tres bulbos y cuatro segmentos de ladrillo calzado sobre el dorso de la mano',
      en: 'Inflated yellow latex balloon with four brick segments worn across the back of the hand',
    },
    caption: {
      es: '04 — DORSO / GLOBO DE LÁTEX AMARILLO INFLADO Y CUATRO DIENTES DE LADRILLO',
      en: '04 — BACK OF HAND / INFLATED YELLOW LATEX BALLOON & FOUR BRICK TEETH',
    },
    orientation: 'square',
    objectClass: 'object-center',
  },
  {
    id: 'body-02-muneca-rosa',
    src: '/assets/aistudio/dinamica_body_02.jpg',
    alt: {
      es: 'Brazalete de globos de látex rosa inflados y ladrillo abrazando el antebrazo y la muñeca',
      en: 'Inflated pastel pink latex balloons and brick bracelet hugging the forearm and wrist',
    },
    caption: {
      es: '05 — MUÑECA / GLOBOS DE LÁTEX ROSA INFLADOS EN ANTEBRAZO',
      en: '05 — WRIST / INFLATED PINK LATEX BALLOONS ON FOREARM',
    },
    orientation: 'landscape',
    objectClass: 'object-[50%_46%]',
  },
  {
    id: 'body-04-anillo-rosa',
    src: '/assets/aistudio/dinamica_body_04.jpg',
    alt: {
      es: 'Mano sosteniendo pieza de dos globos de látex rosas inflados atravesados por ladrillo entre los dedos',
      en: 'Hand wearing two inflated pink latex balloons pierced by terracotta brick across fingers',
    },
    caption: {
      es: '06 — DEDOS / PRESIÓN DE GLOBOS DE LÁTEX ROSA INFLADOS Y LADRILLO',
      en: '06 — FINGERS / INFLATED PINK LATEX BALLOONS & BRICK RING',
    },
    orientation: 'landscape',
    objectClass: 'object-[50%_48%]',
  },
  {
    id: 'body-07-punos-amarillos',
    src: '/assets/aistudio/dinamica_body_07.jpg',
    alt: {
      es: 'Dos puños cerrados comprimiendo dos globos de látex amarillos inflados sobre base verde y ladrillo',
      en: 'Two clenched fists compressing two inflated yellow latex balloons on green-rimmed brick',
    },
    caption: {
      es: '07 — TENSIÓN / COMPRESIÓN DE GLOBOS DE LÁTEX AMARILLOS INFLADOS',
      en: '07 — TENSION / COMPRESSION OF INFLATED YELLOW LATEX BALLOONS',
    },
    orientation: 'landscape',
    objectClass: 'object-[50%_45%]',
  },
];

const FLIPBOOK_CHAPTER_LABELS: Record<number, { es: string; en: string }> = {
  1: { es: 'TAPA · DINÁMICA CONSTRUCTIVA', en: 'COVER · DINÁMICA CONSTRUCTIVA' },
  2: { es: 'PRÓLOGO · UN ABRAZO DONDE SEA', en: 'PROLOGUE · AN EMBRACE ANYWHERE' },
  3: { es: 'TEXTO · RECUBRIR LO OCULTO', en: 'TEXT · COVERING THE HIDDEN' },
  4: { es: 'MANIFIESTO · CASA DE GLOBOS Y FIESTA DE LADRILLOS', en: 'MANIFESTO · HOUSE OF BALLOONS & PARTY OF BRICKS' },
  14: { es: 'DESPIECE · FRAGMENTOS DE LADRILLO', en: 'DISSECTION · BRICK FRAGMENTS' },
  26: { es: 'EPÍLOGO Y AGRADECIMIENTOS', en: 'EPILOGUE & ACKNOWLEDGMENTS' },
  27: { es: 'CONTRATAPA · FADU CÁTEDRA KWEITEL', en: 'BACK COVER · FADU CÁTEDRA KWEITEL' },
};

export const DINAMICA_FLIPBOOK_PAGES: DinamicaFlipbookPage[] = Array.from(
  { length: 27 },
  (_, idx) => {
    const pageNumber = idx + 1;
    const padded = String(pageNumber).padStart(2, '0');
    const customLabel = FLIPBOOK_CHAPTER_LABELS[pageNumber];
    return {
      pageNumber,
      src: `/assets/aistudio/dinamica_book_${padded}.png`,
      label: customLabel ?? {
        es: `PLIEGO ${padded} · LIBRO DE ARTISTA`,
        en: `SPREAD ${padded} · ARTIST BOOK`,
      },
      alt: {
        es: `Libro Dinámica Constructiva — Pliego ${padded} de 27 con silueta de casa`,
        en: `Dinámica Constructiva Artist Book — House-shaped spread ${padded} of 27`,
      },
    };
  }
);

export interface FloatingObjectPosition {
  xPct: number;
  yPct: number;
}

export interface FloatingObjectLayoutItem extends FloatingObjectPosition {
  id: string;
  widthPx: number;
}

/**
 * Curated compact floating constellation for all 14 sculptural objects
 * (13 transparent cutouts + 1 looping video piece) on an airy single-screen stage.
 */
export const DINAMICA_FLOATING_LAYOUT: FloatingObjectLayoutItem[] = [
  { id: 'obj-01-cuatro-globos', xPct: 11, yPct: 22, widthPx: 142 },
  { id: 'obj-02-domo-amarillo-video', xPct: 30, yPct: 24, widthPx: 164 },
  { id: 'obj-05-corona-rosa', xPct: 51, yPct: 20, widthPx: 144 },
  { id: 'obj-06-bolso-violeta', xPct: 71, yPct: 24, widthPx: 146 },
  { id: 'obj-03-triangulo-amarillo', xPct: 89, yPct: 22, widthPx: 124 },
  { id: 'obj-04-peine-verde', xPct: 16, yPct: 54, widthPx: 140 },
  { id: 'obj-08-anillo-policromo', xPct: 37, yPct: 55, widthPx: 126 },
  { id: 'obj-12-brote-verde', xPct: 56, yPct: 52, widthPx: 134 },
  { id: 'obj-07-abrazo-diagonal', xPct: 75, yPct: 54, widthPx: 134 },
  { id: 'obj-09-colgante-celeste', xPct: 90, yPct: 53, widthPx: 116 },
  { id: 'obj-10-barra-esfera', xPct: 14, yPct: 81, widthPx: 130 },
  { id: 'obj-11-gemelas-amarillas', xPct: 38, yPct: 82, widthPx: 120 },
  { id: 'obj-13-arco-rosa', xPct: 62, yPct: 81, widthPx: 134 },
  { id: 'obj-14-montura-rosa', xPct: 83, yPct: 82, widthPx: 120 },
];

/**
 * Returns the initial percentage coordinates keyed by object ID.
 */
export function getInitialFloatingPositions(): Record<
  string,
  FloatingObjectPosition
> {
  const map: Record<string, FloatingObjectPosition> = {};
  for (const item of DINAMICA_FLOATING_LAYOUT) {
    map[item.id] = { xPct: item.xPct, yPct: item.yPct };
  }
  return map;
}

/**
 * Clamps dragged object coordinates safely within the floating stage bounds
 * so no sculptural piece can ever be lost outside the viewport.
 */
export function clampFloatingObjectPosition(
  pos: FloatingObjectPosition
): FloatingObjectPosition {
  const safeX = Number.isFinite(pos.xPct) ? pos.xPct : 50;
  const safeY = Number.isFinite(pos.yPct) ? pos.yPct : 50;
  return {
    xPct: Number(Math.max(6, Math.min(94, safeX)).toFixed(2)),
    yPct: Number(Math.max(10, Math.min(90, safeY)).toFixed(2)),
  };
}

/**
 * Brings the grabbed sculptural object cleanly to the top of the visual stack.
 */
export function bringFloatingObjectToFront(
  order: string[],
  targetId: string
): string[] {
  const filtered = order.filter((id) => id !== targetId);
  return [...filtered, targetId];
}

/**
 * Safely steps the flipbook spread index within [0, total - 1].
 */
export function stepFlipbookSpread(
  currentIndex: number,
  delta: number,
  total: number = DINAMICA_FLIPBOOK_PAGES.length
): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, currentIndex + delta));
}

/**
 * Returns normalized reading progress in [0, 1] for the flipbook scrubber.
 */
export function computeFlipbookProgress(
  currentIndex: number,
  total: number = DINAMICA_FLIPBOOK_PAGES.length
): number {
  if (total <= 1) return 1;
  const clamped = Math.max(0, Math.min(total - 1, currentIndex));
  return Number((clamped / (total - 1)).toFixed(4));
}
