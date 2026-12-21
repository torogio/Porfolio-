import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { Language } from '../data/i18n';
import type { ProjectWorldTheme } from '../utils/projectWorlds';
import type { LightboxImageItem } from './LightboxModal';
import { DINAMICA_FLIPBOOK_PAGES } from '../utils/dinamicaData';
import {
  ACCORDION_EAVE_HEIGHT,
  ACCORDION_PEAK_HEIGHT,
  WALKTHROUGH_ENTRY_END,
  clamp01,
  clampLookOffset,
  computeMiteredAccordionRibbon,
  computeScrollWalkthroughCamera,
  scrollProgressToNearestSpreadIndex,
  spreadIndexToScrollProgress,
  type AccordionCreaseVertex,
  type WalkthroughLookOffset,
  type WalkthroughPhase,
} from '../utils/dinamicaWalkthrough';

interface DinamicaWalkthrough3DProps {
  world: ProjectWorldTheme;
  lang: Language;
  onOpenGallery: (items: LightboxImageItem[], startIndex: number) => void;
}

const VIMEO_WALKTHROUGH_ID = '1254719901';

/**
 * Generates a fine subtle matte cardstock grain bump texture.
 */
function createPaperBumpTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 600; i++) {
    const x = (i * 37) % size;
    const y = (i * 71) % size;
    const v = 120 + (i % 16);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/**
 * Builds the precision zero-seam front artwork geometry for one spread
 * (both left and right folded wings sharing exact world-space front vertices
 * along the center peak spine so there is zero white gap or seam bar).
 */
function createSpreadFrontArtworkGeometry(
  leftEave: AccordionCreaseVertex,
  peak: AccordionCreaseVertex,
  rightEave: AccordionCreaseVertex
): THREE.BufferGeometry {
  const geom = new THREE.BufferGeometry();

  // Full-bleed regenerated dinamica_book_01..27.png (1120x820, eaveRatio=1.48/2.66)
  const uPad = 0.004;
  const vPad = 0.004;
  const eaveRatio = ACCORDION_EAVE_HEIGHT / ACCORDION_PEAK_HEIGHT;
  const vEave = vPad + eaveRatio * (1 - 2 * vPad);

  // Compute exact outward unit normals for each flat wing face
  const wingNormal = (a: { x: number; z: number }, b: { x: number; z: number }) => {
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    return { x: -dz / len, z: dx / len };
  };

  const nL = wingNormal(leftEave.front, peak.front);
  const nR = wingNormal(peak.front, rightEave.front);

  // 8 vertices (4 for left wing, 4 for right wing) with flat per-wing normals
  // so lighting breaks crisply across the physical center fold crease!
  const positions = new Float32Array([
    // Left wing (0..3): bottom-left, bottom-peak, top-peak, top-left
    leftEave.front.x, 0, leftEave.front.z,
    peak.front.x, 0, peak.front.z,
    peak.front.x, peak.height, peak.front.z,
    leftEave.front.x, leftEave.height, leftEave.front.z,

    // Right wing (4..7): bottom-peak, bottom-right, top-right, top-peak
    peak.front.x, 0, peak.front.z,
    rightEave.front.x, 0, rightEave.front.z,
    rightEave.front.x, rightEave.height, rightEave.front.z,
    peak.front.x, peak.height, peak.front.z,
  ]);

  const normals = new Float32Array([
    nL.x, 0, nL.z,
    nL.x, 0, nL.z,
    nL.x, 0, nL.z,
    nL.x, 0, nL.z,

    nR.x, 0, nR.z,
    nR.x, 0, nR.z,
    nR.x, 0, nR.z,
    nR.x, 0, nR.z,
  ]);

  const uvs = new Float32Array([
    // Left wing -> u in [uPad, 0.5]
    uPad, vPad,
    0.5, vPad,
    0.5, 1 - vPad,
    uPad, vEave,

    // Right wing -> u in [0.5, 1 - uPad]
    0.5, vPad,
    1 - uPad, vPad,
    1 - uPad, vEave,
    0.5, 1 - vPad,
  ]);

  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex([
    0, 1, 2, 0, 2, 3,
    4, 5, 6, 4, 6, 7,
  ]);

  return geom;
}

/**
 * Builds ONE clean continuous mitered cardstock body (back faces, top pitched-roof
 * cut edges, and start/end book edge caps) for all 27 folded spreads with zero
 * protruding bevels or intersecting fold corners.
 */
function createContinuousCardstockBodyGeometry(
  vertices: AccordionCreaseVertex[]
): {
  backGeo: THREE.BufferGeometry;
  ridgeGeo: THREE.BufferGeometry;
} {
  const backPositions: number[] = [];
  const backNormals: number[] = [];
  const backIndices: number[] = [];

  const ridgePositions: number[] = [];
  const ridgeNormals: number[] = [];
  const ridgeIndices: number[] = [];

  const pushQuad = (
    posArr: number[],
    normArr: number[],
    idxArr: number[],
    p0: [number, number, number],
    p1: [number, number, number],
    p2: [number, number, number],
    p3: [number, number, number]
  ) => {
    const base = posArr.length / 3;
    const ux = p1[0] - p0[0];
    const uy = p1[1] - p0[1];
    const uz = p1[2] - p0[2];
    const vx = p3[0] - p0[0];
    const vy = p3[1] - p0[1];
    const vz = p3[2] - p0[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len;
    ny /= len;
    nz /= len;

    posArr.push(...p0, ...p1, ...p2, ...p3);
    normArr.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
    idxArr.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };

  for (let k = 0; k < vertices.length - 1; k++) {
    const a = vertices[k];
    const b = vertices[k + 1];

    // Back cardstock face (reversed winding so normal faces away from front viewer)
    pushQuad(
      backPositions,
      backNormals,
      backIndices,
      [b.back.x, 0, b.back.z],
      [a.back.x, 0, a.back.z],
      [a.back.x, a.height, a.back.z],
      [b.back.x, b.height, b.back.z]
    );

    // Crisp cut cardstock top pitched-roof ridge strip
    pushQuad(
      ridgePositions,
      ridgeNormals,
      ridgeIndices,
      [a.front.x, a.height, a.front.z],
      [b.front.x, b.height, b.front.z],
      [b.back.x, b.height, b.back.z],
      [a.back.x, a.height, a.back.z]
    );
  }

  // Left start end-cap & right end-cap
  const first = vertices[0];
  pushQuad(
    ridgePositions,
    ridgeNormals,
    ridgeIndices,
    [first.back.x, 0, first.back.z],
    [first.front.x, 0, first.front.z],
    [first.front.x, first.height, first.front.z],
    [first.back.x, first.height, first.back.z]
  );

  const last = vertices[vertices.length - 1];
  pushQuad(
    ridgePositions,
    ridgeNormals,
    ridgeIndices,
    [last.front.x, 0, last.front.z],
    [last.back.x, 0, last.back.z],
    [last.back.x, last.height, last.back.z],
    [last.front.x, last.height, last.front.z]
  );

  const backGeo = new THREE.BufferGeometry();
  backGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(backPositions, 3)
  );
  backGeo.setAttribute(
    'normal',
    new THREE.Float32BufferAttribute(backNormals, 3)
  );
  backGeo.setIndex(backIndices);

  const ridgeGeo = new THREE.BufferGeometry();
  ridgeGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(ridgePositions, 3)
  );
  ridgeGeo.setAttribute(
    'normal',
    new THREE.Float32BufferAttribute(ridgeNormals, 3)
  );
  ridgeGeo.setIndex(ridgeIndices);

  return { backGeo, ridgeGeo };
}

/**
 * Generates a soft feathered linear gradient texture for the continuous zig-zag
 * architectural contact shadow ribbon tracing the exact footprint of the standing book.
 */
function createShadowRibbonTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 8;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  // v=0 (outer edge) -> transparent, v=0.55 (book base) -> soft warm umber shadow, v=1 (rear sun-cast edge) -> transparent
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0.0, 'rgba(38, 18, 8, 0.0)');
  grad.addColorStop(0.28, 'rgba(38, 18, 8, 0.06)');
  grad.addColorStop(0.46, 'rgba(38, 18, 8, 0.24)');
  grad.addColorStop(0.54, 'rgba(38, 18, 8, 0.24)');
  grad.addColorStop(0.75, 'rgba(38, 18, 8, 0.08)');
  grad.addColorStop(1.0, 'rgba(38, 18, 8, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 8, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Builds a smooth ground contact-shadow ribbon strictly following the zig-zag
 * footprint of all 55 accordion vertices at y = 0.005 (zero Z-fighting, zero stripes).
 */
function createContinuousShadowRibbonGeometry(
  vertices: AccordionCreaseVertex[]
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const y = 0.005;
  const frontReach = 0.46;
  const backReach = 0.68;

  for (let k = 0; k < vertices.length; k++) {
    const v = vertices[k];
    const nx = v.normal.x;
    const nz = v.normal.z;
    const u = k / Math.max(1, vertices.length - 1);

    // 3 rows across the footprint: front skirt -> exact base center -> rear sun shadow skirt
    positions.push(
      v.front.x + nx * frontReach, y, v.front.z + nz * frontReach,
      (v.front.x + v.back.x) * 0.5, y, (v.front.z + v.back.z) * 0.5,
      v.back.x - nx * backReach, y, v.back.z - nz * backReach
    );
    uvs.push(u, 0, u, 0.5, u, 1);

    if (k < vertices.length - 1) {
      const a = k * 3;
      const b = (k + 1) * 3;
      // Front skirt quad
      indices.push(a, b, b + 1, a, b + 1, a + 1);
      // Rear skirt quad
      indices.push(a + 1, b + 1, b + 2, a + 1, b + 2, a + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a composite 5-part sculptural tabletop paperweight (fluted terracotta brick
 * block + glossy inflated latex balloon spheres + thin steel tension wire).
 */
function createBrickBalloonSculpture(
  balloonHex: number,
  secondaryHex: number,
  castShadow: boolean
): THREE.Group {
  const group = new THREE.Group();

  const brickMat = new THREE.MeshStandardMaterial({
    color: 0xb6542b,
    roughness: 0.9,
    metalness: 0.02,
  });
  const latexMat = new THREE.MeshStandardMaterial({
    color: balloonHex,
    roughness: 0.16,
    metalness: 0.04,
  });
  const accentLatexMat = new THREE.MeshStandardMaterial({
    color: secondaryHex,
    roughness: 0.18,
    metalness: 0.04,
  });
  const wireMat = new THREE.MeshStandardMaterial({
    color: 0x6f757c,
    roughness: 0.32,
    metalness: 0.72,
  });

  // Soft radial disc beneath miniature
  const discCanvas = document.createElement('canvas');
  discCanvas.width = 64;
  discCanvas.height = 64;
  const ctx = discCanvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
  grad.addColorStop(0, 'rgba(38, 18, 8, 0.30)');
  grad.addColorStop(1, 'rgba(38, 18, 8, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const discTex = new THREE.CanvasTexture(discCanvas);

  const shadowMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 20),
    new THREE.MeshBasicMaterial({
      map: discTex,
      transparent: true,
      depthWrite: false,
    })
  );
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = 0.006;
  group.add(shadowMesh);

  for (let i = -1; i <= 1; i++) {
    const tooth = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.15, 0.22),
      brickMat
    );
    tooth.position.set(i * 0.15, 0.075, 0);
    tooth.castShadow = castShadow;
    tooth.receiveShadow = true;
    group.add(tooth);
  }

  const lobeLeft = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 22, 18),
    latexMat
  );
  lobeLeft.scale.set(1.04, 0.92, 0.94);
  lobeLeft.position.set(-0.13, 0.24, 0.02);
  lobeLeft.castShadow = castShadow;
  group.add(lobeLeft);

  const lobeRight = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 22, 18),
    latexMat
  );
  lobeRight.scale.set(1.0, 0.95, 0.92);
  lobeRight.position.set(0.13, 0.23, -0.02);
  lobeRight.castShadow = castShadow;
  group.add(lobeRight);

  const bud = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 18, 14),
    accentLatexMat
  );
  bud.position.set(0, 0.12, 0.16);
  bud.castShadow = castShadow;
  group.add(bud);

  const wire = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.008, 8, 24),
    wireMat
  );
  wire.rotation.y = Math.PI / 2;
  wire.position.set(0, 0.1, 0);
  group.add(wire);

  return group;
}

/**
 * Stage 4 of Dinámica Constructiva:
 * Scroll-choreographed interactive Three.js 3D experience of the 27-spread
 * standing accordion house-shaped artist book ("Una casa de globos y una fiesta
 * de ladrillos").
 *
 * Opens from an elevated bird's-eye view of the unfolded book deployed across
 * the studio surface; scrolling down swoops smoothly into tabletop eye-level
 * and walks through all 27 folded house spreads.
 */
export function DinamicaWalkthrough3D({
  world,
  lang,
  onOpenGallery,
}: DinamicaWalkthrough3DProps) {
  const totalSpreads = DINAMICA_FLIPBOOK_PAGES.length;

  const [scrollProgress, setScrollProgress] = useState(0);
  const [phase, setPhase] = useState<WalkthroughPhase>('aerial');
  const [activeSpreadIndex, setActiveSpreadIndex] = useState(0);
  const [expandedSpreadIndex, setExpandedSpreadIndex] = useState<number | null>(
    null
  );
  const [autoWalk, setAutoWalk] = useState(false);
  const [showVimeoModal, setShowVimeoModal] = useState(false);
  const [loadedTexturesCount, setLoadedTexturesCount] = useState(0);

  const trackRef = useRef<HTMLElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  // Imperative bridge refs so React HUD updates never tear down the WebGL context
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const autoWalkRef = useRef(false);
  const targetLookRef = useRef<WalkthroughLookOffset>({ yaw: 0, pitch: 0 });
  const currentLookRef = useRef<WalkthroughLookOffset>({ yaw: 0, pitch: 0 });
  const requestRenderRef = useRef<() => void>(() => {});
  const onOpenGalleryRef = useRef(onOpenGallery);
  onOpenGalleryRef.current = onOpenGallery;
  const expandedSpreadIndexRef = useRef<number | null>(null);
  expandedSpreadIndexRef.current = expandedSpreadIndex;

  const lightboxItems: LightboxImageItem[] = DINAMICA_FLIPBOOK_PAGES.map(
    (page) => ({
      src: page.src,
      alt: page.alt[lang],
      caption: `${String(page.pageNumber).padStart(2, '0')}/${totalSpreads} — ${page.label[lang]}`,
    })
  );

  /**
   * Scrolls the browser smoothly (or instantly) to a normalized progress [0, 1]
   * along the sticky 3D walkthrough track so scroll position and camera stay synced.
   */
  const scrollToTrackProgress = useCallback(
    (nextProgress: number, behavior: ScrollBehavior = 'smooth') => {
      const clamped = clamp01(nextProgress);
      const track = trackRef.current;
      targetProgressRef.current = clamped;
      targetLookRef.current = { yaw: 0, pitch: 0 };
      setScrollProgress(clamped);
      const nextCam = computeScrollWalkthroughCamera(
        clamped,
        { yaw: 0, pitch: 0 },
        totalSpreads
      );
      setPhase(nextCam.phase);
      setActiveSpreadIndex(nextCam.nearestSpreadIndex);
      requestRenderRef.current();

      if (track) {
        const rect = track.getBoundingClientRect();
        const trackTop = window.scrollY + rect.top;
        const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
        const targetY = trackTop + clamped * maxScroll;
        window.scrollTo({ top: targetY, behavior });
      }
    },
    [totalSpreads]
  );

  const jumpToSpread = useCallback(
    (index: number, keepSidePanelSynced = true) => {
      autoWalkRef.current = false;
      setAutoWalk(false);
      const clamped = Math.max(0, Math.min(totalSpreads - 1, index));
      if (keepSidePanelSynced && expandedSpreadIndexRef.current !== null) {
        setExpandedSpreadIndex(clamped);
      }
      scrollToTrackProgress(
        spreadIndexToScrollProgress(clamped, totalSpreads),
        'smooth'
      );
    },
    [scrollToTrackProgress, totalSpreads]
  );

  const stepSpread = useCallback(
    (delta: number) => {
      autoWalkRef.current = false;
      setAutoWalk(false);
      if (targetProgressRef.current < WALKTHROUGH_ENTRY_END && delta > 0) {
        jumpToSpread(0);
        return;
      }
      const current = scrollProgressToNearestSpreadIndex(
        targetProgressRef.current,
        totalSpreads
      );
      jumpToSpread(current + delta);
    },
    [jumpToSpread, totalSpreads]
  );

  const handleSliderChange = (nextProgress: number) => {
    autoWalkRef.current = false;
    setAutoWalk(false);
    scrollToTrackProgress(nextProgress, 'auto');
  };

  const toggleAutoWalk = () => {
    setAutoWalk((prev) => {
      const next = !prev;
      if (next && targetProgressRef.current >= 0.985) {
        scrollToTrackProgress(0, 'auto');
      }
      autoWalkRef.current = next;
      requestRenderRef.current();
      return next;
    });
  };

  const toggleAerialOrWalk = () => {
    autoWalkRef.current = false;
    setAutoWalk(false);
    if (phase === 'aerial') {
      scrollToTrackProgress(WALKTHROUGH_ENTRY_END, 'smooth');
    } else {
      scrollToTrackProgress(0, 'smooth');
    }
  };

  // Sync sticky scroll track -> 3D camera target progress
  useEffect(() => {
    const syncScroll = () => {
      const track = trackRef.current;
      if (!track || autoWalkRef.current) return;
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const scrolledInside = -rect.top;
      const p = clamp01(scrolledInside / maxScroll);
      if (Math.abs(p - targetProgressRef.current) > 0.0006) {
        targetProgressRef.current = p;
        requestRenderRef.current();
      }
    };

    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    window.addEventListener('resize', syncScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', syncScroll);
    };
  }, []);

  // Mount Three.js scene strictly ONCE (empty dependency array)
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const width = Math.max(1, mount.clientWidth);
    const height = Math.max(1, mount.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;

    // Detect software WebGL (SwiftShader / llvmpipe / headless Chromium)
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const gpuStr = dbg
      ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
      : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|Software/i.test(gpuStr);

    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    // Seamless warm gallery studio cyclorama (zero harsh wall seams, zero banding!)
    const studioBgHex = 0xf2ece3;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(studioBgHex);
    scene.fog = new THREE.FogExp2(studioBgHex, 0.0155);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.08, 120);

    // Subtle Studio PBR environment for glossy balloons & satin edges without washing out print
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.45;

    // Balanced warm sunlight key + cool gallery skylight fill
    const hemiLight = new THREE.HemisphereLight(0xf2f6fc, 0xd8c6b2, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e4, 1.45);
    keyLight.position.set(10, 14, 11);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 42;
      keyLight.shadow.camera.left = -14;
      keyLight.shadow.camera.right = 14;
      keyLight.shadow.camera.top = 10;
      keyLight.shadow.camera.bottom = -10;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);
    scene.add(keyLight.target);

    const fillLight = new THREE.DirectionalLight(0xffe9d6, 0.42);
    fillLight.position.set(-12, 7, 8);
    scene.add(fillLight);

    // Track disposable GPU resources for spotless cleanup on unmount
    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    const paperBumpMap = createPaperBumpTexture();
    const shadowRibbonTex = createShadowRibbonTexture();
    texturesToDispose.push(paperBumpMap, shadowRibbonTex);

    const maxAnisotropy = isSoftwareGl
      ? 1
      : Math.min(8, renderer.capabilities.getMaxAnisotropy());

    // --- 1. Build Exact Mitered 27-Spread Accordion Ribbon Geometry ---
    const { vertices, spreads } = computeMiteredAccordionRibbon(totalSpreads);
    const ribbonStartX = vertices[0].front.x;
    const ribbonEndX = vertices[vertices.length - 1].front.x;
    const ribbonCenterX = (ribbonStartX + ribbonEndX) * 0.5;

    // Seamless matte gallery studio drafting floor (ZERO tiled texture banding!)
    const floorGeo = new THREE.PlaneGeometry(180, 140);
    const floorMat = new THREE.MeshStandardMaterial({
      color: studioBgHex,
      roughness: 0.96,
      metalness: 0.0,
      envMapIntensity: 0.15,
    });
    const studioFloor = new THREE.Mesh(floorGeo, floorMat);
    studioFloor.rotation.x = -Math.PI / 2;
    studioFloor.position.set(ribbonCenterX, 0, 0);
    studioFloor.receiveShadow = true;
    scene.add(studioFloor);
    geometriesToDispose.push(floorGeo);
    materialsToDispose.push(floorMat);

    // Continuous architectural contact shadow ribbon tracing the exact zig-zag footprint
    const shadowRibbonGeo = createContinuousShadowRibbonGeometry(vertices);
    const shadowRibbonMat = new THREE.MeshBasicMaterial({
      map: shadowRibbonTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowRibbonMesh = new THREE.Mesh(shadowRibbonGeo, shadowRibbonMat);
    scene.add(shadowRibbonMesh);
    geometriesToDispose.push(shadowRibbonGeo);
    materialsToDispose.push(shadowRibbonMat);

    // --- 2. Continuous Mitered Cardstock Back & Top Roof Cut Edges (Zero Seams!) ---
    const { backGeo, ridgeGeo } = createContinuousCardstockBodyGeometry(vertices);
    const backCardstockMat = new THREE.MeshStandardMaterial({
      color: 0xefe7dc,
      bumpMap: paperBumpMap,
      bumpScale: 0.003,
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.2,
    });
    const ridgeCardstockMat = new THREE.MeshStandardMaterial({
      color: 0xfbf7f2,
      roughness: 0.86,
      metalness: 0.0,
      envMapIntensity: 0.25,
    });
    const backBodyMesh = new THREE.Mesh(backGeo, backCardstockMat);
    backBodyMesh.castShadow = !isSoftwareGl;
    backBodyMesh.receiveShadow = true;
    scene.add(backBodyMesh);

    const ridgeBodyMesh = new THREE.Mesh(ridgeGeo, ridgeCardstockMat);
    ridgeBodyMesh.castShadow = !isSoftwareGl;
    ridgeBodyMesh.receiveShadow = true;
    scene.add(ridgeBodyMesh);

    geometriesToDispose.push(backGeo, ridgeGeo);
    materialsToDispose.push(backCardstockMat, ridgeCardstockMat);

    // --- 3. Front Printed Artwork Meshes for All 27 Folded House Spreads ---
    const textureLoader = new THREE.TextureLoader();
    const spreadMaterials: THREE.MeshStandardMaterial[] = [];
    const clickableMeshes: THREE.Mesh[] = [];

    const fallbackTints = [
      0xa9e050, 0xf27ca4, 0x8ea9d2, 0x3b3d9c, 0xf4df56, 0xd8a8e3,
    ];

    spreads.forEach((spread, idx) => {
      const artGeo = createSpreadFrontArtworkGeometry(
        spread.leftEave,
        spread.peak,
        spread.rightEave
      );
      // Matte museum-grade printed cardstock — zero white specular glare!
      const artMat = new THREE.MeshStandardMaterial({
        color: fallbackTints[idx % fallbackTints.length],
        bumpMap: paperBumpMap,
        bumpScale: 0.002,
        roughness: 0.91,
        metalness: 0.0,
        envMapIntensity: 0.18,
      });
      const artMesh = new THREE.Mesh(artGeo, artMat);
      artMesh.castShadow = !isSoftwareGl;
      artMesh.receiveShadow = true;
      artMesh.userData.spreadIndex = idx;
      scene.add(artMesh);

      spreadMaterials.push(artMat);
      clickableMeshes.push(artMesh);
      geometriesToDispose.push(artGeo);
      materialsToDispose.push(artMat);
    });

    // --- 4. Subtle Composite Tabletop Brick-and-Balloon Sculptural Anchors ---
    const propStart = createBrickBalloonSculpture(
      0xf58ab4,
      0xf2de38,
      !isSoftwareGl
    );
    propStart.position.set(ribbonStartX - 1.25, 0, 1.35);
    propStart.rotation.y = 0.5;
    scene.add(propStart);

    const propMid = createBrickBalloonSculpture(
      0x6bdc4f,
      0xf58ab4,
      !isSoftwareGl
    );
    propMid.position.set(
      spreads[13].peak.front.x,
      0,
      spreads[13].peak.front.z - 2.35
    );
    propMid.rotation.y = -0.35;
    scene.add(propMid);

    const propEnd = createBrickBalloonSculpture(
      0xf2de38,
      0x49b8e6,
      !isSoftwareGl
    );
    propEnd.position.set(ribbonEndX + 1.25, 0, 0.95);
    propEnd.rotation.y = -0.55;
    scene.add(propEnd);

    // --- 5. Camera & On-Demand / Software-WebGL-Paced Render Loop ---
    const initialState = computeScrollWalkthroughCamera(
      targetProgressRef.current,
      currentLookRef.current,
      totalSpreads
    );
    const camPos = new THREE.Vector3(
      initialState.position.x,
      initialState.position.y,
      initialState.position.z
    );
    const camTarget = new THREE.Vector3(
      initialState.target.x,
      initialState.target.y,
      initialState.target.z
    );
    const desiredPos = new THREE.Vector3();
    const desiredTarget = new THREE.Vector3();

    camera.position.copy(camPos);
    camera.lookAt(camTarget);
    camera.fov = initialState.fov;
    camera.updateProjectionMatrix();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let rafId = 0;
    let timeoutId = 0;
    let loopRunning = false;
    let lastFrameTime = performance.now();
    let lastHudSyncTime = 0;

    const scheduleNextTick = () => {
      if (disposed) return;
      if (isSoftwareGl) {
        timeoutId = window.setTimeout(tick, 45);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleRender = () => {
      if (disposed || loopRunning) return;
      loopRunning = true;
      lastFrameTime = performance.now();
      scheduleNextTick();
    };
    requestRenderRef.current = scheduleRender;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      let hasActiveInput = false;
      if (autoWalkRef.current) {
        const autoSpeed = 0.022;
        const nextP = targetProgressRef.current + dt * autoSpeed;
        if (nextP >= 1) {
          targetProgressRef.current = 1;
          autoWalkRef.current = false;
          setAutoWalk(false);
        } else {
          targetProgressRef.current = nextP;
          hasActiveInput = true;
        }
        // Keep browser scroll bar synchronized during auto-walk
        const track = trackRef.current;
        if (track) {
          const rect = track.getBoundingClientRect();
          const trackTop = window.scrollY + rect.top;
          const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
          window.scrollTo({
            top: trackTop + targetProgressRef.current * maxScroll,
            behavior: 'auto',
          });
        }
      }

      const alpha = isSoftwareGl ? 0.54 : 1 - Math.exp(-8.0 * dt);
      currentProgressRef.current +=
        (targetProgressRef.current - currentProgressRef.current) * alpha;
      currentLookRef.current = {
        yaw:
          currentLookRef.current.yaw +
          (targetLookRef.current.yaw - currentLookRef.current.yaw) * alpha,
        pitch:
          currentLookRef.current.pitch +
          (targetLookRef.current.pitch - currentLookRef.current.pitch) * alpha,
      };

      const desired = computeScrollWalkthroughCamera(
        currentProgressRef.current,
        currentLookRef.current,
        totalSpreads
      );
      desiredPos.set(desired.position.x, desired.position.y, desired.position.z);
      desiredTarget.set(desired.target.x, desired.target.y, desired.target.z);

      camPos.lerp(desiredPos, alpha);
      camTarget.lerp(desiredTarget, alpha);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);

      if (Math.abs(camera.fov - desired.fov) > 0.02) {
        camera.fov += (desired.fov - camera.fov) * alpha;
        camera.updateProjectionMatrix();
      }

      if (!isSoftwareGl) {
        keyLight.position.set(camTarget.x + 6, 14, camTarget.z + 9);
        keyLight.target.position.set(camTarget.x, 0.4, camTarget.z);
        keyLight.target.updateMatrixWorld();
      }

      renderer.render(scene, camera);

      if (now - lastHudSyncTime > 90) {
        lastHudSyncTime = now;
        setPhase((prev) => (prev === desired.phase ? prev : desired.phase));
        setActiveSpreadIndex((prev) =>
          prev === desired.nearestSpreadIndex ? prev : desired.nearestSpreadIndex
        );
        setScrollProgress((prev) =>
          Math.abs(prev - currentProgressRef.current) > 0.002
            ? currentProgressRef.current
            : prev
        );
      }

      const posEps = isSoftwareGl ? 0.025 : 0.002;
      const progEps = isSoftwareGl ? 0.0025 : 0.0004;
      const settled =
        !hasActiveInput &&
        !autoWalkRef.current &&
        Math.abs(targetProgressRef.current - currentProgressRef.current) <
          progEps &&
        camPos.distanceTo(desiredPos) < posEps &&
        camTarget.distanceTo(desiredTarget) < posEps &&
        Math.abs(camera.fov - desired.fov) < 0.08;

      if (settled) {
        currentProgressRef.current = targetProgressRef.current;
        const exact = computeScrollWalkthroughCamera(
          currentProgressRef.current,
          currentLookRef.current,
          totalSpreads
        );
        camPos.set(exact.position.x, exact.position.y, exact.position.z);
        camTarget.set(exact.target.x, exact.target.y, exact.target.z);
        camera.position.copy(camPos);
        camera.lookAt(camTarget);
        camera.fov = exact.fov;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
        loopRunning = false;
        setPhase(exact.phase);
        setActiveSpreadIndex(exact.nearestSpreadIndex);
        setScrollProgress(currentProgressRef.current);
      } else {
        scheduleNextTick();
      }
    };

    // Progressive loading of all 27 spread PNGs
    let loadedCount = 0;
    DINAMICA_FLIPBOOK_PAGES.forEach((page, idx) => {
      textureLoader.load(page.src, (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAnisotropy;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;

        const mat = spreadMaterials[idx];
        mat.color.setHex(0xffffff);
        mat.map = tex;
        mat.needsUpdate = true;
        texturesToDispose.push(tex);

        loadedCount += 1;
        setLoadedTexturesCount(loadedCount);
        scheduleRender();
      });
    });

    scheduleRender();

    // --- 6. Pointer Drag-to-Look & Click-to-Focus Spread ---
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let dragState: {
      pointerId: number;
      startX: number;
      startY: number;
      originLook: WalkthroughLookOffset;
      moved: boolean;
    } | null = null;

    const canvas = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragState = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        originLook: { ...targetLookRef.current },
        moved: false,
      };
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragState || dragState.pointerId !== e.pointerId) return;
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      if (!dragState.moved && Math.hypot(dx, dy) >= 5) {
        dragState.moved = true;
      }
      if (dragState.moved) {
        targetLookRef.current = clampLookOffset({
          yaw: dragState.originLook.yaw - dx * 0.0042,
          pitch: dragState.originLook.pitch + dy * 0.0024,
        });
        scheduleRender();
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragState || dragState.pointerId !== e.pointerId) return;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      const wasClick = !dragState.moved;
      dragState = null;
      canvas.style.cursor = 'grab';

      if (wasClick) {
        const rect = canvas.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const hitObj = hits[0].object;
          const hitIdx = hitObj.userData.spreadIndex;
          if (typeof hitIdx === 'number') {
            autoWalkRef.current = false;
            setAutoWalk(false);
            setActiveSpreadIndex(hitIdx);
            setExpandedSpreadIndex(hitIdx);

            const p = spreadIndexToScrollProgress(hitIdx, totalSpreads);
            targetProgressRef.current = p;
            targetLookRef.current = { yaw: 0, pitch: 0 };
            const track = trackRef.current;
            if (track) {
              const tRect = track.getBoundingClientRect();
              const trackTop = window.scrollY + tRect.top;
              const maxScroll = Math.max(
                1,
                track.offsetHeight - window.innerHeight
              );
              window.scrollTo({
                top: trackTop + p * maxScroll,
                behavior: 'smooth',
              });
            }
            scheduleRender();
          }
        }
      }
    };

    const isTrackActive = () => {
      const el = trackRef.current;
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.top <= window.innerHeight * 0.45 && r.bottom >= window.innerHeight * 0.55;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!isTrackActive()) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.code === 'Escape' && expandedSpreadIndexRef.current !== null) {
        e.preventDefault();
        setExpandedSpreadIndex(null);
        return;
      }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        const cur = scrollProgressToNearestSpreadIndex(
          targetProgressRef.current,
          totalSpreads
        );
        const nextIdx =
          targetProgressRef.current < WALKTHROUGH_ENTRY_END
            ? 0
            : Math.min(totalSpreads - 1, cur + 1);
        if (expandedSpreadIndexRef.current !== null) {
          setExpandedSpreadIndex(nextIdx);
        }
        const p = spreadIndexToScrollProgress(nextIdx, totalSpreads);
        targetProgressRef.current = p;
        const track = trackRef.current;
        if (track) {
          const tRect = track.getBoundingClientRect();
          const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
          window.scrollTo({
            top: window.scrollY + tRect.top + p * maxScroll,
            behavior: 'smooth',
          });
        }
        scheduleRender();
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        const cur = scrollProgressToNearestSpreadIndex(
          targetProgressRef.current,
          totalSpreads
        );
        const prevIdx = Math.max(0, cur - 1);
        if (expandedSpreadIndexRef.current !== null) {
          setExpandedSpreadIndex(prevIdx);
        }
        const p =
          cur === 0
            ? 0
            : spreadIndexToScrollProgress(prevIdx, totalSpreads);
        targetProgressRef.current = p;
        const track = trackRef.current;
        if (track) {
          const tRect = track.getBoundingClientRect();
          const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
          window.scrollTo({
            top: window.scrollY + tRect.top + p * maxScroll,
            behavior: 'smooth',
          });
        }
        scheduleRender();
      }
    };

    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('keydown', onKeyDown);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(1, Math.floor(entry.contentRect.width));
      const h = Math.max(1, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      scheduleRender();
    });
    resizeObserver.observe(mount);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      texturesToDispose.forEach((t) => t.dispose());
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [totalSpreads]);

  const activeSpread = DINAMICA_FLIPBOOK_PAGES[activeSpreadIndex];
  const expandedSpread =
    expandedSpreadIndex !== null
      ? DINAMICA_FLIPBOOK_PAGES[expandedSpreadIndex]
      : null;
  const paddedSpread = String(activeSpread.pageNumber).padStart(2, '0');
  const isAerial = phase === 'aerial';

  return (
    <section
      ref={trackRef}
      data-testid="dinamica-walkthrough-3d"
      data-phase={phase}
      data-spread-index={activeSpreadIndex}
      data-expanded-spread={expandedSpreadIndex ?? ''}
      data-scroll-progress={scrollProgress.toFixed(3)}
      aria-label={
        lang === 'es'
          ? 'Recorrido 3D — Libro acordeón Dinámica Constructiva'
          : '3D Walkthrough — Dinámica Constructiva Accordion Artist Book'
      }
      className="relative -mx-5 mt-10 h-[480vh] sm:-mx-8 sm:mt-16 lg:-mx-10"
    >
      {/* Sticky Full-Viewport 3D Gallery Stage — scrolls seamlessly from overhead deployed view INTO the walkthrough */}
      <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] w-full flex-col px-5 py-4 sm:px-8 sm:py-5 lg:px-10">
        <div className="mx-auto flex h-full w-full max-w-[1320px] flex-col">
          {/* Minimal Editorial Header Bar */}
          <div className="mb-3 flex flex-wrap items-end justify-between gap-4 border-b border-[#E3CFC0] pb-3 text-[#221108]">
            <div>
              <p
                style={{ color: world.accentText }}
                className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
              >
                {lang === 'es'
                  ? '05 · RECORRIDO 3D · LIBRO ACORDEÓN'
                  : '05 · 3D WALKTHROUGH · ACCORDION BOOK'}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-[0.95] tracking-tight sm:text-4xl">
                {lang === 'es'
                  ? 'Una casa de globos y una fiesta de ladrillos'
                  : 'A House of Balloons & A Party of Bricks'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowVimeoModal(true)}
              data-cursor-color={world.secondaryAccent}
              className="inline-flex min-h-[34px] items-center gap-2 border border-[#D8BFA9] bg-[#FFFFFF] px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#221108] transition-colors hover:bg-[#F5E7DA] whitespace-nowrap"
            >
              <span>
                {lang === 'es' ? 'VIDEO ORIGINAL ↗' : 'ORIGINAL FILM ↗'}
              </span>
            </button>
          </div>

          {/* Immersive 3D Viewport filling remaining height cleanly */}
          <div className="relative min-h-0 flex-1 overflow-hidden border border-[#E2D2C3] bg-[#F2ECE3] shadow-[0_24px_56px_-30px_rgba(38,16,6,0.22)]">
            {/* Dedicated Empty WebGL Canvas Mount */}
            <div
              ref={canvasMountRef}
              data-testid="dinamica-walkthrough-canvas-mount"
              className="absolute inset-0"
            />

            {/* Top-left Minimal Readout (solid warm cream, NO backdrop-filter) */}
            <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2.5 border border-[#DEC9B7] bg-[#FFFBF6]/96 px-3 py-1.5 text-[#221108] shadow-sm">
              <span
                style={{ color: world.accentText }}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] tabular-nums"
              >
                {isAerial
                  ? lang === 'es'
                    ? 'DESPLIEGUE'
                    : 'OVERHEAD'
                  : `${paddedSpread} / ${totalSpreads}`}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-[#DEC9B7]" />
              <span className="hidden max-w-[300px] truncate font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4C3121] sm:inline">
                {isAerial
                  ? lang === 'es'
                    ? 'BAJÁ PARA ENTRAR AL RECORRIDO ↓'
                    : 'SCROLL DOWN TO ENTER ↓'
                  : activeSpread.label[lang]}
              </span>
              {loadedTexturesCount < totalSpreads && (
                <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#8A6752] tabular-nums">
                  · {loadedTexturesCount}/{totalSpreads}
                </span>
              )}
            </div>

            {/* Click-to-Open Compact Side Panel with Expanded Spread (solid warm cream, NO backdrop-filter) */}
            {expandedSpread && expandedSpreadIndex !== null && (
              <aside
                data-testid="walkthrough-side-panel"
                aria-label={
                  lang === 'es'
                    ? `Página ${expandedSpread.pageNumber} ampliada`
                    : `Expanded spread ${expandedSpread.pageNumber}`
                }
                className="absolute bottom-16 right-3 top-3 z-20 flex w-[calc(100%-1.5rem)] max-w-[390px] flex-col border border-[#DEC9B7] bg-[#FFFBF6] text-[#221108] shadow-[0_20px_48px_-16px_rgba(32,12,4,0.32)] sm:bottom-20 sm:right-4 sm:top-4 sm:w-[370px] lg:w-[410px]"
              >
                {/* Side Panel Header */}
                <div className="flex items-center justify-between gap-3 border-b border-[#E8D8C8] px-4 py-3">
                  <div className="min-w-0">
                    <p
                      style={{ color: world.accentText }}
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] tabular-nums"
                    >
                      {lang === 'es' ? 'PLIEGO' : 'SPREAD'}{' '}
                      {String(expandedSpread.pageNumber).padStart(2, '0')} /{' '}
                      {totalSpreads}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[#4C3121]">
                      {expandedSpread.label[lang]}
                    </p>
                  </div>
                  <button
                    type="button"
                    data-testid="walkthrough-side-close"
                    onClick={() => setExpandedSpreadIndex(null)}
                    aria-label={
                      lang === 'es'
                        ? 'Cerrar vista ampliada'
                        : 'Close expanded view'
                    }
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DEC9B7] bg-[#FFFFFF] font-mono text-xs font-bold text-[#221108] transition-colors hover:bg-[#F5E7DA]"
                  >
                    ✕
                  </button>
                </div>

                {/* Expanded House-Shaped Spread Artwork */}
                <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-[#F4EDE3] p-4 sm:p-5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenGallery(lightboxItems, expandedSpreadIndex)
                    }
                    aria-label={
                      lang === 'es'
                        ? 'Abrir en pantalla completa'
                        : 'Open fullscreen'
                    }
                    className="group relative flex max-h-full w-full items-center justify-center focus:outline-none"
                  >
                    <img
                      src={expandedSpread.src}
                      alt={expandedSpread.alt[lang]}
                      className="max-h-[340px] w-full object-contain drop-shadow-[0_14px_24px_rgba(38,18,8,0.18)] transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                </div>

                {/* Side Panel Footer: Prev / Fullscreen / Next */}
                <div className="flex items-center justify-between gap-2 border-t border-[#E8D8C8] px-3.5 py-2.5">
                  <button
                    type="button"
                    data-testid="walkthrough-side-prev"
                    onClick={() =>
                      jumpToSpread(Math.max(0, expandedSpreadIndex - 1))
                    }
                    disabled={expandedSpreadIndex === 0}
                    className="inline-flex min-h-[30px] items-center border border-[#DEC9B7] bg-[#FFFFFF] px-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#221108] transition-colors hover:bg-[#F5E7DA] disabled:opacity-35"
                  >
                    ◀
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenGallery(lightboxItems, expandedSpreadIndex)
                    }
                    className="inline-flex min-h-[30px] items-center px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[#6B4834] transition-colors hover:text-[#221108]"
                  >
                    {lang === 'es' ? 'PANTALLA COMPLETA ↗' : 'FULLSCREEN ↗'}
                  </button>

                  <button
                    type="button"
                    data-testid="walkthrough-side-next"
                    onClick={() =>
                      jumpToSpread(
                        Math.min(totalSpreads - 1, expandedSpreadIndex + 1)
                      )
                    }
                    disabled={expandedSpreadIndex === totalSpreads - 1}
                    className="inline-flex min-h-[30px] items-center border border-[#DEC9B7] bg-[#FFFFFF] px-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#221108] transition-colors hover:bg-[#F5E7DA] disabled:opacity-35"
                  >
                    ▶
                  </button>
                </div>
              </aside>
            )}

            {/* Simplified Single-Row Floating Bottom Control Bar (NO backdrop-filter over WebGL) */}
            <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex justify-center sm:bottom-4">
              <div className="pointer-events-auto flex w-full max-w-[560px] items-center gap-2 border border-[#DEC9B7] bg-[#FFFBF6]/96 px-3 py-2 text-[#221108] shadow-[0_14px_34px_-18px_rgba(32,12,4,0.28)] sm:gap-2.5 sm:px-3.5">
                <button
                  type="button"
                  data-testid="walkthrough-prev"
                  onClick={() => stepSpread(-1)}
                  disabled={isAerial}
                  aria-label={
                    lang === 'es' ? 'Pliego anterior' : 'Previous spread'
                  }
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DEC9B7] bg-[#FFFFFF] font-mono text-[11px] font-bold text-[#221108] transition-colors hover:bg-[#F5E7DA] disabled:opacity-35"
                >
                  ◀
                </button>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.002}
                  value={scrollProgress}
                  onChange={(e) => handleSliderChange(Number(e.target.value))}
                  aria-label={
                    lang === 'es'
                      ? 'Posición del recorrido 3D del libro acordeón'
                      : '3D walkthrough progress along accordion book'
                  }
                  className="h-1.5 min-w-[80px] flex-1 cursor-pointer accent-[#C85328]"
                />

                <button
                  type="button"
                  data-testid="walkthrough-next"
                  onClick={() => stepSpread(1)}
                  disabled={!isAerial && activeSpreadIndex === totalSpreads - 1}
                  aria-label={
                    lang === 'es' ? 'Pliego siguiente' : 'Next spread'
                  }
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DEC9B7] bg-[#FFFFFF] font-mono text-[11px] font-bold text-[#221108] transition-colors hover:bg-[#F5E7DA] disabled:opacity-35"
                >
                  ▶
                </button>

                <span
                  aria-hidden="true"
                  className="h-4 w-px shrink-0 bg-[#DEC9B7]"
                />

                <button
                  type="button"
                  data-testid="walkthrough-autoplay"
                  onClick={toggleAutoWalk}
                  style={{
                    backgroundColor: autoWalk ? '#221108' : world.accent,
                    color: autoWalk ? '#FFF7EE' : world.accentInk,
                  }}
                  aria-label={
                    autoWalk
                      ? lang === 'es'
                        ? 'Pausar recorrido automático'
                        : 'Pause auto walk'
                      : lang === 'es'
                        ? 'Iniciar recorrido automático'
                        : 'Start auto walk'
                  }
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 px-3 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition-opacity hover:opacity-90"
                >
                  <span aria-hidden="true">{autoWalk ? '❚❚' : '▶'}</span>
                  <span className="hidden sm:inline">
                    {autoWalk
                      ? lang === 'es'
                        ? 'PAUSA'
                        : 'PAUSE'
                      : 'AUTO'}
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="walkthrough-view-mode"
                  onClick={toggleAerialOrWalk}
                  className="inline-flex h-8 shrink-0 items-center border border-[#DEC9B7] bg-[#FFFFFF] px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#221108] transition-colors hover:bg-[#F5E7DA] whitespace-nowrap"
                >
                  {isAerial
                    ? lang === 'es'
                      ? 'RECORRIDO'
                      : 'WALK'
                    : lang === 'es'
                      ? 'ARRIBA'
                      : 'TOP'}
                </button>
              </div>
            </div>
          </div>

          {/* Single Quiet Instruction Line */}
          <div className="mt-2 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.09em] text-[#7A5742]">
            <span>
              {lang === 'es'
                ? 'SCROLL PARA RECORRER · ARRASTRÁ PARA MIRAR · CLIC EN UNA PÁGINA PARA AMPLIAR'
                : 'SCROLL TO WALK · DRAG TO LOOK · CLICK ANY PAGE TO EXPAND'}
            </span>
            <span className="hidden sm:inline tabular-nums">
              {isAerial
                ? lang === 'es'
                  ? '27 PLIEGOS'
                  : '27 SPREADS'
                : `${paddedSpread} / ${totalSpreads}`}
            </span>
          </div>
        </div>
      </div>

      {/* Optional Original Reference Film Modal (Vimeo 1254719901) */}
      {showVimeoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            lang === 'es'
              ? 'Video original del libro acordeón'
              : 'Original accordion book film'
          }
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowVimeoModal(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0D06]/85 p-4 sm:p-8"
        >
          <div className="w-full max-w-[960px] border border-[#DEC9B7]/40 bg-[#1B100A] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#FFF7EE]/15 px-5 py-3 text-[#FFF7EE]">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]">
                {lang === 'es'
                  ? 'REGISTRO ORIGINAL · LIBRO ACORDEÓN EN TALLER'
                  : 'ORIGINAL WORKSHOP FILM · ACCORDION BOOK'}
              </span>
              <button
                type="button"
                onClick={() => setShowVimeoModal(false)}
                className="min-h-[34px] border border-[#FFF7EE]/30 px-3 font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[#FFF7EE] hover:bg-[#FFF7EE] hover:text-[#221108]"
              >
                {lang === 'es' ? 'CERRAR ✕' : 'CLOSE ✕'}
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`https://player.vimeo.com/video/${VIMEO_WALKTHROUGH_ID}?title=0&byline=0&portrait=0`}
                title="Dinámica Constructiva — Recorrido físico del libro acordeón"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
