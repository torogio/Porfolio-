import {
  DESIGNER_PROFILE,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from './projects';
import type { ArchiveFilter } from '../utils/portfolio';

export type Language = 'es' | 'en';

export interface SignatureQuote {
  id: string;
  intro: Record<Language, string>;
  main: Record<Language, string>;
  note: Record<Language, string>;
}

export const SIGNATURE_QUOTES: SignatureQuote[] = [
  {
    id: 'umbral-fantasia',
    intro: {
      es: 'Para mí,',
      en: 'For me,',
    },
    main: {
      es: 'diseñar es desplazar la realidad a la fantasía.',
      en: 'design shifts reality straight into fantasy.',
    },
    note: {
      es: 'JUEGO & PROCESO — BUENOS AIRES',
      en: 'PLAY & PROCESS — BUENOS AIRES',
    },
  },
  {
    id: 'tension-material',
    intro: {
      es: 'El diseño:',
      en: 'Design:',
    },
    main: {
      es: 'nace en la tensión entre materias opuestas.',
      en: 'is born in the tension of opposing materials.',
    },
    note: {
      es: 'EXPERIMENTACIÓN & OBJETOS — BUENOS AIRES',
      en: 'EXPERIMENTATION & OBJECTS — BUENOS AIRES',
    },
  },
  {
    id: 'habitar-portar',
    intro: {
      es: 'Cada proyecto:',
      en: 'Every project:',
    },
    main: {
      es: 'cruza el cuerpo, el juego y el espacio.',
      en: 'crosses the body, play, and space.',
    },
    note: {
      es: 'VISIÓN INTEGRAL DEL DISEÑO — 2026',
      en: 'INTEGRAL DESIGN PRACTICE — 2026',
    },
  },
];

export const UI_COPY = {
  es: {
    pageTitle: 'Tobías Ambrogio — Portfolio Editorial',
    nav: {
      inicio: 'Inicio',
      proyectos: 'Proyectos',
      'sobre-mi': 'Sobre mí',
      contacto: 'Contacto',
      cv: 'CV ↓',
      cvMobile: 'Descargar CV',
      cvAria: 'Descargar CV de Tobías Ambrogio en PDF',
      mainNavAria: 'Navegación principal',
      mobileNavAria: 'Navegación móvil',
      openMenu: 'MENÚ',
      closeMenu: 'CERRAR ✕',
      openMenuAria: 'Abrir menú de navegación',
      closeMenuAria: 'Cerrar menú de navegación',
      languageAria: 'Cambiar idioma',
      localTimeAria: (time: string) => `Hora local en Buenos Aires: ${time} GMT-3`,
    },
    home: {
      srTitle: 'Tobías Ambrogio — Archivo Editorial',
      tagline: 'BUENOS AIRES, AR / COLECCIONES, EXPERIMENTACIÓN TEXTIL E INSTALACIONES',
      dragHint: 'MOVÉ O ARRASTRÁ LAS IMÁGENES / CLIC PARA ABRIR',
      resetOrder: 'ORDENAR',
      viewArchive: (count: string) => `VER ARCHIVO (${count}) →`,
      viewAllMobile: 'VER TODOS LOS PROYECTOS',
      draggingTag: 'MOVIENDO',
      viewProjectTag: 'VER PROYECTO ↗',
      plateAria: (index: string, title: string) =>
        `${index} — ${title}, arrastrar para mover o hacer clic para ver proyecto`,
      quoteSectionAria: 'Frases de cabecera interactivas',
      quotePrevAria: 'Frase anterior',
      quoteNextAria: 'Siguiente frase',
      quoteResetAria: 'Restablecer letras',
    },
    projects: {
      heading: 'PROYECTOS',
      archiveCount: (shown: string, total: string) =>
        `ARCHIVO COMPLETO / ${shown} DE ${total} OBRAS (2024 — 2026)`,
      filterAria: 'Filtrar proyectos por disciplina',
      filters: {
        Todo: 'Todo',
        Indumentaria: 'Indumentaria',
        Experimentación: 'Experimentación',
        Objetos: 'Objetos',
      } as Record<ArchiveFilter, string>,
      openAria: (index: string, title: string) =>
        `${index} — ${title}, abrir detalle del proyecto`,
      viewProjectTag: 'VER PROYECTO ↗',
    },
    detail: {
      backToProjects: '← VOLVER A PROYECTOS',
      manifestoLabel: 'Manifiesto Conceptual',
      materialsLabel: 'Materiales',
      techniquesLabel: 'Técnicas & Construcción',
      plate01Prefix: '01 — FOTOGRAFÍA DE PRENDA',
      expand: 'AMPLIAR ↗',
      expandAria: (title: string) => `Ampliar fotografía principal de ${title}`,
      processHeading: 'Desarrollo Constructivo & Materialidad',
      locationLabel: 'LOCACIÓN',
      yearLabel: 'AÑO',
      prevProject: '← PROYECTO ANTERIOR',
      nextProject: 'SIGUIENTE PROYECTO →',
      navAria: 'Navegación entre proyectos',
      figurinPlateLabel: 'LÁMINA FIGURÍN',
      proportionLabel: 'PROPORCIÓN',
      swatchHeading: 'Carta de Materiales',
      grainlineLabel: 'HILO',
      lightboxClose: 'CERRAR ✕',
      lightboxEsc: 'ESC PARA CERRAR',
      lightboxCaption: (index: string, title: string) =>
        `${index} ${title} — Fotografía principal`,
    },
    about: {
      kicker: 'PERFIL / DISEÑADOR MULTIDISCIPLINARIO · 25 AÑOS',
      heading: 'SOBRE MÍ',
      sidebarMeta: {
        ageLabel: 'EDAD',
        ageValue: '25 AÑOS',
        statusLabel: 'TÍTULO',
        statusValue: 'DISEÑADOR DE INDUMENTARIA — FADU (UBA)',
        locationLabel: 'BASE',
        locationValue: 'BUENOS AIRES',
        focusLabel: 'ESPECIALIZACIÓN',
        focusValue: 'INDUMENTARIA · FOTO · GRÁFICA · OBJETOS',
      },
      disciplinesLabel: 'DISCIPLINAS',
      disciplines: DESIGNER_PROFILE.disciplines,
      viewArchive: 'VER ARCHIVO →',
      contactLink: 'CONTACTO ↗',
      downloadCv: 'DESCARGAR CV ↓',
      experienceHeading: '01. EXPERIENCIA',
      educationHeading: '02. FORMACIÓN ACADÉMICA',
      skillsHeading: '03. HABILIDADES',
      languagesHeading: '04. IDIOMAS',
      bioParagraphs: DESIGNER_PROFILE.bioParagraphs,
      experience: DESIGNER_PROFILE.experience,
      education: DESIGNER_PROFILE.education,
      skills: DESIGNER_PROFILE.skills,
      languages: DESIGNER_PROFILE.languages,
    },
    contact: {
      kicker: 'CONSULTAS, COLABORACIONES & DIRECCIÓN CREATIVA',
      headline: 'TRABAJEMOS JUNTOS',
      directEmail: 'CORREO DIRECTO',
      copyEmail: 'COPIAR MAIL',
      copiedEmail: 'MAIL COPIADO ✓',
      copiedSr: 'Dirección de correo copiada al portapapeles.',
      localTimeLabel: 'HORA LOCAL',
      copyright: '© 2026 Tobías Ambrogio — Buenos Aires, Argentina',
    },
  },
  en: {
    pageTitle: 'Tobías Ambrogio — Editorial Portfolio',
    nav: {
      inicio: 'Home',
      proyectos: 'Projects',
      'sobre-mi': 'About',
      contacto: 'Contact',
      cv: 'CV ↓',
      cvMobile: 'Download CV',
      cvAria: 'Download Tobías Ambrogio CV as PDF',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      openMenu: 'MENU',
      closeMenu: 'CLOSE ✕',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      languageAria: 'Change language',
      localTimeAria: (time: string) => `Local time in Buenos Aires: ${time} GMT-3`,
    },
    home: {
      srTitle: 'Tobías Ambrogio — Editorial Archive',
      tagline: 'BUENOS AIRES, AR / COLLECTIONS, TEXTILE EXPERIMENTATION & INSTALLATIONS',
      dragHint: 'MOVE OR DRAG IMAGES / CLICK TO OPEN',
      resetOrder: 'RESET',
      viewArchive: (count: string) => `VIEW ARCHIVE (${count}) →`,
      viewAllMobile: 'VIEW ALL PROJECTS',
      draggingTag: 'MOVING',
      viewProjectTag: 'VIEW PROJECT ↗',
      plateAria: (index: string, title: string) =>
        `${index} — ${title}, drag to move or click to view project`,
      quoteSectionAria: 'Interactive signature phrases',
      quotePrevAria: 'Previous phrase',
      quoteNextAria: 'Next phrase',
      quoteResetAria: 'Reset letters',
    },
    projects: {
      heading: 'PROJECTS',
      archiveCount: (shown: string, total: string) =>
        `COMPLETE ARCHIVE / ${shown} OF ${total} WORKS (2024 — 2026)`,
      filterAria: 'Filter projects by discipline',
      filters: {
        Todo: 'All',
        Indumentaria: 'Fashion',
        Experimentación: 'Experimentation',
        Objetos: 'Objects',
      } as Record<ArchiveFilter, string>,
      openAria: (index: string, title: string) =>
        `${index} — ${title}, open project details`,
      viewProjectTag: 'VIEW PROJECT ↗',
    },
    detail: {
      backToProjects: '← BACK TO PROJECTS',
      manifestoLabel: 'Conceptual Manifesto',
      materialsLabel: 'Materials',
      techniquesLabel: 'Techniques & Construction',
      plate01Prefix: '01 — GARMENT PHOTOGRAPHY',
      expand: 'EXPAND ↗',
      expandAria: (title: string) => `Expand main photograph of ${title}`,
      processHeading: 'Construction Process & Materiality',
      locationLabel: 'LOCATION',
      yearLabel: 'YEAR',
      prevProject: '← PREVIOUS PROJECT',
      nextProject: 'NEXT PROJECT →',
      navAria: 'Project navigation',
      figurinPlateLabel: 'FASHION ILLUSTRATION',
      proportionLabel: 'PROPORTION',
      swatchHeading: 'Material Swatch Card',
      grainlineLabel: 'GRAIN',
      lightboxClose: 'CLOSE ✕',
      lightboxEsc: 'PRESS ESC TO CLOSE',
      lightboxCaption: (index: string, title: string) =>
        `${index} ${title} — Main studio photograph`,
    },
    about: {
      kicker: 'PROFILE / MULTIDISCIPLINARY DESIGNER · 25',
      heading: 'ABOUT ME',
      sidebarMeta: {
        ageLabel: 'AGE',
        ageValue: '25 YEARS OLD',
        statusLabel: 'DEGREE',
        statusValue: 'FASHION DESIGNER — FADU (UBA)',
        locationLabel: 'BASE',
        locationValue: 'BUENOS AIRES',
        focusLabel: 'FOCUS',
        focusValue: 'FASHION · PHOTO · GRAPHIC · OBJECTS',
      },
      disciplinesLabel: 'DISCIPLINES',
      disciplines: [
        'Fashion Design',
        'Photography',
        'Graphic & Editorial Design',
        'Object Making',
      ],
      viewArchive: 'VIEW ARCHIVE →',
      contactLink: 'CONTACT ↗',
      downloadCv: 'DOWNLOAD CV ↓',
      experienceHeading: '01. EXPERIENCE',
      educationHeading: '02. EDUCATION',
      skillsHeading: '03. SKILLS',
      languagesHeading: '04. LANGUAGES',
      bioParagraphs: [
        'I am a 25-year-old designer based in Buenos Aires and a graduate in Fashion Design from the Faculty of Architecture, Design and Urbanism (FADU — UBA). While my specialization is fashion design, I work from a holistic vision that encompasses photography, graphic and editorial design, and the creation of objects and accessories.',
        'I am passionate about visual narrative, materiality, and the craft behind every project. I especially enjoy solving problems through creative solutions—I find every challenge a fun opportunity to experiment and think differently. I aim to strengthen creative teams and brand identities by connecting garment, object, and image.',
      ],
      experience: [
        {
          period: '1 YEAR',
          title: 'Instructor — Introduction to Project (IP)',
          studio: 'Cátedra Saltzman — FADU (UBA)',
          highlights: [
            'Project mentorship and guidance through creative processes in Introduction to Project (IP).',
            'Coaching students on design methodology, conceptual development, and material realization.',
          ],
        },
      ],
      education: [
        {
          period: '2019 — 2026',
          title: 'Fashion Design (Graduated)',
          institution: 'University of Buenos Aires (FADU — UBA)',
          detail:
            'Completed degree — Focused on fashion design, textiles, art direction, conceptual collections, and object fabrication.',
        },
        {
          period: 'JAN — MAR 2021',
          title: 'Advanced Adobe Photoshop Course',
          institution: 'Domestika',
          detail:
            'Photographic post-production, editorial retouching, compositing, and advanced color grading.',
        },
        {
          period: '2012 — 2018',
          title: 'Secondary Education',
          institution: 'Escuela de Educación Secundaria Nº 12',
          detail: 'High School Diploma in Economics and Administration.',
        },
      ],
      skills: [
        {
          category: 'Fashion & Textiles',
          items: [
            'Fashion design',
            'Costume design',
            'Textile design',
            'Patternmaking & technical flats',
            'Technical spec sheets',
            'Collection development',
          ],
        },
        {
          category: 'Photography & Graphic',
          items: [
            'Photography',
            'Art direction',
            'Styling',
            'Graphic & editorial design',
            'Color theory',
            'Adobe Photoshop',
            'Adobe Illustrator',
          ],
        },
        {
          category: 'Object Making',
          items: [
            'Contemporary jewelry',
            'Functional accessories',
            'Sculptural objects & prototyping',
            'Piece fabrication',
          ],
        },
        {
          category: 'Soft Skills',
          items: [
            'Teamwork',
            'Problem solving',
            'Time management',
            'Adaptability',
            'Organized',
            'Detail-oriented',
          ],
        },
      ],
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'English', level: 'Advanced' },
        { name: 'French', level: 'Basic' },
      ],
    },
    contact: {
      kicker: 'INQUIRIES, COLLABORATIONS & CREATIVE DIRECTION',
      headline: "LET'S WORK TOGETHER",
      directEmail: 'DIRECT EMAIL',
      copyEmail: 'COPY EMAIL',
      copiedEmail: 'EMAIL COPIED ✓',
      copiedSr: 'Email address copied to clipboard.',
      localTimeLabel: 'LOCAL TIME',
      copyright: '© 2026 Tobías Ambrogio — Buenos Aires, Argentina',
    },
  },
} as const;

const EN_PROJECT_OVERRIDES: Record<
  string,
  Partial<Omit<Project, 'id' | 'slug' | 'index' | 'year' | 'category' | 'coverImage' | 'coverAspect' | 'coverObjectClass' | 'macroObjectClass' | 'sketchVariant' | 'featuredOrder'>>
> = {
  umbral: {
    subtitle: 'The exact instant when reality shifts into fantasy.',
    season: 'FINAL PRODUCTION / COLLECTION',
    macroCaption: 'DETAIL 01 — TECHNICAL MESH HEADGEAR & FREE COBALT THREAD',
    macroNote:
      'Cobalt thread entangled across white technical mesh and trimmed with navy rib, creating a continuous graphic weave between body and court architecture.',
    manifesto:
      'The invisible frontier crossed in play, when the ordinary takes on a medieval epic and any object at hand becomes shelter. In this project, that threshold lives inside the garment itself: an active boundary between dressing and undressing, between intimate protection of the body and its unfolding in space.',
    processNote:
      'Each volume deconstructs athletic protection—headgear, padded ear guards, chest shields, and striped socks—reorganizing them into open asymmetries. From there, the construction explores the material tension between woven straps, their deconstruction, and the football jersey, pairing raw disassembled fiber structure with the graphic lightness and athletic imagery of the garment.',
    materials: [
      'Standard & double-faced bonded fabrics',
      'Football jerseys',
      'Woven straps',
      'Plastic thread',
    ],
    techniques: [
      'Heat-fusion print transfer',
      'Deconstruction of woven straps',
      'Deconstructed sportswear',
      'Padded protective volumes',
    ],
    sketchTitle: 'TECHNICAL FLAT — UMBRAL ENSEMBLE 01 (FRONT / BACK)',
    sketchScale: 'SCALE 1:10 / MODULAR ONE SIZE',
    figurinTitle: 'SILHOUETTE ILLUSTRATION — 9-HEAD PROPORTION & LOAD AXIS',
    figurinNote:
      'Study of protective head and shoulder volumes balanced with an asymmetric striped skirt and contrasting leg.',
    measurements: [
      { label: 'ENSEMBLE LENGTH', value: '104 CM' },
      { label: 'SHOULDER SPAN', value: '54 CM' },
      { label: 'MODULAR HEADGEAR', value: '28 CM' },
      { label: 'ASYMMETRIC DROP', value: '36 CM' },
    ],
    credits: 'Design, construction & art direction: Tobías Ambrogio / Umbral Final Production — Buenos Aires 2026',
  },
  movimiento: {
    subtitle: 'Exploration of movement through a textile object.',
    season: 'MORPHOLOGICAL EXPERIMENTATION',
    macroCaption: 'DETAIL 02 — ACID-LIME MESH DISCS & ACCORDION RIBS',
    macroNote:
      'Combination of embedded flexible hoops, translucent lime mesh studded with emerald and cobalt discs, yellow tension rods, and cascading semicircular scales.',
    manifesto:
      'A textile construction exploring its own transformation in relation to the dancing body.',
    processNote:
      'Articulated stretch modules, perimeter hoops, and studded lime mesh reshaping volume with every shift in support.',
    materials: [
      'Emerald & mint stretch knit',
      'Studded acid-lime mesh',
      'Navy stripes & flattened green bottle caps',
    ],
    techniques: [
      'Articulated organic volumetry',
      'Flexible perimeter tensioning',
      'Five-stage unfolding',
    ],
    sketchTitle: 'MORPHOLOGICAL DEVELOPMENT — MOVIMIENTO',
    sketchScale: 'SCALE 1:10 / KINETIC SEQUENCE',
    figurinTitle: 'UNFOLDING STUDY — MOVIMIENTO',
    figurinNote:
      'Continuous transition from coiled ground mass through horizontal expansion to vertical elevation.',
    measurements: [
      { label: 'EXTENDED HEIGHT', value: '142 CM' },
      { label: 'LATERAL SPAN', value: '118 CM' },
      { label: 'RADIAL MODULES', value: '12 PCS' },
      { label: 'MORPHOLOGICAL STATES', value: '05 PHASES' },
    ],
    credits: 'Morphological research, textile object & visual direction: Tobías Ambrogio — Buenos Aires 2024',
  },
  kimono: {
    subtitle: 'Interior / exterior duality, translucent membrane, and three-skin collection',
    season: 'FASHION DESIGN PROJECT II',
    macroCaption: 'DETAIL 03 — GREEN EXTERIOR PRINT & CRIMSON INTERIOR LINING',
    macroNote:
      'Counterpoint between a serene exterior landscape of green terraces and clouds and a deep crimson interior revealed when the garment opens.',
    manifesto:
      'Kimono explores the tension between a serene exterior and a visceral interior: two opposite worlds coexisting inside one reversible envelope.',
    processNote:
      'Patternmaking unfolds across three progressive layers—first, second, and third skin—where piped tailoring, translucent veils, and printed silks open windows inward.',
    materials: [
      'Double-faced sublimated satin',
      'Tailored wool with neon-green piping',
      'Blush silk & translucent membrane',
    ],
    techniques: [
      'Reversible interior / exterior construction',
      'Three-skin layering',
      'Open tailoring with contrast piping',
    ],
    sketchTitle: 'COLLECTION DEVELOPMENT — KIMONO',
    sketchScale: 'SCALE 1:10 / THREE SKINS',
    figurinTitle: 'KIMONO COLLECTION — FIRST, SECOND & THIRD SKIN',
    figurinNote:
      'Chromatic progression of six looks moving from exterior sky blue and botanical green into deep interior crimson.',
    measurements: [
      { label: 'KIMONO LENGTH', value: '132 CM' },
      { label: 'SKIN LAYERS', value: '03 LEVELS' },
      { label: 'ENSEMBLES', value: '06 LOOKS' },
      { label: 'UNIVERSES', value: 'EXT / INT' },
    ],
    credits: 'Design, construction, illustration & art direction: Tobías Ambrogio / Fashion Design II — Buenos Aires 2024',
  },
  'poetica-constructiva': {
    subtitle: 'Insect morphology, motorcycle suit & woodland mimicry',
    season: 'FASHION DESIGN · BIOMORPHOLOGICAL STUDY',
    macroCaption: 'DETAIL 04 — MOSS-GREEN QUILTED CARAPACE & VIOLET LACING',
    macroNote:
      'Insect exoskeleton translated into quilted armor panels, articulated joints, and moto-suit lacing.',
    manifesto:
      'Insect anatomy translated into a motorcycle suit: quilted carapace plates, articulated joints, and tension cords in the forest.',
    processNote:
      'From carapace, wings, and entomological textures to protective garment volume.',
    materials: [
      'Bonded fabric',
      'Micro-tulle',
    ],
    techniques: [
      'Insect ↔ moto-suit morphology',
      'Anatomical quilting',
      'Lateral tension lacing',
    ],
    sketchTitle: 'BIOMORPHOLOGICAL STUDY — POÉTICA CONSTRUCTIVA',
    sketchScale: 'SCALE 1:10 / FIRST & SECOND SKIN',
    figurinTitle: 'COLLECTION — POÉTICA CONSTRUCTIVA',
    figurinNote:
      'Six illustrated ensembles shown in front, 3/4, and back views.',
    measurements: [
      { label: 'SPECIMENS', value: '04 PLATES' },
      { label: 'SKIN LAYERS', value: '02 LEVELS' },
      { label: 'ENSEMBLES', value: '06 LOOKS' },
      { label: 'VIEWS', value: 'FR / 3/4 / BK' },
    ],
    credits: 'Biomorphological research, construction, illustration & art direction: Tobías Ambrogio — Buenos Aires 2024',
  },
  'vestir-portar': {
    subtitle: 'A good rest, the relationship between inhabiting and carrying.',
    season: 'A GOOD REST · PI 4',
    macroCaption: 'DETAIL 05 — TICKING STRIPES, ELASTIC GATHERING & COTTON RIBBONS',
    macroNote:
      'Domestic bedding mechanics—fitted-sheet elastic, tufted mattress loft, and pillowcase ribbon ties—reimagined as wearable shelter.',
    manifesto:
      'A Good Rest translates the soft architecture of the bed—fitted sheets, tufted quilts, pillowcases, and cotton ties—into enveloping garments.',
    processNote:
      'Construction techniques stem directly from bedding: perimeter elastic tension and open panel joining through tied cotton ribbons.',
    materials: [
      'Mattress ticking & gridded cotton',
      'Quilted batting & cotton tape',
      'Translucent poly & elastic',
    ],
    techniques: [
      'Elasticated perimeter gathering',
      'Ribbon-tied panel seams',
      'Tufted soft-volume quilting',
    ],
    sketchTitle: 'BEDDING RESOURCES — A GOOD REST',
    sketchScale: 'SCALE 1:10 / SOFT LAYERS',
    figurinTitle: 'QUILTED VOLUME STUDY',
    figurinNote: 'Layered pillowcases, folded quilts, and cotton ties.',
    measurements: [
      { label: 'RESOURCES', value: '04 PIECES' },
      { label: 'STRIPES', value: '04 MOODS' },
      { label: 'FRAMES', value: '06 PHOTOS' },
      { label: 'STUDIO', value: 'SALTZMAN PI4' },
    ],
    credits: 'FADU, UBA — PI 4 · Cátedra Saltzman — Tobías Ambrogio / Sofía Villegas C. — 2025',
  },
  'dinamica-constructiva': {
    subtitle: 'A house of balloons and a party of bricks — sculptural objects & accessories',
    season: 'CÁTEDRA KWEITEL · FADU',
    macroCaption: 'DETAIL 06 — FLUTED HOLLOW BRICK & TENSIONED LATEX BALLOONS',
    macroNote:
      'Physical encounter between rigid industrial terracotta ceramic and latex balloons.',
    manifesto:
      'A house of balloons and a party of bricks: sculptural accessories born from the encounter between rigid hollow brick and the elastic tension of latex balloons.',
    processNote:
      'Each object rehearses a constructive embrace: latex balloons wrap, clamp, and suspend ceramic fragments until they become wearable on the body.',
    materials: [
      'Fluted hollow terracotta brick',
      'Latex balloons',
      'Galvanized wire',
    ],
    techniques: [
      'Latex balloon tension & lashing',
      'Ceramic cutting & slotting',
      'Wearable sculpture & die-cut artist book',
    ],
    sketchTitle: 'OBJECT SYSTEM — DINÁMICA CONSTRUCTIVA',
    sketchScale: 'SCALE 1:1 / SCULPTURAL ACCESSORIES',
    figurinTitle: 'ARTIST BOOK — 27 SPREADS',
    figurinNote: 'Complete journey from rigid ceramic mass to wearable soft volume.',
    measurements: [
      { label: 'OBJECTS', value: '14 PIECES' },
      { label: 'PLAN VIEW', value: '02 PLATES' },
      { label: 'ON BODY', value: '07 PHOTOS' },
      { label: 'FLIPBOOK', value: '27 SPREADS' },
    ],
    credits: 'Tobías Ezequiel Ambrogio & Juan José Pacaje — UBA FADU · Cátedra Kweitel — 2024',
  },
  'siempre-quise-una-espada': {
    subtitle: 'My backyard, solitary childhood play & a self-made arsenal in adulthood',
    season: 'OBJECT SYSTEM · VALUATION STUDY',
    macroCaption: 'DETAIL 07 — PALM LEAF, UNINFLATED LATEX BALLOON & PERFORATED METAL',
    macroNote:
      'A sculptural object system born from solitary backyard play: lightweight armor, swords and shields built from palm leaf, perforated metal, uninflated latex balloons and tinted silicone.',
    manifesto:
      'I Always Wanted a Sword grows out of my relationship with my backyard: as a child I always felt shy and played alone, inventing fantasy worlds. Returning as an adult, that private game evolves into a self-made arsenal crafted from palm leaves, perforated sheet metal, uninflated latex balloons and tinted silicone.',
    processNote:
      'The sequence traces that evolution—from loose suspended cutouts to the complete modular system and its return onto the body across the backyard grass and concrete wall.',
    materials: [
      'Palm leaf',
      'Uninflated latex balloons',
      'Perforated sheet metal',
      'Tinted silicone',
    ],
    techniques: [
      'Hand-carved & tapered palm leaf',
      'Modular tension assembly with uninflated latex balloons',
      'Hand-formed perforated metal fittings & tinted silicone details',
    ],
    sketchTitle: 'OBJECT SYSTEM — SIEMPRE QUISE UNA ESPADA',
    sketchScale: 'SCALE 1:1 / OBJECTS, SYSTEM & BODY',
    figurinTitle: 'COMPLETE SYSTEM — 10 COMPONENTS',
    figurinNote: 'From childhood backyard fantasy to a self-made arsenal in adulthood.',
    measurements: [
      { label: 'PIECES', value: '09 OBJECTS' },
      { label: 'SYSTEM', value: 'COMPLETE' },
      { label: 'ON BODY', value: '07 PHOTOS' },
      { label: 'MATTER', value: 'PALM LEAF' },
    ],
    credits: 'Object design, fabrication, art direction & photography: Tobías Ambrogio — Buenos Aires 2026',
  },
};

export function normalizeLanguage(value: string | null | undefined): Language {
  return value === 'en' ? 'en' : 'es';
}

export function getCategoryLabel(category: ProjectCategory, lang: Language): string {
  return UI_COPY[lang].projects.filters[category];
}

export function getLocalizedProject(project: Project, lang: Language): Project {
  if (lang === 'es') {
    return project;
  }
  const override = EN_PROJECT_OVERRIDES[project.slug];
  if (!override) {
    return project;
  }
  return {
    ...project,
    ...override,
  };
}

export function getLocalizedProjects(lang: Language): Project[] {
  return PROJECTS.map((project) => getLocalizedProject(project, lang));
}
