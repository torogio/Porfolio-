export type ProjectCategory =
  | 'Indumentaria'
  | 'Experimentación'
  | 'Objetos';

export type TechnicalSketchVariant =
  | 'umbral'
  | 'tension'
  | 'cuerpo'
  | 'membrana'
  | 'pliegue';

export interface ProjectGalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  orientation: 'portrait' | 'landscape';
  objectClass?: string;
}

export interface ProjectGeometralItem {
  id: string;
  src: string;
  alt: string;
  label: {
    es: string;
    en: string;
  };
}

export interface ProjectCollectionLayer {
  id: string;
  label: {
    es: string;
    en: string;
  };
  frontSrc: string;
  frontAlt: string;
  threeQuarterSrc?: string;
  threeQuarterAlt?: string;
  backSrc: string;
  backAlt: string;
}

export interface ProjectIllustratedCollection {
  id: string;
  index: string;
  title: {
    es: string;
    en: string;
  };
  subtitle: {
    es: string;
    en: string;
  };
  /** Subtle atmospheric tint differentiating each collection via soft difuminado */
  tintBg: string;
  accentColor: string;
  /** Number of looks illustrated per layer plate (defaults to 8) */
  lookCount?: number;
  /** When true, renders a single clean "COLECCIÓN" header without layer skin titles */
  minimalHeader?: boolean;
  /** Optional override for the section index label (e.g. "05") */
  sectionNumber?: string;
  layers: ProjectCollectionLayer[];
}

export interface ProjectVideoItem {
  id: string;
  provider: 'vimeo';
  vimeoId: string;
  vimeoHash?: string;
  shareUrl: string;
  posterImage?: string;
  aspectRatio: '16/9' | '9/16' | '4/3';
  durationLabel: string;
  eyebrow: {
    es: string;
    en: string;
  };
  title: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
}

export interface ProjectSwatch {
  code: string;
  name: string;
  composition: string;
  hex: string;
}

export interface ProjectMeasurement {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  slug: string;
  title: string;
  /** Optional transparent PNG wordmark/logo rendered in the project hero instead of plain text */
  logoImage?: string;
  subtitle: string;
  year: string;
  season: string;
  category: ProjectCategory;
  coverImage: string;
  coverAlt: string;
  coverAspect: 'portrait' | 'landscape';
  /** When true, coverImage is a transparent contour cutout rendered without a rectangular frame */
  coverCutout?: boolean;
  /** Fine-tuned focal framing for editorial studio photography */
  coverObjectClass: string;
  /** Cropped detail framing for textile macro study */
  macroObjectClass: string;
  macroCaption: string;
  macroNote: string;
  /** Optional curated final production photo series rendered as a unified editorial sequence */
  productionGallery?: ProjectGalleryImage[];
  /** Optional layout variant for curated production photo sequences */
  productionLayout?:
    | 'umbral'
    | 'movimiento'
    | 'kimono'
    | 'poetica'
    | 'descanso'
    | 'dinamica'
    | 'espada';
  /** Skip synthetic SVG technical plates when a project focuses purely on real photography & video */
  hideSyntheticPlates?: boolean;
  /** Optional real drawn geometral flats replacing synthetic SVG plates */
  geometralesGallery?: ProjectGeometralItem[];
  /** Optional separate illustrated collections emerging from the project process */
  illustratedCollections?: ProjectIllustratedCollection[];
  /** Optional embedded editorial video (e.g. Vimeo process / concept film) */
  editorialVideo?: ProjectVideoItem;
  location: string;
  manifesto: string;
  processNote: string;
  materials: string[];
  techniques: string[];
  sketchVariant: TechnicalSketchVariant;
  sketchTitle: string;
  sketchScale: string;
  figurinTitle: string;
  figurinNote: string;
  measurements: ProjectMeasurement[];
  swatches: ProjectSwatch[];
  credits: string;
  featuredOrder: number;
  accentColor: string;
  accentInk: string;
}

export const DESIGNER_PROFILE = {
  name: 'Tobías Ambrogio',
  age: 25,
  role: 'Diseñador · Indumentaria, Fotografía, Gráfica & Objetos',
  degreeStatus: 'Diseñador de Indumentaria — FADU (UBA)',
  location: 'Buenos Aires, Argentina',
  locationShort: 'BUENOS AIRES',
  phone: '+54 9 11 2742-2259',
  tagline: 'BUENOS AIRES, AR / INDUMENTARIA, FOTOGRAFÍA, GRÁFICA & OBJETOS',
  email: 'tobiasambrogio70@gmail.com',
  cvPath: '/assets/cv/CV_Tobias_Ambrogio.pdf',
  cvFileName: 'CV_Tobias_Ambrogio.pdf',
  portraitImage: '/src/assets/images/tobias_portrait_clean_1796948911841.jpg',
  portraitAlt: 'Retrato editorial a color de Tobías Ambrogio en estudio de Buenos Aires',
  disciplines: [
    'Indumentaria',
    'Fotografía',
    'Diseño Gráfico & Editorial',
    'Realización de Objetos',
  ],
  bioParagraphs: [
    'Soy diseñador de 25 años radicado en Buenos Aires, recibido en Diseño de Indumentaria en la Facultad de Arquitectura, Diseño y Urbanismo (FADU — UBA). Si bien mi especialización es la indumentaria, trabajo desde una visión integral que comprende fotografía, diseño gráfico y editorial, y realización de objetos y accesorios.',
    'Me apasionan la narrativa visual, la materialidad y el oficio constructivo detrás de cada proyecto. Disfruto especialmente resolver problemas buscando soluciones creativas: encuentro en cada desafío una instancia divertida para experimentar y pensar distinto. Busco potenciar la identidad de marcas y equipos creativos conectando prenda, objeto e imagen.',
  ],
  experience: [
    {
      period: '1 AÑO',
      title: 'Docente — Introducción al Proyecto (IP)',
      studio: 'Cátedra Saltzman — FADU (UBA)',
      highlights: [
        'Acompañamiento proyectual y seguimiento de procesos creativos en la materia Introducción al Proyecto (IP).',
        'Orientación en metodología de diseño, desarrollo conceptual y materialización de propuestas.',
      ],
    },
  ],
  education: [
    {
      period: '2019 — 2026',
      title: 'Diseño de Indumentaria (Graduado)',
      institution: 'Universidad de Buenos Aires (FADU — UBA)',
      detail:
        'Carrera completa — Formación orientada a indumentaria, diseño textil, dirección de arte, gestión de colecciones conceptuales y realización de objetos.',
    },
    {
      period: 'ENE — MAR 2021',
      title: 'Curso Adobe Photoshop Avanzado',
      institution: 'Domestika',
      detail:
        'Postproducción fotográfica, retoque editorial, fotomontaje y tratamiento avanzado del color.',
    },
    {
      period: '2012 — 2018',
      title: 'Educación Secundaria',
      institution: 'Escuela de Educación Secundaria Nº 12',
      detail: 'Bachillerato en Economía y Administración.',
    },
  ],
  skills: [
    {
      category: 'Indumentaria & Textil',
      items: [
        'Diseño de indumentaria',
        'Diseño de vestuario',
        'Diseño textil',
        'Moldería y geometrales',
        'Fichas técnicas',
        'Desarrollo de colecciones',
      ],
    },
    {
      category: 'Fotografía & Gráfica',
      items: [
        'Fotografía',
        'Dirección de arte',
        'Estilismo',
        'Diseño gráfico y editorial',
        'Teoría del color',
        'Adobe Photoshop',
        'Adobe Illustrator',
      ],
    },
    {
      category: 'Realización de Objetos',
      items: [
        'Joyería contemporánea',
        'Accesorios funcionales',
        'Objetos escultóricos y prototipado',
        'Materialización de piezas',
      ],
    },
    {
      category: 'Habilidades Sociales',
      items: [
        'Trabajo en equipo',
        'Resolución de problemas',
        'Gestión de tiempo',
        'Adaptabilidad',
        'Organizado',
        'Detallista',
      ],
    },
  ],
  languages: [
    { name: 'Español', level: 'Lengua materna' },
    { name: 'Inglés', level: 'Avanzado' },
    { name: 'Francés', level: 'Básico' },
  ],
  socials: [
    {
      label: 'Instagram',
      handle: '@torogiio',
      href: 'https://instagram.com/torogiio',
    },
    {
      label: 'Behance',
      handle: 'behance.net/tobiasambrogio',
      href: 'https://www.behance.net/tobiasambrogio',
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/tobiasambrogio',
      href: 'https://www.linkedin.com/',
    },
  ],
} as const;

const RAW_PROJECTS: Project[] = [
  {
    id: 'umbral',
    index: '00-1',
    slug: 'umbral',
    title: 'UMBRAL',
    logoImage: '/assets/aistudio/umbral_logo_transparent.png',
    subtitle: 'El instante exacto en que la realidad se desplaza a la fantasía.',
    year: '2026',
    season: 'PRODUCCIÓN FINAL / COLECCIÓN',
    category: 'Indumentaria',
    coverImage: '/assets/aistudio/IMG_3633_3219599a.JPG',
    coverAlt: 'Producción editorial de la colección Umbral: dúo en cancha de pelota paleta con prendas deportivas deconstruidas en rojo, azul cobalto y malla bordada',
    coverAspect: 'portrait',
    coverObjectClass: 'object-cover object-[50%_46%]',
    macroObjectClass: 'object-cover object-center',
    macroCaption: 'DETALLE 01 — CASCO PROTECTOR EN MALLA TÉCNICA Y BORDADO AZUL',
    macroNote: 'Intervención de hilo azul atrapado sobre red técnica blanca y ribeteado en rib marino, generando una trama gráfica continua entre el cuerpo y la arquitectura de la cancha.',
    productionGallery: [
      {
        id: 'umbral-01',
        src: '/assets/aistudio/IMG_3633_3219599a.JPG',
        alt: 'Dúo de la colección Umbral sobre cornisa y piso de cancha de pelota paleta',
        caption: '01 — DÚO EN CANCHA / SILUETAS EN ROJO, AZUL COBALTO Y MALLA BORDADA',
        orientation: 'portrait',
      },
      {
        id: 'umbral-02',
        src: '/assets/aistudio/IMG_3618_8ffd0f29.png',
        alt: 'Escena editorial en el umbral de la cancha con modelo agachada en altura y modelo emergiendo debajo',
        caption: '02 — UMBRAL / TENSIÓN ESPACIAL SOBRE EL ACCESO DE CANCHA',
        orientation: 'landscape',
      },
      {
        id: 'umbral-03',
        src: '/assets/aistudio/IMG_3625_4901b62b.png',
        alt: 'Plano abierto monumental contra pared blanca moteada con modelo sobre cornisa',
        caption: '03 — ESCALA ARQUITECTÓNICA / PARED DE FRONTÓN Y FIGURA',
        orientation: 'portrait',
      },
      {
        id: 'umbral-04',
        src: '/assets/aistudio/IMG_3663_7ba86003.JPG',
        alt: 'Toma cenital de ambos modelos sentados espalda con espalda sobre las líneas negras del piso',
        caption: '04 — GEOMETRÍA EN PLANTA / DÚO ESPALDA CON ESPALDA',
        orientation: 'landscape',
      },
      {
        id: 'umbral-05',
        src: '/assets/aistudio/IMG_3576_ba2a9a35.JPG',
        alt: 'Cuerpo entero de perfil mostrando casco bordado, hombrera de red, falda rayada roja y calza asimétrica',
        caption: '05 — SILUETA COMPLETA / ASIMETRÍA EN ROJO, BLANCO Y MALLA',
        orientation: 'portrait',
      },
      {
        id: 'umbral-06',
        src: '/assets/aistudio/IMG_3575_b9e9239c.JPG',
        alt: 'Vista trasera de pieza escultórica en red blanca con maraña de hilo azul cobalto y ribetes rojos',
        caption: '06 — ESPALDA ESCULTÓRICA / TRAMA DE HILO COBALTO SOBRE RED',
        orientation: 'portrait',
      },
      {
        id: 'umbral-07',
        src: '/assets/aistudio/IMG_3561_fcea0422.JPG',
        alt: 'Retrato frontal con orejeras protectoras acolchadas en red blanca y pechera bordada',
        caption: '07 — RETRATO / PROTECTOR CEFÁLICO Y PECHERA INTERVENIDA',
        orientation: 'landscape',
      },
      {
        id: 'umbral-08',
        src: '/assets/aistudio/IMG_3546_0f256afa.JPG',
        alt: 'Primer plano macro del casco de malla con hilos azules libres frente a línea azul vertical de la cancha',
        caption: '08 — MACRO TEXTIL / COSTURA ABIERTA, RIB MARINO Y LÍNEA DE CANCHA',
        orientation: 'landscape',
      },
      {
        id: 'umbral-09',
        src: '/assets/aistudio/IMG_3539_e108635c.JPG',
        alt: 'Perfil del segundo conjunto con mangas tejidas crudas, rayas durazno y casco azul frente a línea vertical',
        caption: '09 — CONJUNTO II / PERFIL SOBRE EJE VERTICAL AZUL',
        orientation: 'landscape',
      },
      {
        id: 'umbral-10',
        src: '/assets/aistudio/IMG_3551_fe88a45e.JPG',
        alt: 'Espalda abierta con pieza acolchada a rayas durazno y tipografía invertida sobre mangas de punto',
        caption: '10 — CONJUNTO II / ESPALDA ABIERTA Y HOMBROS RAYADOS',
        orientation: 'landscape',
      },
      {
        id: 'umbral-11',
        src: '/assets/aistudio/IMG_3498_34e50435.JPG',
        alt: 'Detalle arquitectónico silencioso de la pared moteada con línea azul número 5 y baldosa verdosa',
        caption: '11 — LÍNEA 5 / ATMÓSFERA DE CANCHA Y SILENCIO MATERIAL',
        orientation: 'portrait',
      },
    ],
    geometralesGallery: [
      {
        id: 'umbral-geom-1',
        src: '/assets/aistudio/umbral_geom_01_primera_piel.jpg',
        alt: 'Geometrales primera piel: musculosa rayada naranja y top romboidal rojo frente y espalda',
        label: {
          es: 'PRIMERA PIEL',
          en: 'FIRST SKIN',
        },
      },
      {
        id: 'umbral-geom-2',
        src: '/assets/aistudio/umbral_geom_02_segunda_piel.jpg',
        alt: 'Geometrales segunda piel: buzo asimétrico azul marino a rayas y prenda corta amarilla y salmón',
        label: {
          es: 'SEGUNDA PIEL',
          en: 'SECOND SKIN',
        },
      },
      {
        id: 'umbral-geom-3',
        src: '/assets/aistudio/umbral_geom_03_tercera_chaleco.jpg',
        alt: 'Geometrales tercera piel: chaleco protector rayado con cierre azul y hombreras bicolores frente y espalda',
        label: {
          es: 'TERCERA PIEL · CHALECO',
          en: 'THIRD SKIN · VEST',
        },
      },
      {
        id: 'umbral-geom-4',
        src: '/assets/aistudio/umbral_geom_04_tercera_campera.jpg',
        alt: 'Geometrales tercera piel: campera corta roja y naranja con mangas voluminosas y paneles colgantes',
        label: {
          es: 'TERCERA PIEL · CAMPERA',
          en: 'THIRD SKIN · JACKET',
        },
      },
    ],
    illustratedCollections: [
      {
        id: 'linea-fantasia',
        index: '01',
        title: {
          es: 'LÍNEA FANTASÍA',
          en: 'FANTASÍA LINE',
        },
        subtitle: {
          es: 'Primera colección derivada del proceso · 8 conjuntos en primera y segunda piel',
          en: 'First collection emerging from the process · 8 ensembles in first and second skin',
        },
        tintBg: '#F2F7FA',
        accentColor: '#1E88C7',
        layers: [
          {
            id: 'fantasia-primera-piel',
            label: {
              es: 'PRIMERA PIEL',
              en: 'FIRST SKIN',
            },
            frontSrc: '/assets/aistudio/umbral_fantasia_01_primera_frente.jpg',
            frontAlt: 'Línea Fantasía — Primera piel frente (8 figurines ilustrados)',
            backSrc: '/assets/aistudio/umbral_fantasia_02_primera_espalda.jpg',
            backAlt: 'Línea Fantasía — Primera piel espalda (8 figurines ilustrados)',
          },
          {
            id: 'fantasia-segunda-piel',
            label: {
              es: 'SEGUNDA PIEL',
              en: 'SECOND SKIN',
            },
            frontSrc: '/assets/aistudio/umbral_fantasia_03_segunda_frente.jpg',
            frontAlt: 'Línea Fantasía — Segunda piel frente (8 figurines ilustrados)',
            backSrc: '/assets/aistudio/umbral_fantasia_04_segunda_espalda.jpg',
            backAlt: 'Línea Fantasía — Segunda piel espalda (8 figurines ilustrados)',
          },
        ],
      },
      {
        id: 'linea-zaguan',
        index: '02',
        title: {
          es: 'LÍNEA ZAGUÁN',
          en: 'ZAGUÁN LINE',
        },
        subtitle: {
          es: 'Segunda colección derivada del proceso · 8 conjuntos en primera y segunda piel',
          en: 'Second collection emerging from the process · 8 ensembles in first and second skin',
        },
        tintBg: '#FAF3F6',
        accentColor: '#C9386B',
        layers: [
          {
            id: 'zaguan-primera-piel',
            label: {
              es: 'PRIMERA PIEL',
              en: 'FIRST SKIN',
            },
            frontSrc: '/assets/aistudio/umbral_zaguan_01_primera_frente.jpg',
            frontAlt: 'Línea Zaguán — Primera piel frente (8 figurines ilustrados)',
            backSrc: '/assets/aistudio/umbral_zaguan_02_primera_espalda.jpg',
            backAlt: 'Línea Zaguán — Primera piel espalda (8 figurines ilustrados)',
          },
          {
            id: 'zaguan-segunda-piel',
            label: {
              es: 'SEGUNDA PIEL',
              en: 'SECOND SKIN',
            },
            frontSrc: '/assets/aistudio/umbral_zaguan_03_segunda_frente.jpg',
            frontAlt: 'Línea Zaguán — Segunda piel frente (8 figurines ilustrados)',
            backSrc: '/assets/aistudio/umbral_zaguan_04_segunda_espalda.jpg',
            backAlt: 'Línea Zaguán — Segunda piel espalda (8 figurines ilustrados)',
          },
        ],
      },
    ],
    editorialVideo: {
      id: 'umbral-mapa-relaciones',
      provider: 'vimeo',
      vimeoId: '1254434103',
      vimeoHash: '95d15dd669',
      shareUrl: 'https://vimeo.com/share/740b7218-381c-476f-8eeb-dcebf0062807',
      posterImage: '/assets/aistudio/umbral_video_poster.jpg',
      aspectRatio: '16/9',
      durationLabel: '01:33',
      eyebrow: {
        es: '05 · VIDEO — MAPA DE RELACIONES',
        en: '05 · FILM — RELATIONSHIP MAP',
      },
      title: {
        es: 'Mapa de relaciones',
        en: 'Relationship Map',
      },
      description: {
        es: 'Pieza audiovisual que conecta el universo de referencias, el sistema constructivo y las dos líneas surgidas del proceso Umbral.',
        en: 'Audiovisual piece connecting the visual reference universe, garment construction, and the two lines born from Umbral.',
      },
    },
    location: 'Buenos Aires, AR',
    manifesto:
      'La frontera invisible que se cruza en el juego, cuando lo ordinario cobra una épica medieval y cualquier elemento a mano se vuelve resguardo. En este proyecto ese punto de pasaje habita en la propia prenda: un límite activo entre vestir y desvestir, entre la protección íntima del cuerpo y su despliegue en el espacio.',
    processNote:
      'Cada volumen nace de deconstruir protecciones atléticas —cascos, orejeras, pecheras y medias rayadas— para reorganizarlas en asimetrías abiertas. A partir de allí, la construcción explora la tensión matérica entre las tiras tejidas, su deconstrucción y la camiseta de fútbol, combinando la estructura fibrosa y desarmada del tejido con la ligereza gráfica y el imaginario deportivo de la prenda.',
    materials: [
      'Bondeados comunes y de doble frontura',
      'Camisetas de fútbol',
      'Tiras tejidas',
      'Hilo plástico',
    ],
    techniques: [
      'Estampa por termofusión',
      'Deconstrucción de tiras tejidas',
      'Deconstrucción de indumentaria deportiva',
      'Volúmenes acolchados y protectores',
    ],
    sketchVariant: 'umbral',
    sketchTitle: 'GEOMETRAL TÉCNICO — CONJUNTO UMBRAL 01 (FRENTE / ESPALDA)',
    sketchScale: 'ESCALA 1:10 / TALLE ÚNICO MODULAR',
    figurinTitle: 'FIGURÍN DE SILUETA — PROPORCIÓN 9 CABEZAS Y EJE DE CARGA',
    figurinNote: 'Estudio de volúmenes protectores en cabeza y hombros articulados con falda asimétrica y pierna contrastada.',
    measurements: [
      { label: 'LARGO CONJUNTO', value: '104 CM' },
      { label: 'ANCHO HOMBRERA', value: '54 CM' },
      { label: 'CASCO MODULAR', value: '28 CM' },
      { label: 'CAÍDA ASIMÉTRICA', value: '36 CM' },
    ],
    swatches: [
      { code: 'TX-01A', name: 'Malla & Hilo Cobalto', composition: 'Red Técnica + Bordado Libre', hex: '#1F4BD8' },
      { code: 'TX-01B', name: 'Jersey Carmín', composition: 'Poliéster & Algodón Recuperado', hex: '#D62828' },
      { code: 'TX-01C', name: 'Punto Crudo & Durazno', composition: 'Tejido de Punto + Rayado', hex: '#F2C19E' },
    ],
    credits: 'Diseño, confección y dirección de arte: Tobías Ambrogio / Producción final Umbral — Buenos Aires 2026',
    featuredOrder: 1,
    accentColor: '#1F4BD8',
    accentInk: '#FFFFFF',
  },
  {
    id: 'movimiento',
    index: '00-4',
    slug: 'movimiento',
    title: 'MOVIMIENTO',
    subtitle: 'Exploración del movimiento a través de un objeto textil.',
    year: '2024',
    season: 'EXPERIMENTACIÓN MORFOLÓGICA',
    category: 'Experimentación',
    coverImage: '/assets/aistudio/IMG_7953_03298612.JPG',
    coverAlt: 'Escultura textil articulada del proyecto Movimiento en tonos verde esmeralda, malla lima con discos orgánicos, rayas azul marino y escamas amarillas frente a muro de hormigón',
    coverAspect: 'landscape',
    coverObjectClass: 'object-cover object-[58%_54%]',
    macroObjectClass: 'object-cover object-[50%_62%] scale-[1.8]',
    macroCaption: 'DETALLE 02 — MALLA LIMA CON DISCOS Y ARISTAS EN ACORDEÓN',
    macroNote: 'Combinación de aros rígidos embutidos, mallas traslúcidas intervenidas con discos verdes y cobalto, varillas amarillas en tensión y escamas semicirculares móviles.',
    productionLayout: 'movimiento',
    hideSyntheticPlates: true,
    productionGallery: [
      {
        id: 'movimiento-01',
        src: '/assets/aistudio/IMG_7944_79f0d49a.JPG',
        alt: 'Estado inicial replegado de Movimiento: cápsula textil verde, lima y azul rayado junto a columna cilíndrica amarilla y muro de hormigón',
        caption: '01 — REPLIEGUE / ESTADO INICIAL Y TENSIÓN CONTENIDA',
        orientation: 'landscape',
      },
      {
        id: 'movimiento-02',
        src: '/assets/aistudio/IMG_7933_dcf200a4.JPG',
        alt: 'Vista frontal compacta mostrando abanicos azul marino a rayas, filamentos amarillos y aros verdes',
        caption: '02 — NÚCLEO / PLIEGUES RADIALES Y FILAMENTOS EN TENSIÓN',
        orientation: 'portrait',
      },
      {
        id: 'movimiento-03',
        src: '/assets/aistudio/IMG_7953_03298612.JPG',
        alt: 'Despliegue horizontal revelando panel de malla verde lima con discos azules y verdes y cascada de escamas amarillas',
        caption: '03 — EXPANSIÓN / APERTURA DE MALLA LIMA Y ESCAMAS AMARILLAS',
        orientation: 'landscape',
      },
      {
        id: 'movimiento-04',
        src: '/assets/aistudio/IMG_7959_44ea5052.JPG',
        alt: 'Torsión ascendente de la estructura textil desplegando su membrana perforada contra el hormigón visto',
        caption: '04 — IMPULSO / TORSIÓN ASCENDENTE SOBRE HORMIGÓN',
        orientation: 'landscape',
      },
      {
        id: 'movimiento-05',
        src: '/assets/aistudio/IMG_7966_16dd6367.JPG',
        alt: 'Elevación vertical completa de la escultura textil con volados verdes, franjas azul marino y cascada lateral de medias lunas amarillas',
        caption: '05 — ELEVACIÓN / SILUETA VERTICAL EN EQUILIBRIO DINÁMICO',
        orientation: 'portrait',
      },
    ],
    editorialVideo: {
      id: 'movimiento-traje-video',
      provider: 'vimeo',
      vimeoId: '1254680588',
      shareUrl: 'https://vimeo.com/1254680588?share=copy&fl=sv&fe=ci',
      posterImage: '/assets/aistudio/movimiento_video_poster.jpg',
      aspectRatio: '16/9',
      durationLabel: '01:06',
      eyebrow: {
        es: '03 · VIDEO — REGISTRO EN ACCIÓN',
        en: '03 · FILM — GARMENT IN MOTION',
      },
      title: {
        es: 'Traje de movimiento',
        en: 'Movement Garment',
      },
      description: {
        es: 'Registro audiovisual del organismo textil desplegándose en el espacio.',
        en: 'Audiovisual study of the textile organism unfolding in space.',
      },
    },
    location: 'Buenos Aires, AR',
    manifesto:
      'Construcción textil que trabaja la transformación de la misma en relación al cuerpo danzante.',
    processNote:
      'Módulos elásticos, aros perimetrales y red lima que reorganizan el volumen con cada apoyo.',
    materials: [
      'Lycra esmeralda y menta',
      'Malla lima con discos',
      'Rayado marino y tapitas verdes aplastadas',
    ],
    techniques: [
      'Volumetría orgánica articulada',
      'Aros flexibles en tensión',
      'Despliegue en cinco fases',
    ],
    sketchVariant: 'tension',
    sketchTitle: 'DESARROLLO MORFOLÓGICO — MOVIMIENTO',
    sketchScale: 'ESCALA 1:10 / SECUENCIA CINÉTICA',
    figurinTitle: 'ESTUDIO DE DESPLIEGUE — MOVIMIENTO',
    figurinNote: 'Transición continua entre masa replegada, expansión horizontal y postura vertical.',
    measurements: [
      { label: 'ALTURA DESPLEGADA', value: '142 CM' },
      { label: 'EXPANSIÓN LATERAL', value: '118 CM' },
      { label: 'MÓDULOS RADIALES', value: '12 UN.' },
      { label: 'ESTADOS MORFOLÓGICOS', value: '05 FASES' },
    ],
    swatches: [
      { code: 'TX-02A', name: 'Malla Lima Ácida', composition: 'Red Técnica + Discos', hex: '#7CE043' },
      { code: 'TX-02B', name: 'Esmeralda Cinética', composition: 'Tejido Elástico Mate', hex: '#0E8F7B' },
      { code: 'TX-02C', name: 'Ocre & Marino', composition: 'Rayado + Escama Rígida', hex: '#D9A418' },
    ],
    credits: 'Investigación morfológica, objeto textil y dirección visual: Tobías Ambrogio — Buenos Aires 2024',
    featuredOrder: 4,
    accentColor: '#0E8F7B',
    accentInk: '#FFFFFF',
  },
  {
    id: 'kimono',
    index: '00-6',
    slug: 'kimono',
    title: 'KIMONO',
    subtitle: 'Relación interior / exterior, membrana traslúcida y despliegue textil',
    year: '2024',
    season: 'PROYECTO DE INDUMENTARIA II',
    category: 'Indumentaria',
    coverImage: '/assets/aistudio/kimono_01_sky.jpg',
    coverAlt: 'Producción editorial de Kimono contra cielo azul mostrando el estampado exterior de terrazas verdes y el interior carmesí',
    coverAspect: 'portrait',
    coverObjectClass: 'object-cover object-[50%_24%]',
    macroObjectClass: 'object-cover object-[50%_38%] scale-[1.8]',
    macroCaption: 'DETALLE 03 — ESTAMPADO EXTERIOR VERDE Y FORRO INTERIOR CARMESÍ',
    macroNote: 'Contrapunto entre el paisaje exterior luminoso en terrazas verdes y nubes y un interior sacro carmesí que emerge al abrir la prenda.',
    productionLayout: 'kimono',
    hideSyntheticPlates: true,
    productionGallery: [
      {
        id: 'kimono-01',
        src: '/assets/aistudio/kimono_01_sky.jpg',
        alt: 'Toma contrapicada contra cielo celeste revelando simultáneamente el kimono estampado exterior verde-celeste y el interior carmesí',
        caption: '01 — UMBRAL / EXTERIOR CONCÉNTRICO & FORRO CARMESÍ',
        orientation: 'portrait',
        objectClass: 'object-[50%_22%]',
      },
      {
        id: 'kimono-02',
        src: '/assets/aistudio/kimono_07_fullsky.jpg',
        alt: 'Cuerpo entero contra el cielo celeste mostrando el vuelo completo del kimono exterior de nubes y terrazas verdes abriéndose sobre el interior carmesí',
        caption: '02 — VUELO / SILUETA COMPLETA Y APERTURA BIFAZ',
        orientation: 'portrait',
        objectClass: 'object-[50%_18%]',
      },
      {
        id: 'kimono-03',
        src: '/assets/aistudio/kimono_05_portrait.jpg',
        alt: 'Primer plano editorial del saco gris con vivos verde brillante y cuello drapeado rosa pálido tras lámina traslúcida',
        caption: '03 — DETALLE / VIVOS VERDES Y SEDA ROSA PÁLIDO',
        orientation: 'portrait',
        objectClass: 'object-[50%_24%]',
      },
      {
        id: 'kimono-04',
        src: '/assets/aistudio/kimono_08_back.jpg',
        alt: 'Vista trasera cercana del escote solar del kimono con paño sastrero gris, vivo verde neón y textura de pradera dorada',
        caption: '04 — ESCOTE / SOL EXTERIOR Y ENSAMBLE DE ESPALDA',
        orientation: 'portrait',
        objectClass: 'object-[50%_38%]',
      },
      {
        id: 'kimono-05',
        src: '/assets/aistudio/kimono_03_veil.jpg',
        alt: 'Retrato detrás de membrana plástica traslúcida con saco sastrero gris ribeteado en verde neón, pañuelo rosa y kimono estampado',
        caption: '05 — MEMBRANA / VELO TRASLÚCIDO Y SASTRERÍA INTERVENIDA',
        orientation: 'landscape',
        objectClass: 'object-[50%_34%]',
      },
      {
        id: 'kimono-06',
        src: '/assets/aistudio/kimono_04_arch.jpg',
        alt: 'Cuerpo arqueado hacia el cielo detrás del velo revelando el corsé interior estampado en rojo bajo el saco gris',
        caption: '06 — APERTURA / EMERGENCIA DEL UNIVERSO INTERIOR ROJO',
        orientation: 'landscape',
        objectClass: 'object-[50%_36%]',
      },
      {
        id: 'kimono-07',
        src: '/assets/aistudio/kimono_02_horizon.jpg',
        alt: 'Caída en movimiento del kimono con nubes celestes y forro rojo rozando la pradera dorada en el horizonte',
        caption: '07 — HORIZONTE / DESPLAZAMIENTO SOBRE LA PRADERA',
        orientation: 'landscape',
        objectClass: 'object-[68%_50%]',
      },
      {
        id: 'kimono-08',
        src: '/assets/aistudio/kimono_06_floating.jpg',
        alt: 'Kimono estampado suspendido en el aire sobre una pradera dorada infinita con exterior verde-celeste e interior carmesí',
        caption: '08 — SUSPENSIÓN / KIMONO FLOTANTE ENTRE EXTERIOR E INTERIOR',
        orientation: 'landscape',
      },
    ],
    illustratedCollections: [
      {
        id: 'coleccion-kimono',
        index: '03',
        title: {
          es: 'COLECCIÓN',
          en: 'COLLECTION',
        },
        subtitle: {
          es: 'Desarrollo ilustrado de 6 conjuntos — vista frente y espalda',
          en: 'Illustrated development of 6 ensembles — front and back views',
        },
        tintBg: '#EDF6F3',
        accentColor: '#B92B27',
        lookCount: 6,
        minimalHeader: true,
        sectionNumber: '04',
        layers: [
          {
            id: 'kimono-lamina-01',
            label: {
              es: 'LÁMINA 01',
              en: 'PLATE 01',
            },
            frontSrc: '/assets/aistudio/kimono_col_01_primera_frente.jpg',
            frontAlt: 'Colección Kimono — Lámina 01 frente (6 figurines ilustrados)',
            backSrc: '/assets/aistudio/kimono_col_02_primera_espalda.jpg',
            backAlt: 'Colección Kimono — Lámina 01 espalda (6 figurines ilustrados)',
          },
          {
            id: 'kimono-lamina-02',
            label: {
              es: 'LÁMINA 02',
              en: 'PLATE 02',
            },
            frontSrc: '/assets/aistudio/kimono_col_03_segunda_frente.jpg',
            frontAlt: 'Colección Kimono — Lámina 02 frente (6 figurines ilustrados)',
            backSrc: '/assets/aistudio/kimono_col_04_segunda_espalda.jpg',
            backAlt: 'Colección Kimono — Lámina 02 espalda (6 figurines ilustrados)',
          },
          {
            id: 'kimono-lamina-03',
            label: {
              es: 'LÁMINA 03',
              en: 'PLATE 03',
            },
            frontSrc: '/assets/aistudio/kimono_col_05_tercera_frente.jpg',
            frontAlt: 'Colección Kimono — Lámina 03 frente (6 figurines ilustrados)',
            backSrc: '/assets/aistudio/kimono_col_06_tercera_espalda.jpg',
            backAlt: 'Colección Kimono — Lámina 03 espalda (6 figurines ilustrados)',
          },
        ],
      },
    ],
    location: 'Buenos Aires, AR',
    manifesto:
      'Kimono explora la tensión entre el exterior sereno y el interior apasionado: dos universos opuestos que conviven en una misma envolvente reversible.',
    processNote:
      'La moldería articula capas progresivas —primera, segunda y tercera piel— donde sastrería ribeteada, velos traslúcidos y textiles sublimados abren ventanas hacia lo íntimo.',
    materials: [
      'Satén sublimado bifaz',
      'Paño sastrero con vivo verde',
      'Seda rosa pálido y velo traslúcido',
    ],
    techniques: [
      'Doble faz interior / exterior',
      'Superposición en tres pieles',
      'Sastrería abierta con vivos contrastados',
    ],
    sketchVariant: 'cuerpo',
    sketchTitle: 'DESARROLLO DE COLECCIÓN — KIMONO',
    sketchScale: 'ESCALA 1:10 / TRES PIELES',
    figurinTitle: 'COLECCIÓN KIMONO — PRIMERA, SEGUNDA Y TERCERA PIEL',
    figurinNote: 'Transición cromática de seis siluetas desde el celeste y verde exterior hasta el carmesí interior.',
    measurements: [
      { label: 'LARGO KIMONO', value: '132 CM' },
      { label: 'CAPAS DE PIEL', value: '03 NIVELES' },
      { label: 'CONJUNTOS', value: '06 LOOKS' },
      { label: 'UNIVERSOS', value: 'EXT / INT' },
    ],
    swatches: [
      { code: 'TX-03A', name: 'Terraza Exterior', composition: 'Satén Sublimado Verde & Cielo', hex: '#2D7D46' },
      { code: 'TX-03B', name: 'Carmesí Interior', composition: 'Tapiz Sublimado Rojo Profundo', hex: '#B92B27' },
      { code: 'TX-03C', name: 'Paño & Vivo Lima', composition: 'Sastrería Gris + Vivo Neón', hex: '#8A8F91' },
    ],
    credits: 'Diseño, confección, ilustración y dirección de arte: Tobías Ambrogio / Proyecto de Indumentaria II — Buenos Aires 2024',
    featuredOrder: 6,
    accentColor: '#B92B27',
    accentInk: '#FFFFFF',
  },
  {
    id: 'poetica-constructiva',
    index: '00-7',
    slug: 'poetica-constructiva',
    title: 'POÉTICA CONSTRUCTIVA',
    subtitle: 'Morfología de insecto, traje de moto y mimetismo constructivo en el bosque',
    year: '2024',
    season: 'PROYECTO DE INDUMENTARIA · ESTUDIO BIOMORFOLÓGICO',
    category: 'Indumentaria',
    coverImage: '/assets/aistudio/poetica_01_back.jpg',
    coverAlt: 'Producción en el bosque de Poética Constructiva: espalda con caparazón acolchado verde musgo, recortes anatómicos y acordonado violeta',
    coverAspect: 'landscape',
    coverObjectClass: 'object-cover object-[50%_38%]',
    macroObjectClass: 'object-cover object-[50%_48%] scale-[1.85]',
    macroCaption: 'DETALLE 04 — CAPARAZÓN ACOLCHADO VERDE Y ACORDONADO VIOLETA',
    macroNote: 'Traducción textil del exoesqueleto entomológico mediante paneles acolchados, articulaciones ergonómicas y tensores acordonados heredados del traje de moto.',
    productionLayout: 'poetica',
    hideSyntheticPlates: true,
    productionGallery: [
      {
        id: 'poetica-01',
        src: '/assets/aistudio/poetica_01_back.jpg',
        alt: 'Vista de espalda del traje en el bosque: caparazón dorsal verde musgo con costuras anatómicas y acordonado violeta lateral',
        caption: '01 — CAPARAZÓN DORSAL / ESPALDA PROTEGIDA Y ACORDONADO VIOLETA',
        orientation: 'landscape',
        objectClass: 'object-[50%_38%]',
      },
      {
        id: 'poetica-02',
        src: '/assets/aistudio/poetica_02_hands.jpg',
        alt: 'Primer plano vertical de brazos y manos elevándose entre hojas verdes con mangas anatómicas articuladas',
        caption: '02 — EXTREMIDAD / ARTICULACIÓN DE BRAZOS ENTRE EL FOLLAJE',
        orientation: 'portrait',
        objectClass: 'object-[50%_36%]',
      },
      {
        id: 'poetica-03',
        src: '/assets/aistudio/poetica_03_canopy.jpg',
        alt: 'Retrato contrapicado bajo la copa de los árboles destacando el cuello acolchado y el mimetismo cromático',
        caption: '03 — CÚPULA / LUZ FILTRADA Y MIMETISMO CROMÁTICO',
        orientation: 'landscape',
        objectClass: 'object-[50%_35%]',
      },
      {
        id: 'poetica-04',
        src: '/assets/aistudio/poetica_04_trunk.jpg',
        alt: 'Modelo sentado sobre tronco cubierto de musgo mostrando volumen articulado en hombros, torso y pantalón cargo técnico',
        caption: '04 — TRONCO / SILUETA ARTICULADA SOBRE CORTEZA Y MUSGO',
        orientation: 'landscape',
        objectClass: 'object-[50%_32%]',
      },
      {
        id: 'poetica-05',
        src: '/assets/aistudio/poetica_05_gaze.jpg',
        alt: 'Postura agazapada sobre rama musgosa resaltando las rodilleras acolchadas y la mirada frontal entre la vegetación',
        caption: '05 — ACECHO / FLEXIÓN ERGONÓMICA Y PROTECCIONES DE RODILLA',
        orientation: 'landscape',
        objectClass: 'object-[50%_34%]',
      },
      {
        id: 'poetica-06',
        src: '/assets/aistudio/poetica_06_wings.jpg',
        alt: 'Brazos extendidos frente al río revelando el peto abdominal verde segmentado y los laterales acordonados violetas',
        caption: '06 — DESPLIEGUE / PETO ABDOMINAL Y APERTURA LATERAL EN LA ORILLA',
        orientation: 'landscape',
        objectClass: 'object-[50%_28%]',
      },
      {
        id: 'poetica-07',
        src: '/assets/aistudio/poetica_07_river.jpg',
        alt: 'Cuerpo entero de pie sobre raíces retorcidas junto al río integrando la silueta completa del traje en el paisaje boscoso',
        caption: '07 — HÁBITAT / SILUETA COMPLETA SOBRE RAÍCES Y RÍO',
        orientation: 'landscape',
        objectClass: 'object-[50%_24%]',
      },
    ],
    illustratedCollections: [
      {
        id: 'coleccion-poetica-disco',
        index: '04',
        title: {
          es: 'COLECCIÓN',
          en: 'COLLECTION',
        },
        subtitle: {
          es: '6 conjuntos en vistas frente, 3/4 y espalda',
          en: '6 ensembles in front, 3/4, and back views',
        },
        tintBg: '#FAF2F5',
        accentColor: '#F2AFC8',
        lookCount: 6,
        sectionNumber: '05',
        layers: [
          {
            id: 'poetica-primera-piel',
            label: {
              es: 'PRIMERA PIEL',
              en: 'FIRST SKIN',
            },
            frontSrc: '/assets/aistudio/poetica_col_01_primera_frente.jpg',
            frontAlt: 'Colección Poética Constructiva — Primera piel vista frente (6 figurines ilustrados)',
            threeQuarterSrc: '/assets/aistudio/poetica_col_02_primera_34.jpg',
            threeQuarterAlt: 'Colección Poética Constructiva — Primera piel vista 3/4 (6 figurines ilustrados)',
            backSrc: '/assets/aistudio/poetica_col_03_primera_espalda.jpg',
            backAlt: 'Colección Poética Constructiva — Primera piel vista espalda (6 figurines ilustrados)',
          },
          {
            id: 'poetica-segunda-piel',
            label: {
              es: 'SEGUNDA PIEL',
              en: 'SECOND SKIN',
            },
            frontSrc: '/assets/aistudio/poetica_col_04_segunda_frente.jpg',
            frontAlt: 'Colección Poética Constructiva — Segunda piel vista frente (6 figurines ilustrados)',
            threeQuarterSrc: '/assets/aistudio/poetica_col_05_segunda_34.jpg',
            threeQuarterAlt: 'Colección Poética Constructiva — Segunda piel vista 3/4 (6 figurines ilustrados)',
            backSrc: '/assets/aistudio/poetica_col_06_segunda_espalda.jpg',
            backAlt: 'Colección Poética Constructiva — Segunda piel vista espalda (6 figurines ilustrados)',
          },
        ],
      },
    ],
    location: 'Buenos Aires, AR',
    manifesto:
      'Anatomía de insecto traducida a traje de moto: placas acolchadas, articulaciones y cordones tensores en el bosque.',
    processNote:
      'Del caparazón, las alas y las texturas entomológicas al volumen protector sobre el cuerpo.',
    materials: [
      'Bondeado',
      'Microtul',
    ],
    techniques: [
      'Morfología insecto ↔ traje moto',
      'Acolchado anatómico',
      'Acordonado lateral',
    ],
    sketchVariant: 'membrana',
    sketchTitle: 'ESTUDIO BIOMORFOLÓGICO — POÉTICA CONSTRUCTIVA',
    sketchScale: 'ESCALA 1:10 / PRIMERA & SEGUNDA PIEL',
    figurinTitle: 'COLECCIÓN — POÉTICA CONSTRUCTIVA',
    figurinNote: 'Seis siluetas ilustradas en vistas frente, 3/4 y espalda.',
    measurements: [
      { label: 'ESPECÍMENES', value: '04 ANÁLISIS' },
      { label: 'PIELES', value: '02 NIVELES' },
      { label: 'CONJUNTOS', value: '06 LOOKS' },
      { label: 'VISTAS', value: 'FR / 3/4 / ES' },
    ],
    swatches: [
      { code: 'TX-04A', name: 'Quitina Musgo', composition: 'Bondeado Verde Musgo', hex: '#3E6B35' },
      { code: 'TX-04B', name: 'Rosa Pálido', composition: 'Microtul & Acento Cromático', hex: '#F2AFC8' },
      { code: 'TX-04C', name: 'Membrana', composition: 'Microtul & Bondeado', hex: '#7B4296' },
    ],
    credits: 'Investigación biomorfológica, confección, ilustración y dirección de arte: Tobías Ambrogio — Buenos Aires 2024',
    featuredOrder: 7,
    accentColor: '#F2AFC8',
    accentInk: '#2E1621',
  },
  {
    id: 'vestir-portar',
    index: '00-5',
    slug: 'vestir-portar',
    title: 'VESTIR PORTAR',
    subtitle: 'Un buen descanso, la relación entre el habitar y el portar.',
    year: '2025',
    season: 'UN BUEN DESCANSO · PI 4',
    category: 'Indumentaria',
    coverImage: '/assets/aistudio/descanso_04_pockets.jpg',
    coverAlt: 'Vestir Portar — detalle de bolsillos fruncidos tipo funda en algodón rayado celeste y rosa con cintas de algodón',
    coverAspect: 'landscape',
    coverObjectClass: 'object-cover object-[50%_52%]',
    macroObjectClass: 'object-cover object-[50%_42%] scale-[1.85]',
    macroCaption: 'DETALLE 05 — ACOLCHADO RAYADO, FRUNCE ELÁSTICO Y CINTAS DE ALGODÓN',
    macroNote: 'Traducción de recursos domésticos de ropa de cama —elásticos perimetrales, pespuntes de colchón y lazos de funda— en envolventes habitables.',
    productionLayout: 'descanso',
    hideSyntheticPlates: true,
    productionGallery: [
      {
        id: 'descanso-01',
        src: '/assets/aistudio/descanso_01_nightstand.jpg',
        alt: 'Modelo sentado sobre mesa de luz rosa decapada con poncho acolchado a rayas celestes y pantuflas mullidas amarillas frente a cortina rayada',
        caption: '01 — REPOSO / ACOLCHADO RAYADO Y MESA DE LUZ',
        orientation: 'portrait',
        objectClass: 'object-[50%_24%]',
      },
      {
        id: 'descanso-02',
        src: '/assets/aistudio/descanso_02_plastic.jpg',
        alt: 'Primer plano de manos entrelazadas bajo capa de polietileno traslúcido sobre textil a cuadros celestes y cintas blancas',
        caption: '02 — MEMBRANA / CUBRECOLCHÓN TRASLÚCIDO Y CINTAS',
        orientation: 'portrait',
        objectClass: 'object-[50%_40%]',
      },
      {
        id: 'descanso-03',
        src: '/assets/aistudio/descanso_03_duo_rest.jpg',
        alt: 'Retrato íntimo de dúo apoyado espalda con cabeza y ojos cerrados vistiendo acolchados rayados en celeste, rosa y cintas colgantes',
        caption: '03 — SUEÑO / DÚO EN ACOLCHADOS CELESTES Y ROSA',
        orientation: 'portrait',
        objectClass: 'object-[50%_26%]',
      },
      {
        id: 'descanso-04',
        src: '/assets/aistudio/descanso_04_pockets.jpg',
        alt: 'Detalle constructivo de bolsillos fruncidos tipo funda en algodón rayado celeste y rosa atados con cintas de hilera cruda',
        caption: '04 — RECURSOS / FRUNCES ELÁSTICOS Y UNIÓN POR CINTAS',
        orientation: 'landscape',
        objectClass: 'object-[50%_52%]',
      },
      {
        id: 'descanso-05',
        src: '/assets/aistudio/descanso_05_pillows.jpg',
        alt: 'Modelo descansando con los ojos cerrados abrazada a almohadones salvia y rayados junto a mesa de luz rosa',
        caption: '05 — ALMOHADA / REPOSO ENTRE CAPAS DE ALGODÓN',
        orientation: 'landscape',
        objectClass: 'object-[52%_32%]',
      },
      {
        id: 'descanso-06',
        src: '/assets/aistudio/descanso_06_patio.jpg',
        alt: 'Dúo al sol en patio doméstico: silueta rayada sosteniendo rollo acolchado rosa y figura sentada con cofia celeste y casita blanca',
        caption: '06 — UN CUARTO / DESPLIEGUE DE ROPA DE CAMA AL SOL',
        orientation: 'landscape',
        objectClass: 'object-[50%_38%]',
      },
    ],
    location: 'Buenos Aires, AR',
    manifesto:
      'Un buen descanso traslada la arquitectura blanda de la cama —sábanas ajustables, acolchados, fundas y cintas— a prendas que envuelven el cuerpo como un refugio.',
    processNote:
      'Los recursos constructivos nacen directamente de la ropa de cama: ajuste perimetral mediante elásticos y unión abierta entre planos por cintas de algodón.',
    materials: [
      'Algodón rayado de colchón y cuadros',
      'Guata acolchada y cintas de hilera',
      'Polietileno traslúcido y elástico',
    ],
    techniques: [
      'Ajuste mediante elásticos',
      'Unión de planos por cintas',
      'Matelaseado y volumen blando',
    ],
    sketchVariant: 'pliegue',
    sketchTitle: 'RECURSOS DE ROPA DE CAMA — UN BUEN DESCANSO',
    sketchScale: 'ESCALA 1:10 / CAPAS BLANDAS',
    figurinTitle: 'ESTUDIO DE VOLÚMENES ACOLCHADOS',
    figurinNote: 'Superposición de fundas, acolchados plegados y ataduras de algodón.',
    measurements: [
      { label: 'RECURSOS', value: '04 PIEZAS' },
      { label: 'RAYADOS', value: '04 PALETAS' },
      { label: 'REGISTROS', value: '06 FOTOS' },
      { label: 'CÁTEDRA', value: 'SALTZMAN PI4' },
    ],
    swatches: [
      { code: 'TX-05A', name: 'Rayado Celeste', composition: 'Algodón + Terracota', hex: '#9ECDF6' },
      { code: 'TX-05B', name: 'Manteca & Azul', composition: 'Popelina Rayada', hex: '#F7D87C' },
      { code: 'TX-05C', name: 'Salvia Lino', composition: 'Algodón Acolchado', hex: '#B8C996' },
    ],
    credits: 'FADU, UBA — PI 4 · Cátedra Saltzman — Tobías Ambrogio / Sofía Villegas C. — 2025',
    featuredOrder: 5,
    accentColor: '#9ECDF6',
    accentInk: '#152A3D',
  },
  {
    id: 'dinamica-constructiva',
    index: '00-3',
    slug: 'dinamica-constructiva',
    title: 'DINÁMICA CONSTRUCTIVA',
    subtitle: 'Una casa de globos y una fiesta de ladrillos — accesorios y objetos escultóricos',
    year: '2024',
    season: 'CÁTEDRA KWEITEL · FADU',
    category: 'Objetos',
    coverImage: '/assets/aistudio/dinamica_body_06.jpg',
    coverAlt: 'Dinámica Constructiva — retrato editorial con pieza escultórica de ladrillo hueco, borde de globo de látex verde y globo de látex rosa inflado sobre el ojo',
    coverAspect: 'portrait',
    coverObjectClass: 'object-cover object-[50%_24%]',
    macroObjectClass: 'object-cover object-[50%_38%] scale-[1.8]',
    macroCaption: 'DETALLE 06 — LADRILLO HUECO ACANALADO Y GLOBOS DE LÁTEX EN TENSIÓN',
    macroNote: 'Encuentro físico entre fragmentos de cerámica industrial rígida y globos de látex.',
    productionLayout: 'dinamica',
    hideSyntheticPlates: true,
    productionGallery: [
      {
        id: 'dinamica-01',
        src: '/assets/aistudio/dinamica_body_06.jpg',
        alt: 'Retrato frontal con barra de ladrillo ribeteada en globo de látex verde y globo de látex rosa inflado sobre un ojo',
        caption: '01 — VISOR / LADRILLO Y GLOBO DE LÁTEX ROSA INFLADO',
        orientation: 'portrait',
        objectClass: 'object-[50%_24%]',
      },
      {
        id: 'dinamica-02',
        src: '/assets/aistudio/dinamica_body_05.jpg',
        alt: 'Perfil con pieza auricular de ladrillo hueco y globo de látex verde inflado',
        caption: '02 — PERFIL / PIEZA AURICULAR EN LADRILLO Y GLOBO DE LÁTEX INFLADO',
        orientation: 'portrait',
        objectClass: 'object-[50%_26%]',
      },
      {
        id: 'dinamica-03',
        src: '/assets/aistudio/dinamica_body_03.jpg',
        alt: 'Mano con anillo escultórico policromo de módulos cerámicos recubiertos en globos de látex',
        caption: '03 — NUDILLOS / ANILLO MODULAR EN GLOBOS DE LÁTEX Y CERÁMICA',
        orientation: 'portrait',
        objectClass: 'object-[50%_38%]',
      },
      {
        id: 'dinamica-04',
        src: '/assets/aistudio/dinamica_body_01.jpg',
        alt: 'Globo de látex amarillo inflado con tres bulbos y ladrillo sobre el dorso de la mano',
        caption: '04 — DORSO / GLOBO DE LÁTEX AMARILLO INFLADO Y LADRILLO',
        orientation: 'portrait',
      },
      {
        id: 'dinamica-05',
        src: '/assets/aistudio/dinamica_body_02.jpg',
        alt: 'Brazalete de globos de látex rosa inflados sobre antebrazo y muñeca',
        caption: '05 — MUÑECA / GLOBOS DE LÁTEX ROSA INFLADOS EN ANTEBRAZO',
        orientation: 'landscape',
      },
      {
        id: 'dinamica-06',
        src: '/assets/aistudio/dinamica_body_04.jpg',
        alt: 'Dos globos de látex rosas inflados atravesados por ladrillo entre los dedos',
        caption: '06 — DEDOS / PRESIÓN DE GLOBOS DE LÁTEX ROSA INFLADOS',
        orientation: 'landscape',
      },
      {
        id: 'dinamica-07',
        src: '/assets/aistudio/dinamica_body_07.jpg',
        alt: 'Dos puños oprimiendo dos globos de látex amarillos inflados sobre base cerámica',
        caption: '07 — TENSIÓN / COMPRESIÓN DE GLOBOS DE LÁTEX AMARILLOS INFLADOS',
        orientation: 'landscape',
      },
    ],
    location: 'Buenos Aires, AR',
    manifesto:
      'Una casa de globos y una fiesta de ladrillos: accesorios escultóricos nacidos del encuentro entre la rigidez del ladrillo hueco y la tensión elástica de los globos de látex.',
    processNote:
      'Cada objeto ensaya un abrazo constructivo: los globos de látex recubren, presionan y suspenden fragmentos cerámicos hasta volverlos portables sobre el cuerpo.',
    materials: [
      'Ladrillo hueco acanalado',
      'Globos de látex',
      'Alambre galvanizado',
    ],
    techniques: [
      'Tensión con globos de látex y amarre',
      'Corte y perforación cerámica',
      'Objeto portable y libro troquelado',
    ],
    sketchVariant: 'tension',
    sketchTitle: 'SISTEMA DE OBJETOS — DINÁMICA CONSTRUCTIVA',
    sketchScale: 'ESCALA 1:1 / ACCESORIOS ESCULTÓRICOS',
    figurinTitle: 'LIBRO DE ARTISTA — 27 PLIEGOS',
    figurinNote: 'Recorrido completo desde la materia rígida al volumen blando portable.',
    measurements: [
      { label: 'OBJETOS', value: '14 PIEZAS' },
      { label: 'EN PLANTA', value: '02 LÁMINAS' },
      { label: 'EN CUERPO', value: '07 FOTOS' },
      { label: 'FLIPBOOK', value: '27 PLIEGOS' },
    ],
    swatches: [
      { code: 'TX-06A', name: 'Ladrillo Hueco', composition: 'Cerámica Roja Acanalada', hex: '#C85E32' },
      { code: 'TX-06B', name: 'Globo de Látex Fucsia', composition: 'Globo de Látex', hex: '#F26CA7' },
      { code: 'TX-06C', name: 'Globo de Látex Limón', composition: 'Globo de Látex en Tensión', hex: '#F2DE38' },
    ],
    credits: 'Tobías Ezequiel Ambrogio & Juan José Pacaje — UBA FADU · Cátedra Kweitel — 2024',
    featuredOrder: 3,
    accentColor: '#D95A2B',
    accentInk: '#FFFFFF',
  },
  {
    id: 'siempre-quise-una-espada',
    index: '00-2',
    slug: 'siempre-quise-una-espada',
    title: 'SIEMPRE QUISE UNA ESPADA',
    subtitle: 'El patio, el juego solitario de la infancia y un arsenal construido en adultez',
    year: '2026',
    season: 'SISTEMA DE OBJETOS · PUESTA EN VALOR',
    category: 'Objetos',
    coverImage: '/assets/aistudio/espada_cover_cutout.png',
    coverAlt: 'Composición collage recortada de Siempre quise una espada: castillo infantil, niño con capa roja y espada globo azul, caballo de calesita y guirnalda fucsia',
    coverAspect: 'landscape',
    coverCutout: true,
    coverObjectClass: 'object-contain',
    macroObjectClass: 'object-contain',
    macroCaption: 'DETALLE 07 — HOJA DE PALMERA, GLOBO DE LÁTEX SIN INFLAR Y CHAPA PERFORADA',
    macroNote: 'Sistema de objetos nacidos del juego solitario en el patio: armaduras ligeras, espadas y escudos articulados en hoja de palmera, chapa perforada, globos de látex sin inflar y silicona con color.',
    productionLayout: 'espada',
    hideSyntheticPlates: true,
    productionGallery: [
      {
        id: 'espada-system-01',
        src: '/assets/aistudio/Ambrogio_Tobias_ObjetosCatalogo_1_4e158935.png',
        alt: 'Vista cenital completa del sistema Siempre quise una espada con todas sus piezas de hoja de palmera, chapa perforada, globos de látex rojos sin inflar y silicona azul con color',
        caption: '01 — EL SISTEMA COMPLETO / CONJUNTO MODULAR DE OBJETOS',
        orientation: 'landscape',
      },
      {
        id: 'espada-body-01',
        src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_2_0a4d755a.JPG',
        alt: 'Toma cenital sobre el pasto del patio con escudo de hoja de palmera sobre el rostro y greba en la pierna',
        caption: '02 — EN EL CUERPO / JUGANDO SOLO SOBRE EL PASTO DEL PATIO',
        orientation: 'landscape',
      },
      {
        id: 'espada-body-02',
        src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_3_52ff65e2.JPG',
        alt: 'Retrato contra el muro de cemento ocultando el rostro detrás del escudo de hoja de palmera',
        caption: '03 — EN EL CUERPO / VERGÜENZA Y REFUGIO DETRÁS DEL ESCUDO',
        orientation: 'landscape',
      },
      {
        id: 'espada-body-03',
        src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_9_4fefc863.png',
        alt: 'Primer plano de la placa de hoja de palmera con doble globo de látex rojo sin inflar sobre tejido amarillo',
        caption: '04 — EN EL CUERPO / HOJA DE PALMERA Y GLOBO DE LÁTEX SIN INFLAR',
        orientation: 'portrait',
      },
      {
        id: 'espada-body-04',
        src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_1_7a32e802.png',
        alt: 'Vista frontal contra muro gris sosteniendo el ensamble alado como máscara tótem',
        caption: '05 — EN EL CUERPO / MÁSCARA TÓTEM EN EL PATIO',
        orientation: 'landscape',
      },
      {
        id: 'espada-body-05',
        src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_5_dcdc28a4.JPG',
        alt: 'Perfil contra pared de cemento con yelmo plegado, coraza de hombro y espada tallada en hoja de palmera',
        caption: '06 — EN EL CUERPO / YELMO, CORAZA Y ESPADA',
        orientation: 'landscape',
      },
      {
        id: 'espada-body-06',
        src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_7_06e3f6a9.JPG',
        alt: 'Perfil tensando el arco alado de hoja de palmera con globo de látex rojo sin inflar y flecha con silicona azul con color',
        caption: '07 — EN EL CUERPO / ARCO ALADO EN TENSIÓN',
        orientation: 'landscape',
      },
      {
        id: 'espada-body-07',
        src: '/assets/aistudio/Ambrogio_Tobias_Produccion_fotografica_8_3fa0dbb9.png',
        alt: 'Detalle de mano con manga amarilla empuñando la flecha con punta en silicona azul con color',
        caption: '08 — EN EL CUERPO / EMPUÑADURA Y SILICONA AZUL',
        orientation: 'landscape',
      },
    ],
    location: 'Buenos Aires, AR',
    manifesto:
      'Siempre quise una espada nace de mi relación con el patio de mi casa: de chico siempre me dio vergüenza y jugaba solo creando mundos fantásticos. Hoy vuelvo a ese mismo espacio para transformar aquel juego solitario en un arsenal propio construido en adultez con hojas de palmera, chapa perforada, globos de látex sin inflar y silicona con color.',
    processNote:
      'El recorrido acompaña esa evolución: desde las piezas recortadas en suspensión hasta el sistema completo y su vuelta al cuerpo sobre el pasto y el muro del patio.',
    materials: [
      'Hoja de palmera',
      'Globos de látex sin inflar',
      'Chapa metálica perforada',
      'Silicona con color',
    ],
    techniques: [
      'Tallado y ahusado de hoja de palmera',
      'Ensamble modular por tensión con globos de látex sin inflar',
      'Herrajes metálicos moldeados a mano y aplicaciones en silicona con color',
    ],
    sketchVariant: 'tension',
    sketchTitle: 'SISTEMA DE OBJETOS — SIEMPRE QUISE UNA ESPADA',
    sketchScale: 'ESCALA 1:1 / OBJETOS, SISTEMA & CUERPO',
    figurinTitle: 'SISTEMA COMPLETO — 10 PIEZAS',
    figurinNote: 'De la fantasía infantil en el patio al arsenal construido en adultez.',
    measurements: [
      { label: 'PIEZAS', value: '09 OBJETOS' },
      { label: 'SISTEMA', value: 'COMPLETO' },
      { label: 'EN CUERPO', value: '07 FOTOS' },
      { label: 'MATERIA', value: 'HOJA DE PALMERA' },
    ],
    swatches: [
      { code: 'TX-07A', name: 'Hoja de Palmera', composition: 'Hoja de Palmera Seca', hex: '#B99A73' },
      { code: 'TX-07B', name: 'Globo de Látex Rojo', composition: 'Globo de Látex sin Inflar', hex: '#D12B2B' },
      { code: 'TX-07C', name: 'Silicona Azul', composition: 'Silicona con Color', hex: '#2656B8' },
    ],
    credits: 'Diseño, construcción de objetos, puesta en valor y fotografía: Tobías Ambrogio — Buenos Aires 2026',
    featuredOrder: 2,
    accentColor: '#D12B2B',
    accentInk: '#FFFFFF',
  },
];

export const PROJECTS: Project[] = [...RAW_PROJECTS].sort(
  (a, b) => a.featuredOrder - b.featuredOrder
);
