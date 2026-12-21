/**
 * Pure data & interactive floating-field logic for Project 00-7:
 * SIEMPRE QUISE UNA ESPADA.
 */

export const ESPADA_COVER_CUTOUT = '/assets/aistudio/espada_cover_cutout.png';
export const ESPADA_SYSTEM_CUTOUT = '/assets/aistudio/espada_system_cutout.png';
export const ESPADA_SYSTEM_ORIGINAL = '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_1_4e158935.png';
export const ESPADA_BOOK_PDF_URL = '/assets/aistudio/0.2_Ambrogio_Tobias_Libro_2886a9b6.pdf';
export const ESPADA_BOOK_PAGE_COUNT = 46;

export const ESPADA_BG_MOTIFS = {
  grassFlower: '/assets/aistudio/espada_bg/grass_flower.png',
  tinyCape: '/assets/aistudio/espada_bg/tiny_cape.png',
  crestHelm: '/assets/aistudio/espada_bg/crest_helm.png',
  crestSword: '/assets/aistudio/espada_bg/crest_sword.png',
  tendrilLeft: '/assets/aistudio/espada_bg/tendril_left.png',
  tendrilRight: '/assets/aistudio/espada_bg/tendril_right.png',
  wingRed: '/assets/aistudio/espada_bg/wing_red.png',
  wingBlue: '/assets/aistudio/espada_bg/wing_blue.png',
  patioWall: '/assets/aistudio/espada_bg/patio_wall.jpg',
} as const;

export interface EspadaObjectMaterial {
  name: { es: string; en: string };
  detail: { es: string; en: string };
  swatch: string;
}

export interface EspadaObjectItem {
  id: string;
  code: string;
  title: { es: string; en: string };
  role: { es: string; en: string };
  subtitle: { es: string; en: string };
  constructionNote: { es: string; en: string };
  materials: EspadaObjectMaterial[];
  image: string;
  originalImage: string;
  accent: string;
  /** Initial x position in percent [10..90] */
  x: number;
  /** Initial y position in percent [16..84] */
  y: number;
  /** Resting rotation in degrees */
  tiltDeg: number;
  /** Desktop visual width in pixels (scaled proportionally on smaller screens) */
  widthPx: number;
  /** Vertical float phase in seconds */
  floatDelaySec: number;
  /** Vertical float duration in seconds */
  floatDurationSec: number;
}

export interface EspadaObjectPosition {
  x: number;
  y: number;
  z: number;
}

export interface EspadaSystemNote {
  code: string;
  label: { es: string; en: string };
  detail: { es: string; en: string };
  swatch: string;
}

export const ESPADA_OBJECTS: EspadaObjectItem[] = [
  {
    id: 'esp-01-espada',
    code: 'ESP·01',
    title: { es: 'Espada de hoja de palmera', en: 'Palm-Leaf Sword' },
    role: { es: 'Arma principal', en: 'Primary Blade' },
    subtitle: {
      es: 'Hoja de palmera tallada, guarda metálica fundida y globo de látex rojo sin inflar',
      en: 'Carved palm leaf blade, cast metal guard & uninflated red latex balloon',
    },
    constructionNote: {
      es: 'Pieza central del arsenal: parte de una hoja de palmera seca desbastada hasta lograr filo y nervadura, abrazada por una guarda metálica moldeada a mano y rematada por un globo de látex rojo usado sin inflar que funciona como sujeción.',
      en: 'Centerpiece of the arsenal: carved from a dried palm leaf tapered to a rigid blade, collared with a hand-formed metal crossguard and anchored by an uninflated red latex balloon used as a tension strap.',
    },
    materials: [
      {
        name: { es: 'Hoja de palmera tallada', en: 'Carved Palm Leaf' },
        detail: {
          es: 'Hoja de palmera seca cortada longitudinalmente para aprovechar su rigidez y curvatura natural.',
          en: 'Dried palm leaf cut lengthwise to preserve its natural rigidity and ribbed curve.',
        },
        swatch: '#B99A73',
      },
      {
        name: { es: 'Guarda metálica moldeada', en: 'Formed Metal Crossguard' },
        detail: {
          es: 'Pieza de metal fundido y plegado que envuelve la transición entre hoja y empuñadura.',
          en: 'Cast and folded metal collar locking the junction between blade and grip.',
        },
        swatch: '#858B92',
      },
      {
        name: { es: 'Globo de látex rojo sin inflar', en: 'Uninflated Red Latex Balloon' },
        detail: {
          es: 'Usado sin inflar como tensión modular que fija el puño y enlaza la espada con el resto del sistema.',
          en: 'Used uninflated as a modular tension strap securing the grip and linking the sword to the full arsenal.',
        },
        swatch: '#D12B2B',
      },
    ],
    image: '/assets/aistudio/espada_obj_01.png',
    originalImage: '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_2_500e3b60.png',
    accent: '#D12B2B',
    x: 24,
    y: 22,
    tiltDeg: -6,
    widthPx: 255,
    floatDelaySec: 0,
    floatDurationSec: 5.4,
  },
  {
    id: 'esp-02-daga',
    code: 'ESP·02',
    title: { es: 'Punta triangular', en: 'Triangular Dart' },
    role: { es: 'Proyectil / Daga corta', en: 'Short Blade / Dart' },
    subtitle: {
      es: 'Hoja de palmera ahusada con lazo de globo de látex sin inflar',
      en: 'Tapered palm leaf blade with uninflated red latex balloon loop',
    },
    constructionNote: {
      es: 'Fragmento liviano de hoja de palmera ahusado en cuña aguda; dos perforaciones laterales permiten pasar el globo de látex rojo sin inflar en V para calzarlo en la mano o acoplarlo sobre el escudo.',
      en: 'Lightweight palm leaf wedge tapered to a sharp tip, perforated along both flanks so the uninflated red latex balloon slips onto the hand or clips onto the shield.',
    },
    materials: [
      {
        name: { es: 'Hoja de palmera ahusada', en: 'Tapered Palm Leaf' },
        detail: {
          es: 'Corte triangular limpio que conserva las estrías paralelas de la hoja de palmera.',
          en: 'Clean triangular cut retaining the parallel longitudinal striations of the palm leaf.',
        },
        swatch: '#B99A73',
      },
      {
        name: { es: 'Globo de látex rojo sin inflar', en: 'Uninflated Red Latex Balloon' },
        detail: {
          es: 'Usado sin inflar y tensado en V con tope interior para llevar la pieza sujeta a los dedos o al brazo.',
          en: 'Uninflated balloon tensioned in a V-loop with internal stoppers for direct hand carry or modular attachment.',
        },
        swatch: '#D12B2B',
      },
    ],
    image: '/assets/aistudio/espada_obj_02.png',
    originalImage: '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_2_500e3b60.png',
    accent: '#D12B2B',
    x: 52,
    y: 19,
    tiltDeg: 5,
    widthPx: 165,
    floatDelaySec: 0.7,
    floatDurationSec: 4.9,
  },
  {
    id: 'esp-03-brazal',
    code: 'ESP·03',
    title: { es: 'Escudo de antebrazo', en: 'Forearm Buckler' },
    role: { es: 'Defensa de antebrazo', en: 'Forearm Guard' },
    subtitle: {
      es: 'Hoja de palmera acanalada, arnés de chapa perforada y globo de látex sin inflar',
      en: 'Ribbed palm leaf plate, perforated metal harness & uninflated red latex balloon',
    },
    constructionNote: {
      es: 'Placa curva de hoja de palmera que se adapta directamente al contorno del antebrazo mediante un arnés de chapa metálica perforada y un globo de látex rojo sin inflar que ajusta el calce.',
      en: 'Curved palm leaf plate contoured directly to the forearm via a perforated sheet-metal harness and an uninflated red latex balloon adjusting the fit.',
    },
    materials: [
      {
        name: { es: 'Hoja de palmera acanalada', en: 'Ribbed Palm Leaf' },
        detail: {
          es: 'Superficie rígida liviana tallada en escudo alargado para cubrir el brazo.',
          en: 'Lightweight rigid palm leaf shaped into an elongated protective guard.',
        },
        swatch: '#B99A73',
      },
      {
        name: { es: 'Arnés de chapa perforada', en: 'Perforated Sheet Metal' },
        detail: {
          es: 'Banda metálica calada y doblada a mano que actúa como sujeción estructural.',
          en: 'Hand-bent perforated metal strap serving as the structural forearm mount.',
        },
        swatch: '#8B9097',
      },
      {
        name: { es: 'Globo de látex rojo sin inflar', en: 'Uninflated Red Latex Balloon' },
        detail: {
          es: 'Atraviesa las perforaciones sin inflar para regular la presión elástica sobre la manga y el brazo.',
          en: 'Threaded uninflated through the perforations to calibrate elastic tension over the sleeve and wrist.',
        },
        swatch: '#D12B2B',
      },
    ],
    image: '/assets/aistudio/espada_obj_03.png',
    originalImage: '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_2_500e3b60.png',
    accent: '#D12B2B',
    x: 78,
    y: 23,
    tiltDeg: -4,
    widthPx: 215,
    floatDelaySec: 1.3,
    floatDurationSec: 5.8,
  },
  {
    id: 'esp-04-capucha',
    code: 'ESP·04',
    title: { es: 'Yelmo plegado', en: 'Folded Helm' },
    role: { es: 'Protección craneal', en: 'Headpiece / Helm' },
    subtitle: {
      es: 'Hoja de palmera plegada, manguito perforado y silicona azul con color',
      en: 'Folded palm leaf, perforated sleeve & tinted blue silicone',
    },
    constructionNote: {
      es: 'Dos hojas de palmera ensambladas en pico proyectado hacia adelante como visera medieval; en el lomo lleva una vaina de chapa perforada, globo de látex rojo sin inflar y remate en silicona azul con color.',
      en: 'Two palm leaves folded forward into a sharp medieval visor beak, crowned along the ridge with a perforated metal sleeve, uninflated red latex balloon, and tinted blue silicone crest.',
    },
    materials: [
      {
        name: { es: 'Doble hoja de palmera plegada', en: 'Folded Palm Leaves' },
        detail: {
          es: 'Estructura envolvente en punta que cubre ojos y frente como visera orgánica.',
          en: 'Pointed enveloping palm leaf shell shielding brow and eyes like an organic visor.',
        },
        swatch: '#B99A73',
      },
      {
        name: { es: 'Manguito de chapa perforada', en: 'Perforated Metal Sleeve' },
        detail: {
          es: 'Vaina metálica curva montada sobre la cresta superior para alojar el remate.',
          en: 'Curved perforated sheet-metal socket mounted along the upper crest.',
        },
        swatch: '#8B9097',
      },
      {
        name: { es: 'Silicona con color', en: 'Tinted Blue Silicone' },
        detail: {
          es: 'Aplicación en silicona azul con color que corona el yelmo evocando los cascos de caballería.',
          en: 'Tinted blue silicone application crowning the helm, echoing storybook knight helmets.',
        },
        swatch: '#2656B8',
      },
    ],
    image: '/assets/aistudio/espada_obj_04.png',
    originalImage: '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_4_948c145e.png',
    accent: '#2656B8',
    x: 15,
    y: 52,
    tiltDeg: -5,
    widthPx: 132,
    floatDelaySec: 0.4,
    floatDurationSec: 5.2,
  },
  {
    id: 'esp-05-arco',
    code: 'ESP·05',
    title: { es: 'Arco alado', en: 'Winged Bow' },
    role: { es: 'Arma de tensión', en: 'Tension Bow' },
    subtitle: {
      es: 'Doble ala de hoja de palmera, globo de látex rojo sin inflar y silicona azul con color',
      en: 'Twin palm leaf wings, uninflated red latex balloon & tinted blue silicone',
    },
    constructionNote: {
      es: 'Arco simétrico construido con dos brazos curvos de hoja de palmera unidos por un eje metálico central; un globo de látex rojo sin inflar hace de cuerda elástica funcional junto a la flecha rematada en silicona azul con color.',
      en: 'Symmetrical bow built from twin curved palm leaf limbs joined at a central metal sleeve; an uninflated red latex balloon serves as a functional bowstring paired with an arrow tipped in tinted blue silicone.',
    },
    materials: [
      {
        name: { es: 'Brazos curvos de hoja de palmera', en: 'Curved Palm Leaf Limbs' },
        detail: {
          es: 'Dos alas ahusadas flexibles seleccionadas por su simetría y nervadura natural.',
          en: 'Paired tapered palm leaf limbs selected for balanced flex and symmetrical arc.',
        },
        swatch: '#B99A73',
      },
      {
        name: { es: 'Globo de látex rojo sin inflar', en: 'Uninflated Red Latex Balloon' },
        detail: {
          es: 'Usado sin inflar y anudado a las puntas del arco para aportar tensión elástica funcional.',
          en: 'Used uninflated and knotted tip to tip for real elastic draw tension.',
        },
        swatch: '#D12B2B',
      },
      {
        name: { es: 'Flecha con silicona azul con color', en: 'Tinted Blue Silicone Arrow' },
        detail: {
          es: 'Vástago de hoja de palmera rematado con aplicación escultórica en silicona azul con color.',
          en: 'Palm leaf arrow shaft finished with a sculpted tinted blue silicone tip.',
        },
        swatch: '#2656B8',
      },
    ],
    image: '/assets/aistudio/espada_obj_05.png',
    originalImage: '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_6_4af8704c.png',
    accent: '#2656B8',
    x: 38,
    y: 50,
    tiltDeg: 3,
    widthPx: 225,
    floatDelaySec: 1.1,
    floatDurationSec: 6.1,
  },
  {
    id: 'esp-06-peto',
    code: 'ESP·06',
    title: { es: 'Peto de silicona y hoja de palmera', en: 'Palm Leaf & Silicone Breastplate' },
    role: { es: 'Coraza frontal', en: 'Chest Armor' },
    subtitle: {
      es: 'Cono de hoja de palmera con globos de látex rojos sin inflar y silicona azul con color',
      en: 'Conical palm leaf shield with uninflated red latex balloons & tinted blue silicone',
    },
    constructionNote: {
      es: 'Escudo pectoral cónico en hoja de palmera seca atravesado por canales tensados con globos de látex rojos sin inflar y filamentos de silicona azul con color que vibran al caminar.',
      en: 'Conical chest shield cut from weathered palm leaf, laced with uninflated red latex balloons and flexible tinted blue silicone strands that shimmer in motion.',
    },
    materials: [
      {
        name: { es: 'Cono de hoja de palmera', en: 'Weathered Palm Leaf Cone' },
        detail: {
          es: 'Hoja de palmera seca con textura acanalada que envuelve el torso como peto.',
          en: 'Naturally seasoned ribbed palm leaf forming a protective conical breastplate.',
        },
        swatch: '#A79B8C',
      },
      {
        name: { es: 'Globos de látex rojos sin inflar', en: 'Uninflated Red Latex Balloons' },
        detail: {
          es: 'Tiras rojas sin inflar que cruzan el frente marcando ejes elásticos de anclaje.',
          en: 'Uninflated red latex strips crossing the front face as structural and graphic anchors.',
        },
        swatch: '#D12B2B',
      },
      {
        name: { es: 'Silicona azul con color', en: 'Tinted Blue Silicone' },
        detail: {
          es: 'Aplicaciones y filamentos en silicona con color azul que aportan movimiento y contraste.',
          en: 'Tinted blue silicone strands and tips adding lightness, movement, and tactile detail.',
        },
        swatch: '#2656B8',
      },
    ],
    image: '/assets/aistudio/espada_obj_06.png',
    originalImage: '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_5_dfed966c.png',
    accent: '#2656B8',
    x: 62,
    y: 51,
    tiltDeg: -3,
    widthPx: 145,
    floatDelaySec: 1.7,
    floatDurationSec: 5.6,
  },
  {
    id: 'esp-07-cresta',
    code: 'ESP·07',
    title: { es: 'Ensamble alado', en: 'Winged Crest Assembly' },
    role: { es: 'Máscara / Tótem modular', en: 'Modular Totem Mask' },
    subtitle: {
      es: 'Acoplamiento frontal de hoja de palmera, alas y puntera metálica',
      en: 'Frontal modular lock of palm leaf shield, bow wings & metal tip',
    },
    constructionNote: {
      es: 'Configuración en cruz que acopla el escudo acanalado de hoja de palmera con las alas del arco mediante sujeciones de globo de látex rojo sin inflar y una cresta metálica superior, permitiendo sostenerlo frente al rostro como máscara tótem.',
      en: 'Cruciform assembly locking the ribbed palm leaf shield to the bow wings via uninflated red latex balloon ties and a metal crown, held directly before the face as a ceremonial totem mask.',
    },
    materials: [
      {
        name: { es: 'Placa frontal y alas de hoja de palmera', en: 'Palm Leaf Shield & Wings' },
        detail: {
          es: 'Encuentro perpendicular de tres piezas de hoja de palmera encastradas sin pegamentos visibles.',
          en: 'Perpendicular interlock of three dried palm leaf components without visible glue.',
        },
        swatch: '#B99A73',
      },
      {
        name: { es: 'Globo de látex rojo sin inflar', en: 'Uninflated Red Latex Balloon' },
        detail: {
          es: 'Puntos de fijación laterales y enganche central en globo de látex sin inflar que bloquean el ensamble.',
          en: 'Lateral ties and a central red uninflated latex balloon locking the modular joint.',
        },
        swatch: '#D12B2B',
      },
      {
        name: { es: 'Puntera metálica superior', en: 'Upper Metal Crown' },
        detail: {
          es: 'Herraje metálico moldeado que corona el eje vertical de la máscara.',
          en: 'Hand-shaped metal finial crowning the vertical axis of the totem.',
        },
        swatch: '#8B9097',
      },
    ],
    image: '/assets/aistudio/espada_obj_07.png',
    originalImage: '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_9_b6e46982.png',
    accent: '#D12B2B',
    x: 84,
    y: 54,
    tiltDeg: 5,
    widthPx: 225,
    floatDelaySec: 0.9,
    floatDurationSec: 5.9,
  },
  {
    id: 'esp-08-perfil',
    code: 'ESP·08',
    title: { es: 'Armadura en capas', en: 'Layered Profile Armor' },
    role: { es: 'Coraza articulada', en: 'Articulated Shoulder Shell' },
    subtitle: {
      es: 'Hojas de palmera superpuestas con lanza diagonal y puño metálico',
      en: 'Overlapping palm leaves with diagonal lance & silver cuff',
    },
    constructionNote: {
      es: 'Caparazón de hombro y espalda formado por hojas de palmera superpuestas de gran curvatura que envuelven el perfil del cuerpo y alojan el acople de la lanza y el puño metálico.',
      en: 'Shoulder and back carapace composed of deeply curved overlapping palm leaves hugging the body profile and docking the diagonal lance and silver cuff.',
    },
    materials: [
      {
        name: { es: 'Caparazón de hoja de palmera curva', en: 'Curved Palm Leaf Carapace' },
        detail: {
          es: 'Piezas anchas de hoja de palmera moldeadas en capas superpuestas tipo coraza.',
          en: 'Broad palm leaf pieces layered into an articulated shoulder-and-back shell.',
        },
        swatch: '#A98462',
      },
      {
        name: { es: 'Puño metálico abrazadera', en: 'Silver Metal Cuff' },
        detail: {
          es: 'Herraje metálico ajustado que vincula el asta diagonal con la estructura.',
          en: 'Fitted metal collar uniting the diagonal shaft with the layered shell.',
        },
        swatch: '#8B9097',
      },
      {
        name: { es: 'Globo de látex rojo sin inflar', en: 'Uninflated Red Latex Balloon' },
        detail: {
          es: 'Tensión oculta y ribete elástico hecho con globo de látex sin inflar que articula las capas sobre el hombro.',
          en: 'Hidden elastic tension and edge binding using uninflated red latex balloon to articulate the layers on the body.',
        },
        swatch: '#D12B2B',
      },
    ],
    image: '/assets/aistudio/espada_obj_08.png',
    originalImage: '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_8_5fe763f9.png',
    accent: '#D12B2B',
    x: 30,
    y: 80,
    tiltDeg: -2,
    widthPx: 215,
    floatDelaySec: 1.5,
    floatDurationSec: 5.3,
  },
  {
    id: 'esp-09-greba',
    code: 'ESP·09',
    title: { es: 'Greba gemela', en: 'Twin-Detail Greave' },
    role: { es: 'Protección de pierna', en: 'Shin Guard / Greave' },
    subtitle: {
      es: 'Hoja de palmera curva con doble vaina perforada y silicona azul con color',
      en: 'Curved palm leaf guard with twin perforated sleeves & tinted blue silicone',
    },
    constructionNote: {
      es: 'Espillera de hoja de palmera diseñada para calzar sobre la pantorrilla con doble manguito de chapa perforada, lazos de globo de látex rojo sin inflar y dos terminaciones en silicona azul con color.',
      en: 'Palm leaf shin guard shaped to strap across the calf with twin perforated metal sleeves, uninflated red latex balloon ties, and paired tinted blue silicone accents.',
    },
    materials: [
      {
        name: { es: 'Hoja de palmera curva', en: 'Curved Palm Leaf' },
        detail: {
          es: 'Sección cóncava natural de la hoja de palmera adaptada a la anatomía de la tibia.',
          en: 'Naturally concave palm leaf section matching the curve of the lower leg.',
        },
        swatch: '#B99A73',
      },
      {
        name: { es: 'Doble vaina perforada', en: 'Twin Perforated Sleeves' },
        detail: {
          es: 'Dos abrazaderas metálicas caladas que sujetan las tiras elásticas y la silicona.',
          en: 'Paired perforated sheet-metal brackets anchoring both balloon straps and silicone details.',
        },
        swatch: '#8B9097',
      },
      {
        name: { es: 'Globo de látex sin inflar y silicona azul', en: 'Uninflated Latex Balloon & Tinted Silicone' },
        detail: {
          es: 'Amarre elástico con globo de látex rojo sin inflar rematado con silicona azul con color.',
          en: 'Uninflated red latex balloon lashing finished with vibrant tinted blue silicone.',
        },
        swatch: '#2656B8',
      },
    ],
    image: '/assets/aistudio/espada_obj_09.png',
    originalImage: '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_7_71eb374e.png',
    accent: '#2656B8',
    x: 70,
    y: 79,
    tiltDeg: 4,
    widthPx: 145,
    floatDelaySec: 0.2,
    floatDurationSec: 5.7,
  },
];

export const ESPADA_SYSTEM_NOTES: EspadaSystemNote[] = [
  {
    code: 'M·01',
    label: { es: 'Hoja de palmera', en: 'Palm Leaf' },
    detail: {
      es: 'Estructura rígida y curva natural recolectada, cortada y ahusada a mano',
      en: 'Naturally curved rigid palm leaf harvested, cut & tapered by hand',
    },
    swatch: '#B99A73',
  },
  {
    code: 'M·02',
    label: { es: 'Globo de látex sin inflar', en: 'Uninflated Latex Balloon' },
    detail: {
      es: 'Usado sin inflar como línea de tensión elástica, anclaje modular y acento rojo entre las piezas',
      en: 'Used uninflated as an elastic tension line, modular anchor & red accent linking every piece',
    },
    swatch: '#D12B2B',
  },
  {
    code: 'M·03',
    label: { es: 'Chapa perforada', en: 'Perforated Sheet Metal' },
    detail: {
      es: 'Manguitos, guardas y abrazaderas metálicas moldeadas al cuerpo',
      en: 'Sleeves, guards & metal clasps shaped directly to the body',
    },
    swatch: '#8B9097',
  },
  {
    code: 'M·04',
    label: { es: 'Silicona con color', en: 'Tinted Silicone' },
    detail: {
      es: 'Aplicaciones y terminaciones en silicona azul con color que cierran el sistema',
      en: 'Tinted blue silicone applications & details crowning the complete system',
    },
    swatch: '#2656B8',
  },
];

export interface EspadaBodyPhoto {
  id: string;
  index: string;
  src: string;
  alt: { es: string; en: string };
  title: { es: string; en: string };
  caption: { es: string; en: string };
  orientation: 'landscape' | 'portrait';
  imgClass?: string;
}

export const ESPADA_BODY_PHOTOS: EspadaBodyPhoto[] = [
  {
    id: 'espada-body-01-totem',
    index: '01',
    src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_1_web.jpg',
    alt: {
      es: 'Vista frontal contra muro gris sosteniendo el ensamble alado como máscara tótem frente al rostro',
      en: 'Frontal pose against the gray concrete patio wall holding the winged crest assembly across the face as a totem mask',
    },
    title: { es: 'Máscara tótem', en: 'Winged Totem Mask' },
    caption: {
      es: 'El ensamble modular cubre el rostro contra el muro del patio y transforma la figura en personaje de fantasía.',
      en: 'The modular crest covers the face against the concrete patio wall, turning the figure into a self-invented character.',
    },
    orientation: 'landscape',
    imgClass: 'object-cover object-[50%_26%]',
  },
  {
    id: 'espada-body-02-patio',
    index: '02',
    src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_2_0a4d755a.JPG',
    alt: {
      es: 'Toma cenital sobre el pasto soleado del patio con suéter amarillo manteca, escudo de hoja de palmera cubriendo el rostro y greba en la pierna',
      en: 'Overhead photograph lying on sunlit backyard grass in a butter-yellow sweater with palm leaf shield over the face and shin guard',
    },
    title: { es: 'El patio — jugando solo', en: 'The Backyard — Solitary Play' },
    caption: {
      es: 'Tendido sobre el pasto del patio: el juego solitario donde nacen los mundos fantásticos.',
      en: 'Lying across the backyard grass: solitary play where imagined worlds first took shape.',
    },
    orientation: 'landscape',
    imgClass: 'object-cover object-center',
  },
  {
    id: 'espada-body-03-macro-pecho',
    index: '03',
    src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_9_web.jpg',
    alt: {
      es: 'Primer plano de la placa acanalada de hoja de palmera con doble globo de látex rojo sin inflar sobre tejido acanalado amarillo y pasto',
      en: 'Close-up of the ribbed palm leaf plate with twin uninflated red latex balloons resting over butter-yellow ribbed knit and grass',
    },
    title: { es: 'Materia sobre el cuerpo', en: 'Matter on the Body' },
    caption: {
      es: 'Hoja de palmera, punto amarillo y globos de látex rojos sin inflar en contacto directo.',
      en: 'Palm leaf, butter-yellow knit and uninflated red latex balloons in direct contact.',
    },
    orientation: 'portrait',
    imgClass: 'object-cover object-[42%_28%] scale-[1.14]',
  },
  {
    id: 'espada-body-04-escudo',
    index: '04',
    src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_3_52ff65e2.JPG',
    alt: {
      es: 'Retrato contra pared de cemento del patio ocultando el rostro detrás del escudo acanalado de hoja de palmera con globos de látex rojos sin inflar y silicona azul con color',
      en: 'Portrait against the weathered patio wall hiding the face behind the ribbed palm leaf shield with uninflated red latex balloons and tinted blue silicone',
    },
    title: { es: 'Vergüenza y refugio', en: 'Shyness & Shelter' },
    caption: {
      es: 'Ocultarse detrás de la hoja de palmera: lo que antes era timidez se vuelve defensa propia.',
      en: 'Hiding behind the palm leaf plate: what once was shyness becomes a self-made shield.',
    },
    orientation: 'landscape',
    imgClass: 'object-cover object-[50%_38%]',
  },
  {
    id: 'espada-body-05-espada',
    index: '05',
    src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_5_dcdc28a4.JPG',
    alt: {
      es: 'Perfil contra pared de cemento vistiendo yelmo plegado, coraza de hombro de hoja de palmera y empuñando la espada de hoja de palmera con guarda metálica',
      en: 'Profile against concrete wall wearing the folded helm, palm leaf shoulder carapace and holding the carved palm leaf sword with metal guard',
    },
    title: { es: 'Siempre quise una espada', en: 'I Always Wanted a Sword' },
    caption: {
      es: 'Yelmo plegado, coraza de hoja de palmera y espada tallada: el deseo infantil materializado en adultez.',
      en: 'Folded helm, palm leaf carapace and carved sword: a childhood wish built in adulthood.',
    },
    orientation: 'landscape',
    imgClass: 'object-cover object-[50%_36%]',
  },
  {
    id: 'espada-body-06-arco',
    index: '06',
    src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_7_06e3f6a9.JPG',
    alt: {
      es: 'Postura de perfil tensando el arco alado de hoja de palmera con globo de látex rojo sin inflar y flecha con silicona azul con color frente al muro del patio',
      en: 'Action profile drawing the winged palm leaf bow with an uninflated red latex balloon and tinted blue silicone arrow against the weathered patio wall',
    },
    title: { es: 'Arsenal en tensión', en: 'Arsenal Under Tension' },
    caption: {
      es: 'El arco alado en tensión plena contra el muro del patio: fantasía y oficio en una misma silueta.',
      en: 'The winged bow at full draw against the backyard wall: fantasy and craft in one silhouette.',
    },
    orientation: 'landscape',
    imgClass: 'object-cover object-[50%_36%]',
  },
  {
    id: 'espada-body-07-empuñadura',
    index: '07',
    src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_8_web.jpg',
    alt: {
      es: 'Detalle cercano de la mano con manga amarilla empuñando la flecha con silicona azul con color detrás del borde del escudo de hoja de palmera',
      en: 'Intimate macro of hand in yellow ribbed sleeve gripping the tinted blue silicone arrow behind the ribbed palm leaf shield edge',
    },
    title: { es: 'Empuñadura y detalle', en: 'Grip & Detail' },
    caption: {
      es: 'El gesto íntimo de sostener el arma propia: silicona azul con color, hoja de palmera acanalada y suéter amarillo.',
      en: 'The intimate gesture of holding one’s own weapon: tinted blue silicone, ribbed palm leaf and yellow knit.',
    },
    orientation: 'landscape',
    imgClass: 'object-cover object-center',
  },
];

export type EspadaEvolutionPhase = 0 | 1 | 2 | 3;

export interface EspadaEvolutionChapter {
  phase: EspadaEvolutionPhase;
  code: string;
  label: { es: string; en: string };
}

export const ESPADA_EVOLUTION_CHAPTERS: EspadaEvolutionChapter[] = [
  {
    phase: 0,
    code: '01',
    label: { es: 'Infancia en el patio', en: 'Childhood Backyard' },
  },
  {
    phase: 1,
    code: '02',
    label: { es: 'Materia y juego', en: 'Matter & Play' },
  },
  {
    phase: 2,
    code: '03',
    label: { es: 'Sistema modular', en: 'Modular System' },
  },
  {
    phase: 3,
    code: '04',
    label: { es: 'Arsenal en adultez', en: 'Adult Arsenal' },
  },
];

export interface EspadaEvolutionState {
  progress: number;
  phase: EspadaEvolutionPhase;
  /** Childlike crayon playground motifs (strongest at top, dissolve on scroll) */
  childhoodOpacity: number;
  /** Botanical palm veins & workshop calibration lines (peaks across middle sections) */
  craftOpacity: number;
  /** Weathered patio concrete tone & sunlit grass edge (emerges toward on-body section) */
  patioWallOpacity: number;
  /** Architectural blueprint silhouettes of the adult self-built arsenal */
  arsenalOpacity: number;
}

function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function smoothRange(value: number, start: number, end: number): number {
  if (end <= start) return value >= end ? 1 : 0;
  const t = clampUnit((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

/**
 * Pure scroll-evolution curve mapping page scroll progress [0..1]
 * from childhood backyard crayon play -> botanical craft -> adult patio & arsenal.
 */
export function computeEspadaEvolutionState(rawProgress: number): EspadaEvolutionState {
  const progress = clampUnit(rawProgress);

  const phase: EspadaEvolutionPhase =
    progress < 0.27 ? 0 : progress < 0.54 ? 1 : progress < 0.77 ? 2 : 3;

  // Childhood crayon doodles: full presence at opening, softly fading out through Objects
  const childhoodOpacity = Number((1 - smoothRange(progress, 0.16, 0.48)).toFixed(3));

  // Botanical / workshop transition layer: rises from 0.14 -> 0.36, eases out softly after 0.78
  const craftIn = smoothRange(progress, 0.14, 0.36);
  const craftOut = 1 - smoothRange(progress, 0.78, 0.98) * 0.45;
  const craftOpacity = Number((craftIn * craftOut).toFixed(3));

  // Weathered concrete patio atmosphere + grass glow: enters through System and grounds On-Body
  const patioWallOpacity = Number(smoothRange(progress, 0.46, 0.84).toFixed(3));

  // Adult arsenal blueprint outlines (sword, bow, helm, shield): emerges into full clarity for System & On-Body
  const arsenalOpacity = Number(smoothRange(progress, 0.56, 0.88).toFixed(3));

  return {
    progress,
    phase,
    childhoodOpacity,
    craftOpacity,
    patioWallOpacity,
    arsenalOpacity,
  };
}

export function clampEspadaPosition(x: number, y: number): { x: number; y: number } {
  return {
    x: Math.max(8, Math.min(92, Number.isFinite(x) ? x : 50)),
    y: Math.max(12, Math.min(88, Number.isFinite(y) ? y : 50)),
  };
}

export function getInitialEspadaPositions(): Record<string, EspadaObjectPosition> {
  const map: Record<string, EspadaObjectPosition> = {};
  ESPADA_OBJECTS.forEach((item, index) => {
    map[item.id] = { x: item.x, y: item.y, z: index + 1 };
  });
  return map;
}

export function bringEspadaObjectToFront(
  positions: Record<string, EspadaObjectPosition>,
  id: string,
): Record<string, EspadaObjectPosition> {
  const target = positions[id];
  if (!target) return positions;
  let maxZ = 0;
  for (const pos of Object.values(positions)) {
    if (pos.z > maxZ) maxZ = pos.z;
  }
  if (target.z === maxZ && maxZ > 0) return positions;
  return {
    ...positions,
    [id]: { ...target, z: maxZ + 1 },
  };
}

export function hasEspadaObjectsMoved(
  positions: Record<string, EspadaObjectPosition>,
): boolean {
  return ESPADA_OBJECTS.some((item) => {
    const pos = positions[item.id];
    if (!pos) return false;
    return Math.abs(pos.x - item.x) > 0.5 || Math.abs(pos.y - item.y) > 0.5;
  });
}

export interface EspadaBookPage {
  pageNumber: number;
  src: string;
}

export interface EspadaBookSpread {
  index: number;
  left: EspadaBookPage | null;
  right: EspadaBookPage | null;
  title: { es: string; en: string };
}

export function getEspadaBookPageSrc(pageNumber: number): string {
  const clamped = Math.max(1, Math.min(ESPADA_BOOK_PAGE_COUNT, Math.round(pageNumber)));
  return `/assets/aistudio/espada_book/p${String(clamped).padStart(2, '0')}.jpg`;
}

function makeBookPage(pageNumber: number): EspadaBookPage {
  return {
    pageNumber,
    src: getEspadaBookPageSrc(pageNumber),
  };
}

const ESPADA_SPREAD_TITLES: Array<{ es: string; en: string }> = [
  { es: 'Portada', en: 'Front Cover' },
  { es: 'Guardas', en: 'Crimson Endpapers' },
  { es: 'Colofón y portadilla', en: 'Colophon & Title Page' },
  { es: 'Siempre me dio vergüenza mi patio', en: 'I Was Always Shy About My Backyard' },
  { es: 'El patio', en: 'The Backyard' },
  { es: 'Yelmo y espada', en: 'Helm & Sword' },
  { es: 'Solo tenía un palo', en: 'I Only Had a Stick' },
  { es: 'Una capa para cuando sea grande', en: 'A Cape for When I Grow Up' },
  { es: 'Preguntas en forma de espada', en: 'Questions Shaped Like a Sword' },
  { es: 'Simulaciones de papel y lápiz', en: 'Paper & Pencil Adventures' },
  { es: 'El yelmo y el castillo', en: 'The Helm & the Castle' },
  { es: 'El arsenal sobre el patio', en: 'The Arsenal on the Patio' },
  { es: 'El arco alado', en: 'The Winged Bow' },
  { es: 'Guarda metálica y tensión', en: 'Cast Guard & Tension' },
  { es: 'Despiece modular', en: 'Modular Breakdown' },
  { es: 'Herramientas y armas', en: 'Tools & Weapons' },
  { es: 'Máscara tótem', en: 'Winged Totem Mask' },
  { es: 'Cartas mágicas', en: 'Heroic Deck' },
  { es: 'Sobre mesas de fantasía', en: 'On Fantasy Tables' },
  { es: 'Arco en tensión', en: 'Bow at Full Draw' },
  { es: 'Sobre el pasto', en: 'Across the Grass' },
  { es: 'Epílogo y agradecimientos', en: 'Epilogue & Acknowledgments' },
  { es: 'Fibra y tensión', en: 'Fiber & Tension' },
  { es: 'Contraportada', en: 'Back Cover' },
];

/**
 * 24-spread structure for the 46-page square artist book:
 * Spread 0 = Front cover [null, p01]
 * Spreads 1..22 = Paired inner spreads [p02, p03] .. [p44, p45]
 * Spread 23 = Back cover [p46, null]
 */
export const ESPADA_BOOK_SPREADS: EspadaBookSpread[] = ESPADA_SPREAD_TITLES.map(
  (title, index) => {
    if (index === 0) {
      return { index, left: null, right: makeBookPage(1), title };
    }
    if (index === ESPADA_SPREAD_TITLES.length - 1) {
      return { index, left: makeBookPage(ESPADA_BOOK_PAGE_COUNT), right: null, title };
    }
    const leftNum = index * 2;
    const rightNum = leftNum + 1;
    return {
      index,
      left: makeBookPage(leftNum),
      right: makeBookPage(rightNum),
      title,
    };
  },
);

export function clampEspadaSpreadIndex(index: number): number {
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(ESPADA_BOOK_SPREADS.length - 1, Math.round(index)));
}

export function formatEspadaSpreadLabel(spreadIndex: number, lang: 'es' | 'en'): string {
  const safeIdx = clampEspadaSpreadIndex(spreadIndex);
  const spread = ESPADA_BOOK_SPREADS[safeIdx];
  if (!spread.left && spread.right) {
    return lang === 'es' ? 'PORTADA · 01 / 46' : 'COVER · 01 / 46';
  }
  if (spread.left && !spread.right) {
    return lang === 'es' ? 'CONTRAPORTADA · 46 / 46' : 'BACK COVER · 46 / 46';
  }
  const l = String(spread.left?.pageNumber ?? 0).padStart(2, '0');
  const r = String(spread.right?.pageNumber ?? 0).padStart(2, '0');
  return `${l}–${r} / ${ESPADA_BOOK_PAGE_COUNT}`;
}
