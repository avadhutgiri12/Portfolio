import * as THREE from "three";
import type { StationId } from "@/data/roomContent";
import {
  createCrtScreenTexture,
  createCuttingMatTexture,
  createEnvelopeTexture,
  createHandheldScreenTexture,
  createJourneyPosterTexture,
  createLimitsPosterTexture,
  createNoticeBoardTexture,
  createPolaroidStripTexture,
  createStarryRugTexture,
  createStoryBookCoverTexture,
  createWainscotingTexture,
  createWindowSkyTexture,
  createWoodFloorTexture,
} from "./roomTextures";

export type HotspotId =
  | "monitor"
  | "journey"
  | "limits"
  | "photos"
  | "notice"
  | "book"
  | "lamp"
  | "letters"
  | "console";

export type ProjectedHotspot = {
  x: number;
  y: number;
  visible: boolean;
};

export type RoomSceneCallbacks = {
  onBootProgress?: (progress: number, done: boolean) => void;
  onHotspots?: (map: Record<HotspotId, ProjectedHotspot>) => void;
  onSelectHotspot?: (id: HotspotId) => void;
  onHoverHotspot?: (id: HotspotId | null) => void;
};

export type RoomSceneHandle = {
  setProgress: (t: number) => void;
  setLampOn: (on: boolean) => void;
  setOverlayOpen: (open: boolean) => void;
  setPointer: (nx: number, ny: number) => void;
  resize: () => void;
  skipBoot: () => void;
  dispose: () => void;
};

type CameraPose = {
  id: StationId;
  pos: THREE.Vector3;
  look: THREE.Vector3;
  fov: number;
};

const POSES: CameraPose[] = [
  { id: "hero", pos: new THREE.Vector3(0.08, 2.22, 4.9), look: new THREE.Vector3(0.05, 1.65, -2.2), fov: 44 },
  { id: "monitor", pos: new THREE.Vector3(0.72, 1.54, -0.92), look: new THREE.Vector3(0.72, 1.48, -2.72), fov: 43 },
  { id: "wall", pos: new THREE.Vector3(-2.22, 2.15, -0.35), look: new THREE.Vector3(-2.26, 2.08, -3.95), fov: 50 },
  { id: "notice", pos: new THREE.Vector3(2.05, 2.15, -1.0), look: new THREE.Vector3(4.92, 2.15, -1.0), fov: 45 },
  { id: "bookshelf", pos: new THREE.Vector3(-0.62, 1.88, -0.25), look: new THREE.Vector3(-4.22, 1.72, -0.92), fov: 54 },
  { id: "letters", pos: new THREE.Vector3(1.62, 1.58, -0.88), look: new THREE.Vector3(1.58, 0.9, -1.86), fov: 40 },
  { id: "console", pos: new THREE.Vector3(1.98, 1.38, -0.86), look: new THREE.Vector3(2.12, 1.24, -2.32), fov: 40 },
];

export function createRoomScene(
  canvas: HTMLCanvasElement,
  opts: { reduced?: boolean } & RoomSceneCallbacks = {},
): RoomSceneHandle {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const nightBg = new THREE.Color("#070a1c");
  const roomBg = new THREE.Color("#180f33");
  scene.background = opts.reduced ? roomBg.clone() : nightBg.clone();
  scene.fog = new THREE.FogExp2("#140d2a", 0.042);

  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 60);
  camera.position.copy(POSES[0].pos);

  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Materials helper
  const std = (color: string, roughness = 0.72, metalness = 0.05, extra?: THREE.MeshStandardMaterialParameters) =>
    track(new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }));

  const roomGroup = new THREE.Group();
  scene.add(roomGroup);

  const wireGroup = new THREE.Group();
  scene.add(wireGroup);

  const wireMat = track(
    new THREE.LineBasicMaterial({
      color: "#a8caff",
      transparent: true,
      opacity: opts.reduced ? 0 : 0.92,
      depthWrite: false,
    }),
  );

  const addWire = (mesh: THREE.Mesh, threshold = 24) => {
    const edges = track(new THREE.EdgesGeometry(mesh.geometry, threshold));
    const lines = new THREE.LineSegments(edges, wireMat);
    lines.position.copy(mesh.position);
    lines.rotation.copy(mesh.rotation);
    lines.scale.copy(mesh.scale);
    wireGroup.add(lines);
  };

  // Raycast targets + hotspot anchors
  const interactiveMeshes: Array<{ mesh: THREE.Object3D; id: HotspotId }> = [];
  const registerTarget = (mesh: THREE.Object3D, id: HotspotId) => {
    mesh.userData.hotspotId = id;
    interactiveMeshes.push({ mesh, id });
  };

  const anchors: Record<HotspotId, THREE.Vector3> = {
    monitor: new THREE.Vector3(0.72, 2.08, -2.55),
    journey: new THREE.Vector3(-1.78, 2.74, -3.88),
    limits: new THREE.Vector3(-3.36, 2.8, -3.88),
    photos: new THREE.Vector3(-2.78, 2.94, -3.88),
    notice: new THREE.Vector3(4.84, 3.04, -1.0),
    book: new THREE.Vector3(-3.98, 2.02, -1.62),
    lamp: new THREE.Vector3(-3.95, 1.32, 0.25),
    letters: new THREE.Vector3(1.58, 1.06, -1.85),
    console: new THREE.Vector3(2.22, 1.62, -2.28),
  };

  /* ------------------------------------------------------------- LIGHTS */
  const hemi = new THREE.HemisphereLight("#8b7dff", "#2c1b36", 0.72);
  scene.add(hemi);

  const moonLight = new THREE.DirectionalLight("#a8ccff", 1.25);
  moonLight.position.set(2.2, 4.2, -5.5);
  scene.add(moonLight);

  const fillLight = new THREE.DirectionalLight("#d0aaff", 0.65);
  fillLight.position.set(-2.5, 3.8, 5.5);
  scene.add(fillLight);

  const deskLampLight = new THREE.PointLight("#ffbe78", 5.2, 6.2, 1.6);
  deskLampLight.position.set(-0.52, 1.48, -2.35);
  scene.add(deskLampLight);

  const floorLampLight = new THREE.PointLight("#ffcf85", 8.5, 8.8, 1.5);
  floorLampLight.position.set(-3.95, 2.15, 0.25);
  scene.add(floorLampLight);

  const saturnLight = new THREE.PointLight("#ff85c0", 3.6, 5.0, 1.6);
  saturnLight.position.set(-1.6, 3.25, -3.2);
  scene.add(saturnLight);

  const monitorGlow = new THREE.PointLight("#c7b8ff", 2.4, 3.8, 1.6);
  monitorGlow.position.set(0.72, 1.5, -2.1);
  scene.add(monitorGlow);

  const noticeLight = new THREE.PointLight("#ffdfc4", 6.2, 6.0, 1.4);
  noticeLight.position.set(3.2, 2.75, -1.0);
  scene.add(noticeLight);

  /* ------------------------------------------------------------- SHELL */
  const floorTex = track(createWoodFloorTexture());
  const floor = new THREE.Mesh(
    track(new THREE.PlaneGeometry(11.5, 10)),
    std("#ffffff", 0.65, 0.08, { map: floorTex }),
  );
  floor.rotation.x = -Math.PI / 2;
  roomGroup.add(floor);

  const wallUpperMat = std("#422c82", 0.88, 0.02);
  const wainscotTex = track(createWainscotingTexture());
  const wainscotMat = std("#ffffff", 0.7, 0.06, { map: wainscotTex });
  const beamMat = std("#140d22", 0.85, 0.05);

  // Back wall upper + lower wainscoting
  const backUpper = new THREE.Mesh(track(new THREE.PlaneGeometry(10.6, 3.4)), wallUpperMat);
  backUpper.position.set(0, 2.95, -4.0);
  roomGroup.add(backUpper);
  const backLower = new THREE.Mesh(track(new THREE.PlaneGeometry(10.6, 1.25)), wainscotMat);
  backLower.position.set(0, 0.625, -3.99);
  roomGroup.add(backLower);

  // Left wall
  const leftUpper = new THREE.Mesh(track(new THREE.PlaneGeometry(9.6, 3.4)), wallUpperMat);
  leftUpper.rotation.y = Math.PI / 2;
  leftUpper.position.set(-5.0, 2.95, 0.6);
  roomGroup.add(leftUpper);
  const leftLower = new THREE.Mesh(track(new THREE.PlaneGeometry(9.6, 1.25)), wainscotMat);
  leftLower.rotation.y = Math.PI / 2;
  leftLower.position.set(-4.99, 0.625, 0.6);
  roomGroup.add(leftLower);

  // Right wall
  const rightUpper = new THREE.Mesh(track(new THREE.PlaneGeometry(9.6, 3.4)), wallUpperMat);
  rightUpper.rotation.y = -Math.PI / 2;
  rightUpper.position.set(5.0, 2.95, 0.6);
  roomGroup.add(rightUpper);
  const rightLower = new THREE.Mesh(track(new THREE.PlaneGeometry(9.6, 1.25)), wainscotMat);
  rightLower.rotation.y = -Math.PI / 2;
  rightLower.position.set(4.99, 0.625, 0.6);
  roomGroup.add(rightLower);

  // Ceiling & dark wood beams
  const ceiling = new THREE.Mesh(track(new THREE.PlaneGeometry(11.5, 10)), std("#201447", 0.92));
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 4.6;
  roomGroup.add(ceiling);

  const beam = new THREE.Mesh(track(new THREE.BoxGeometry(10.5, 0.24, 0.34)), beamMat);
  beam.position.set(0, 4.48, -3.85);
  roomGroup.add(beam);
  addWire(beam);

  /* ------------------------------------------------------------- WINDOW */
  const winW = 4.55;
  const winH = 2.25;
  const winX = 1.4;
  const winY = 2.48;

  const skyTex = track(createWindowSkyTexture());
  const windowGlass = new THREE.Mesh(
    track(new THREE.PlaneGeometry(winW - 0.14, winH - 0.14)),
    track(new THREE.MeshBasicMaterial({ map: skyTex })),
  );
  windowGlass.position.set(winX, winY, -3.94);
  roomGroup.add(windowGlass);

  // Chunky cobalt blue rounded window frame built from bars + corner cylinders
  const frameMat = std("#1f42a3", 0.42, 0.15, { emissive: "#0c1e5a", emissiveIntensity: 0.4 });
  const winFrameTop = new THREE.Mesh(track(new THREE.BoxGeometry(winW + 0.26, 0.18, 0.2)), frameMat);
  winFrameTop.position.set(winX, winY + winH / 2, -3.92);
  const winFrameBot = new THREE.Mesh(track(new THREE.BoxGeometry(winW + 0.36, 0.2, 0.28)), frameMat);
  winFrameBot.position.set(winX, winY - winH / 2, -3.88);
  const winFrameL = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, winH + 0.14, 0.2)), frameMat);
  winFrameL.position.set(winX - winW / 2 - 0.02, winY, -3.92);
  const winFrameR = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, winH + 0.14, 0.2)), frameMat);
  winFrameR.position.set(winX + winW / 2 + 0.02, winY, -3.92);
  [winFrameTop, winFrameBot, winFrameL, winFrameR].forEach((m) => {
    roomGroup.add(m);
    addWire(m);
  });

  // Fairy string lights draped along top of window
  const bulbMats: THREE.MeshStandardMaterial[] = [];
  const cordPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const x = winX - winW / 2 - 0.15 + t * (winW + 0.3);
    const sag = Math.sin(t * Math.PI * 3) * 0.12;
    const y = winY + winH / 2 - 0.02 - Math.abs(sag);
    cordPts.push(new THREE.Vector3(x, y, -3.76));
    if (i > 0 && i < 16) {
      const bm = std("#ffe2a0", 0.2, 0, { emissive: "#ffc966", emissiveIntensity: 2.2 });
      bulbMats.push(bm);
      const bulb = new THREE.Mesh(track(new THREE.SphereGeometry(0.042, 10, 10)), bm);
      bulb.position.set(x, y - 0.055, -3.74);
      roomGroup.add(bulb);
    }
  }
  const cordCurve = new THREE.CatmullRomCurve3(cordPts);
  const cordMesh = new THREE.Mesh(
    track(new THREE.TubeGeometry(cordCurve, 40, 0.01, 6, false)),
    std("#241b36"),
  );
  roomGroup.add(cordMesh);

  /* ------------------------------------------------------------- SATURN NEON & STARS */
  const saturnGroup = new THREE.Group();
  saturnGroup.position.set(-1.55, 3.22, -3.9);
  const satCore = new THREE.Mesh(
    track(new THREE.TorusGeometry(0.26, 0.024, 12, 36)),
    std("#ff9bd2", 0.2, 0, { emissive: "#ff66b8", emissiveIntensity: 2.8 }),
  );
  const satRing = new THREE.Mesh(
    track(new THREE.TorusGeometry(0.46, 0.02, 12, 40)),
    std("#a8f2ff", 0.2, 0, { emissive: "#5ee7ff", emissiveIntensity: 2.6 }),
  );
  satRing.rotation.set(1.18, 0.15, -0.35);
  saturnGroup.add(satCore, satRing);
  roomGroup.add(saturnGroup);
  addWire(satCore, 15);

  // Wall sparkle stars (warm gold)
  const starMat = std("#f7d47c", 0.35, 0.1, { emissive: "#e8b448", emissiveIntensity: 0.4 });
  const wallStarPositions = [
    [-2.55, 3.48, -3.94], [-0.92, 3.55, -3.94], [-3.35, 3.15, -3.94],
    [4.05, 3.28, -3.94], [4.35, 2.55, -3.94], [-1.05, 2.85, -3.94],
  ];
  wallStarPositions.forEach(([x, y, z], i) => {
    const s = new THREE.Mesh(track(new THREE.OctahedronGeometry(i % 2 === 0 ? 0.085 : 0.055, 0)), starMat);
    s.scale.set(1, 1, 0.35);
    s.position.set(x, y, z);
    s.rotation.z = i * 0.4;
    roomGroup.add(s);
  });

  /* ------------------------------------------------------------- WALL POSTERS */
  const journeyTex = track(createJourneyPosterTexture());
  const journeyMesh = new THREE.Mesh(
    track(new THREE.BoxGeometry(1.52, 1.08, 0.025)),
    std("#ffffff", 0.85, 0.0, { map: journeyTex }),
  );
  journeyMesh.position.set(-1.78, 2.04, -3.94);
  roomGroup.add(journeyMesh);
  addWire(journeyMesh);
  registerTarget(journeyMesh, "journey");

  const polaroidTex = track(createPolaroidStripTexture());
  const polaroidMesh = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.4, 1.08, 0.02)),
    std("#ffffff", 0.8, 0.0, { map: polaroidTex }),
  );
  polaroidMesh.position.set(-2.78, 2.04, -3.94);
  polaroidMesh.rotation.z = 0.04;
  roomGroup.add(polaroidMesh);
  registerTarget(polaroidMesh, "photos");

  const limitsTex = track(createLimitsPosterTexture());
  const limitsMesh = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.84, 1.14, 0.03)),
    std("#ffffff", 0.72, 0.05, { map: limitsTex }),
  );
  limitsMesh.position.set(-3.46, 2.08, -3.94);
  roomGroup.add(limitsMesh);
  addWire(limitsMesh);
  registerTarget(limitsMesh, "limits");

  /* ------------------------------------------------------------- RUG */
  const rugTex = track(createStarryRugTexture());
  const rug = new THREE.Mesh(
    track(new THREE.CircleGeometry(1.62, 64)),
    track(new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.94, transparent: true })),
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0.62, 0.012, 0.45);
  roomGroup.add(rug);

  /* ------------------------------------------------------------- BOOKSHELF + FLOOR LAMP */
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(-4.42, 0, -1.65);
  roomGroup.add(shelfGroup);

  const woodDark = std("#542d22", 0.65, 0.08);
  const woodMid = std("#6b3b2a", 0.62, 0.06);

  // Back + sides + top + bottom + 4 shelves
  const shBack = new THREE.Mesh(track(new THREE.BoxGeometry(0.08, 3.35, 2.05)), woodDark);
  shBack.position.set(-0.28, 1.675, 0);
  const shSideL = new THREE.Mesh(track(new THREE.BoxGeometry(0.62, 3.35, 0.08)), woodMid);
  shSideL.position.set(0, 1.675, -1.0);
  const shSideR = new THREE.Mesh(track(new THREE.BoxGeometry(0.62, 3.35, 0.08)), woodMid);
  shSideR.position.set(0, 1.675, 1.0);
  shelfGroup.add(shBack, shSideL, shSideR);
  addWire(shSideL);
  addWire(shSideR);

  const shelfYs = [0.06, 0.72, 1.38, 2.02, 2.66, 3.32];
  shelfYs.forEach((sy) => {
    const board = new THREE.Mesh(track(new THREE.BoxGeometry(0.64, 0.07, 2.08)), woodMid);
    board.position.set(0, sy, 0);
    shelfGroup.add(board);
    addWire(board);
  });

  // Pack colorful books onto shelves
  const bookColors = ["#3b6bd6", "#e05a6d", "#f0a23a", "#7857c8", "#3cb39a", "#e8784f", "#f2dcc2", "#283973", "#c84678"];
  [0.72, 1.38, 2.02, 2.66].forEach((sy, rowIdx) => {
    let zCursor = -0.88;
    let bi = 0;
    while (zCursor < 0.84) {
      // Leave hero slot on row 2 for the "About me" glowing book
      if (rowIdx === 2 && zCursor > -0.15 && zCursor < 0.25) {
        zCursor += 0.36;
        continue;
      }
      // Leave small gap for mini robot on row 1
      if (rowIdx === 1 && zCursor > -0.88 && zCursor < -0.52) {
        zCursor += 0.38;
        continue;
      }
      const thick = 0.055 + ((bi * 7 + rowIdx * 3) % 4) * 0.018;
      const height = 0.36 + ((bi * 5 + rowIdx * 11) % 5) * 0.036;
      const col = bookColors[(bi + rowIdx * 3) % bookColors.length];
      const book = new THREE.Mesh(track(new THREE.BoxGeometry(0.36, height, thick)), std(col, 0.68));
      book.position.set(0.02, sy + 0.035 + height / 2, zCursor + thick / 2);
      if (bi % 7 === 4) book.rotation.x = 0.14;
      shelfGroup.add(book);
      zCursor += thick + 0.012;
      bi++;
    }
  });

  // Hero "About me" glowing cream hardcover book
  const storyCoverTex = track(createStoryBookCoverTexture());
  const storyBookMat = std("#f4e8d4", 0.5, 0.05, {
    emissive: "#ffcf85",
    emissiveIntensity: 0.45,
  });
  const storyBookFaceMat = std("#ffffff", 0.5, 0.05, {
    map: storyCoverTex,
    emissive: "#ffcf85",
    emissiveIntensity: 0.25,
  });
  const storyBook = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.42, 0.52, 0.12)),
    [storyBookFaceMat, storyBookMat, storyBookMat, storyBookMat, storyBookMat, storyBookMat],
  );
  storyBook.position.set(0.18, 2.02 + 0.035 + 0.26, 0.02);
  storyBook.rotation.y = 0.22;
  shelfGroup.add(storyBook);
  addWire(storyBook);
  registerTarget(storyBook, "book");

  // Mini cute robot figurine on row 1
  const robotMat = std("#5ec4b8", 0.45, 0.2);
  const robotBody = new THREE.Mesh(track(new THREE.BoxGeometry(0.14, 0.18, 0.14)), robotMat);
  robotBody.position.set(0.1, 1.52, -0.7);
  const robotHead = new THREE.Mesh(track(new THREE.BoxGeometry(0.16, 0.12, 0.16)), std("#f2d07c", 0.45));
  robotHead.position.set(0.1, 1.68, -0.7);
  shelfGroup.add(robotBody, robotHead);

  // Standing warm floor lamp beside bookshelf
  const lampGroup = new THREE.Group();
  lampGroup.position.set(-4.02, 0, 0.25);
  roomGroup.add(lampGroup);
  const lampBase = new THREE.Mesh(track(new THREE.CylinderGeometry(0.24, 0.26, 0.05, 24)), woodDark);
  lampBase.position.y = 0.025;
  const lampPole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.026, 0.032, 1.72, 12)), woodMid);
  lampPole.position.y = 0.9;
  const shadeMat = std("#ffecd2", 0.65, 0, { emissive: "#ffbf6b", emissiveIntensity: 1.35, side: THREE.DoubleSide });
  const lampShade = new THREE.Mesh(track(new THREE.CylinderGeometry(0.18, 0.34, 0.38, 28, 1, true)), shadeMat);
  lampShade.position.y = 1.92;
  const lampBulb = new THREE.Mesh(
    track(new THREE.SphereGeometry(0.07, 12, 12)),
    std("#fff3c4", 0.2, 0, { emissive: "#ffd37a", emissiveIntensity: 2.5 }),
  );
  lampBulb.position.y = 1.88;
  lampGroup.add(lampBase, lampPole, lampShade, lampBulb);
  addWire(lampShade, 18);
  registerTarget(lampShade, "lamp");

  // Lavender tufted pouf ottoman near floor lamp
  const pouf = new THREE.Mesh(
    track(new THREE.SphereGeometry(0.38, 20, 14)),
    std("#9b84bf", 0.92, 0),
  );
  pouf.scale.set(1.05, 0.56, 1.05);
  pouf.position.set(-3.38, 0.2, 0.55);
  roomGroup.add(pouf);

  /* ------------------------------------------------------------- NOTICE BOARD */
  const noticeGroup = new THREE.Group();
  noticeGroup.position.set(4.92, 2.15, -1.0);
  noticeGroup.rotation.y = -Math.PI / 2;
  roomGroup.add(noticeGroup);

  const nbFrame = new THREE.Mesh(track(new THREE.BoxGeometry(2.18, 1.62, 0.08)), woodDark);
  const noticeTex = track(createNoticeBoardTexture());
  const nbFace = new THREE.Mesh(
    track(new THREE.PlaneGeometry(2.02, 1.46)),
    std("#ffffff", 0.75, 0.0, { map: noticeTex, emissive: "#ffffff", emissiveMap: noticeTex, emissiveIntensity: 0.28 }),
  );
  nbFace.position.z = 0.045;
  noticeGroup.add(nbFrame, nbFace);
  addWire(nbFrame);
  registerTarget(nbFace, "notice");

  /* ------------------------------------------------------------- DESK & PROPS */
  const deskGroup = new THREE.Group();
  deskGroup.position.set(1.0, 0, -2.42);
  roomGroup.add(deskGroup);

  const deskTop = new THREE.Mesh(track(new THREE.BoxGeometry(4.2, 0.09, 1.64)), woodMid);
  deskTop.position.set(0, 0.86, 0);
  deskGroup.add(deskTop);
  addWire(deskTop);

  // Desk drawer cabinet & legs
  const drawerCab = new THREE.Mesh(track(new THREE.BoxGeometry(0.86, 0.8, 1.42)), woodDark);
  drawerCab.position.set(1.55, 0.42, 0);
  const knob1 = new THREE.Mesh(track(new THREE.SphereGeometry(0.032, 10, 10)), std("#d89a56", 0.35, 0.7));
  knob1.position.set(1.55, 0.62, 0.73);
  const knob2 = knob1.clone();
  knob2.position.y = 0.34;
  deskGroup.add(drawerCab, knob1, knob2);
  addWire(drawerCab);

  [[-1.92, -0.66], [-1.92, 0.66]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(track(new THREE.BoxGeometry(0.11, 0.84, 0.11)), woodDark);
    leg.position.set(lx, 0.42, lz);
    deskGroup.add(leg);
    addWire(leg);
  });

  // Blueprint cutting mat on desk
  const matTex = track(createCuttingMatTexture());
  const cuttingMat = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.85, 1.02)),
    std("#ffffff", 0.75, 0.05, { map: matTex }),
  );
  cuttingMat.rotation.x = -Math.PI / 2;
  cuttingMat.position.set(-0.22, 0.908, 0.25);
  deskGroup.add(cuttingMat);

  // Chunky pastel-pink retro CRT Monitor
  const crtGroup = new THREE.Group();
  crtGroup.position.set(-0.28, 1.48, -0.32);
  deskGroup.add(crtGroup);

  const cpuBase = new THREE.Mesh(track(new THREE.BoxGeometry(1.06, 0.18, 0.78)), std("#e8d3d0", 0.52, 0.08));
  cpuBase.position.set(0, -0.49, 0);
  const cpuLed = new THREE.Mesh(track(new THREE.SphereGeometry(0.018, 8, 8)), std("#68f0a4", 0.2, 0, { emissive: "#4ade80", emissiveIntensity: 2.5 }));
  cpuLed.position.set(0.36, -0.49, 0.4);
  crtGroup.add(cpuBase, cpuLed);

  const pinkBezelMat = std("#e2a5a7", 0.46, 0.08);
  const pinkBody = new THREE.Mesh(track(new THREE.BoxGeometry(1.36, 0.98, 0.72)), pinkBezelMat);
  const screenTex = track(createCrtScreenTexture());
  const crtScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.12, 0.74)),
    track(new THREE.MeshBasicMaterial({ map: screenTex })),
  );
  crtScreen.position.set(0, 0.02, 0.365);
  // Cute tiny sticky notes + star on bezel
  const bezelNote = new THREE.Mesh(track(new THREE.BoxGeometry(0.14, 0.14, 0.01)), std("#9be09f", 0.8));
  bezelNote.position.set(0.68, 0.15, 0.32);
  bezelNote.rotation.z = -0.14;
  const bezelStar = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.055, 0)), std("#ffd37a", 0.4, 0.1, { emissive: "#ffbf48", emissiveIntensity: 0.4 }));
  bezelStar.scale.set(1, 1, 0.3);
  bezelStar.position.set(0.57, 0.41, 0.37);
  crtGroup.add(pinkBody, crtScreen, bezelNote, bezelStar);
  addWire(pinkBody);
  registerTarget(crtScreen, "monitor");
  registerTarget(pinkBody, "monitor");

  // Mechanical keyboard & mouse
  const kb = new THREE.Mesh(track(new THREE.BoxGeometry(0.76, 0.04, 0.28)), std("#e8dfda", 0.6));
  kb.position.set(-0.34, 0.926, 0.36);
  const keys = new THREE.Mesh(track(new THREE.BoxGeometry(0.68, 0.025, 0.22)), std("#d1c4cb", 0.65));
  keys.position.set(-0.34, 0.952, 0.36);
  const mouse = new THREE.Mesh(track(new THREE.SphereGeometry(0.06, 12, 10)), std("#f2ece7", 0.42));
  mouse.scale.set(0.85, 0.45, 1.35);
  mouse.position.set(0.28, 0.922, 0.4);
  deskGroup.add(kb, keys, mouse);

  // Wax-sealed desk envelopes
  const envTex = track(createEnvelopeTexture());
  const envGroup = new THREE.Group();
  envGroup.position.set(0.58, 0.916, 0.56);
  const env1 = new THREE.Mesh(track(new THREE.BoxGeometry(0.46, 0.015, 0.3)), std("#e8dbc9", 0.85));
  env1.rotation.y = 0.22;
  const env2 = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.46, 0.016, 0.3)),
    std("#ffffff", 0.82, 0, { map: envTex }),
  );
  env2.position.set(-0.04, 0.018, 0.01);
  env2.rotation.y = -0.1;
  envGroup.add(env1, env2);
  deskGroup.add(envGroup);
  addWire(env2);
  registerTarget(env2, "letters");

  // Retro PIXEL-LINK handheld console on tiny dock
  const handheldGroup = new THREE.Group();
  handheldGroup.position.set(1.18, 1.24, 0.08);
  handheldGroup.rotation.set(-0.18, -0.26, 0);
  deskGroup.add(handheldGroup);
  const hhBody = new THREE.Mesh(track(new THREE.BoxGeometry(0.42, 0.66, 0.08)), std("#ebe3d8", 0.42, 0.08));
  const hhScreenTex = track(createHandheldScreenTexture());
  const hhScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.35, 0.44)),
    track(new THREE.MeshBasicMaterial({ map: hhScreenTex })),
  );
  hhScreen.position.set(0, 0.07, 0.043);
  const hhDpad = new THREE.Mesh(track(new THREE.BoxGeometry(0.08, 0.025, 0.02)), std("#2b282b", 0.6));
  hhDpad.position.set(-0.11, -0.22, 0.045);
  const hhBtnA = new THREE.Mesh(track(new THREE.CylinderGeometry(0.024, 0.024, 0.02, 12)), std("#d64545", 0.4));
  hhBtnA.rotation.x = Math.PI / 2;
  hhBtnA.position.set(0.12, -0.20, 0.045);
  const hhBtnB = hhBtnA.clone();
  hhBtnB.position.set(0.07, -0.24, 0.045);
  handheldGroup.add(hhBody, hhScreen, hhDpad, hhBtnA, hhBtnB);
  addWire(hhBody);
  registerTarget(hhBody, "console");
  registerTarget(hhScreen, "console");

  // Desk lamp (left edge of desk)
  const dlBase = new THREE.Mesh(track(new THREE.CylinderGeometry(0.13, 0.14, 0.04, 16)), std("#d99a56", 0.4, 0.6));
  dlBase.position.set(-1.55, 0.925, -0.05);
  const dlArm = new THREE.Mesh(track(new THREE.CylinderGeometry(0.018, 0.022, 0.56, 8)), std("#c98a45", 0.4, 0.6));
  dlArm.position.set(-1.58, 1.18, -0.1);
  dlArm.rotation.z = 0.25;
  const dlHead = new THREE.Mesh(track(new THREE.ConeGeometry(0.14, 0.2, 16, 1, true)), std("#d99a56", 0.4, 0.5, { side: THREE.DoubleSide, emissive: "#ffbf6b", emissiveIntensity: 0.9 }));
  dlHead.position.set(-1.42, 1.44, -0.05);
  dlHead.rotation.z = -0.7;
  deskGroup.add(dlBase, dlArm, dlHead);

  // Cobalt water bottle + desk succulent
  const bottle = new THREE.Mesh(track(new THREE.CylinderGeometry(0.075, 0.08, 0.34, 14)), std("#3490dc", 0.35, 0.1));
  bottle.position.set(1.68, 1.075, 0.22);
  const bottleCap = new THREE.Mesh(track(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 12)), std("#f59e0b", 0.45));
  bottleCap.position.set(1.68, 1.27, 0.22);
  deskGroup.add(bottle, bottleCap);

  const buildSucculent = (parent: THREE.Object3D, x: number, y: number, z: number, scale = 1, potColor = "#a88cd9") => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    const pot = new THREE.Mesh(track(new THREE.CylinderGeometry(0.1, 0.08, 0.14, 12)), std(potColor, 0.72));
    pot.position.y = 0.07;
    g.add(pot);
    const leafMat = std("#3ca385", 0.62);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const leaf = new THREE.Mesh(track(new THREE.ConeGeometry(0.045, 0.18, 6)), leafMat);
      leaf.position.set(Math.cos(a) * 0.045, 0.18, Math.sin(a) * 0.045);
      leaf.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6);
      g.add(leaf);
    }
    parent.add(g);
  };
  buildSucculent(deskGroup, -1.06, 0.905, -0.35, 1.0);
  buildSucculent(deskGroup, 1.56, 0.905, -0.45, 1.15, "#c99ee0");

  // Large floor plants (right corners, clear of notice board)
  const buildFloorPlant = (x: number, z: number, scale: number, potCol: string) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    const pot = new THREE.Mesh(track(new THREE.CylinderGeometry(0.32, 0.24, 0.52, 16)), std(potCol, 0.72));
    pot.position.y = 0.26;
    g.add(pot);
    const leafMat = std("#2c7a62", 0.62);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const stem = new THREE.Mesh(track(new THREE.CylinderGeometry(0.015, 0.02, 0.55 + (i % 3) * 0.15, 6)), leafMat);
      stem.position.set(Math.cos(a) * 0.18, 0.68 + (i % 2) * 0.1, Math.sin(a) * 0.18);
      stem.rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45);
      const blade = new THREE.Mesh(track(new THREE.SphereGeometry(0.18, 10, 8)), leafMat);
      blade.scale.set(0.7, 0.12, 1.4);
      blade.position.set(Math.cos(a) * 0.36, 0.95 + (i % 3) * 0.14, Math.sin(a) * 0.36);
      blade.rotation.set(Math.sin(a) * 0.35, -a, 0);
      g.add(stem, blade);
    }
    roomGroup.add(g);
  };
  buildFloorPlant(4.05, -3.15, 1.15, "#b3609e");
  buildFloorPlant(4.2, 1.55, 0.95, "#b86b42");

  /* ------------------------------------------------------------- CHAIR & AVATAR */
  const avatarGroup = new THREE.Group();
  avatarGroup.position.set(0.72, 0, -1.16);
  roomGroup.add(avatarGroup);

  const chairBlue = std("#3d61a8", 0.72);
  const chairSeat = new THREE.Mesh(track(new THREE.BoxGeometry(0.68, 0.1, 0.62)), chairBlue);
  chairSeat.position.y = 0.52;
  const chairBack = new THREE.Mesh(track(new THREE.BoxGeometry(0.66, 0.72, 0.12)), chairBlue);
  chairBack.position.set(0, 0.9, 0.28);
  const chairStem = new THREE.Mesh(track(new THREE.CylinderGeometry(0.05, 0.06, 0.48, 10)), std("#2b2833", 0.4, 0.6));
  chairStem.position.y = 0.24;
  // Cute plush star pillow on backrest
  const starPillow = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.16, 1)), std("#f2b678", 0.85));
  starPillow.scale.set(1.1, 1.05, 0.42);
  starPillow.position.set(-0.24, 0.86, 0.36);
  avatarGroup.add(chairSeat, chairBack, chairStem, starPillow);
  addWire(chairBack);

  // Stylized developer torso + head + headphones
  const hoodie = std("#2b3d7a", 0.8);
  const torso = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.21, 0.34, 6, 14)), hoodie);
  torso.position.set(0, 0.88, -0.02);
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.24, -0.04);
  const skull = new THREE.Mesh(track(new THREE.SphereGeometry(0.16, 16, 14)), std("#c99068", 0.68));
  const hair = new THREE.Mesh(track(new THREE.SphereGeometry(0.172, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6)), std("#1e1a26", 0.85));
  hair.position.set(0, 0.02, 0.02);
  const hpBand = new THREE.Mesh(track(new THREE.TorusGeometry(0.18, 0.024, 8, 22, Math.PI)), std("#14131c", 0.4, 0.3));
  hpBand.rotation.z = 0;
  const cupL = new THREE.Mesh(track(new THREE.CylinderGeometry(0.068, 0.068, 0.045, 14)), std("#ff85c0", 0.45));
  cupL.rotation.z = Math.PI / 2;
  cupL.position.set(-0.185, 0, 0);
  const cupR = cupL.clone();
  cupR.position.x = 0.185;
  headPivot.add(skull, hair, hpBand, cupL, cupR);
  avatarGroup.add(torso, headPivot);
  addWire(headPivot.children[2] as THREE.Mesh, 15);

  /* ------------------------------------------------------------- STATE & LOOP */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const tmpVec = new THREE.Vector3();

  let targetProgress = 0;
  let currentProgress = 0;
  let lampOn = true;
  let lampIntensity = 1;
  let overlayOpen = false;
  let ptrX = 0;
  let ptrY = 0;
  let smoothPtrX = 0;
  let smoothPtrY = 0;
  let bootTime = opts.reduced ? 10 : 0;
  let bootDone = !!opts.reduced;
  let lastHovered: HotspotId | null = null;
  let rafId = 0;
  let disposed = false;
  let lastNow = performance.now();
  let elapsed = 0;

  const resize = () => {
    const parent = canvas.parentElement || canvas;
    const w = Math.max(1, parent.clientWidth);
    const h = Math.max(1, parent.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  // Pointer raycast click & hover
  const pickHotspot = (clientX: number, clientY: number): HotspotId | null => {
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes.map((i) => i.mesh), false);
    if (!hits.length) return null;
    const id = hits[0].object.userData.hotspotId as HotspotId | undefined;
    return id ?? null;
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    ptrX = nx;
    ptrY = ny;
    if (overlayOpen) {
      if (lastHovered) {
        lastHovered = null;
        canvas.style.cursor = "default";
        opts.onHoverHotspot?.(null);
      }
      return;
    }
    const id = pickHotspot(e.clientX, e.clientY);
    if (id !== lastHovered) {
      lastHovered = id;
      canvas.style.cursor = id ? "pointer" : "default";
      opts.onHoverHotspot?.(id);
    }
  };

  let downX = 0;
  let downY = 0;
  const onPointerDown = (e: PointerEvent) => {
    downX = e.clientX;
    downY = e.clientY;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (overlayOpen) return;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
    const id = pickHotspot(e.clientX, e.clientY);
    if (id) opts.onSelectHotspot?.(id);
  };

  canvas.addEventListener("pointermove", onPointerMove, { passive: true });
  canvas.addEventListener("pointerdown", onPointerDown, { passive: true });
  canvas.addEventListener("pointerup", onPointerUp, { passive: true });

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();

  const updateCamera = (dt: number) => {
    const k = Math.min(1, dt * (opts.reduced ? 20 : 4.2));
    currentProgress += (targetProgress - currentProgress) * k;
    smoothPtrX += (ptrX - smoothPtrX) * Math.min(1, dt * 3.5);
    smoothPtrY += (ptrY - smoothPtrY) * Math.min(1, dt * 3.5);

    const maxIdx = POSES.length - 1;
    const scaled = THREE.MathUtils.clamp(currentProgress, 0, 1) * maxIdx;
    const i0 = Math.floor(scaled);
    const i1 = Math.min(maxIdx, i0 + 1);
    const f = scaled - i0;
    const smoothF = f * f * (3 - 2 * f);

    camPos.lerpVectors(POSES[i0].pos, POSES[i1].pos, smoothF);
    camLook.lerpVectors(POSES[i0].look, POSES[i1].look, smoothF);
    const baseFov = THREE.MathUtils.lerp(POSES[i0].fov, POSES[i1].fov, smoothF);

    // Widen & pull back gently on portrait/mobile screens so props never clip
    const isPortrait = camera.aspect < 0.85;
    const isTablet = !isPortrait && camera.aspect < 1.15;
    const stationId = POSES[Math.round(scaled)]?.id;
    const mobileFovBoost = isPortrait
      ? stationId === "hero"
        ? 14
        : stationId === "console" || stationId === "letters"
          ? 18
          : 26
      : isTablet
        ? 8
        : 0;
    camera.fov = Math.min(78, baseFov + mobileFovBoost);
    camera.updateProjectionMatrix();

    const pullBack = isPortrait
      ? stationId === "wall" || stationId === "bookshelf"
        ? 1.15
        : stationId === "monitor" || stationId === "notice"
          ? 0.65
          : stationId === "hero"
            ? 0.85
            : 0.3
      : 0;
    const viewDir = tmpVec.copy(camPos).sub(camLook).normalize();
    const swayAmt = overlayOpen || isPortrait ? 0 : 0.14;
    camera.position.set(
      camPos.x + viewDir.x * pullBack + smoothPtrX * swayAmt,
      camPos.y + viewDir.y * pullBack - smoothPtrY * (swayAmt * 0.6),
      camPos.z + viewDir.z * pullBack,
    );
    camera.lookAt(
      camLook.x + smoothPtrX * (swayAmt * 0.35),
      camLook.y - smoothPtrY * (swayAmt * 0.25),
      camLook.z,
    );

    // Fade avatar gently when zooming right into the CRT monitor
    const distToMonitor = Math.abs(scaled - 1);
    avatarGroup.visible = distToMonitor > 0.36;
  };

  const projectHotspots = () => {
    if (!opts.onHotspots) return;
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    const out = {} as Record<HotspotId, ProjectedHotspot>;
    (Object.keys(anchors) as HotspotId[]).forEach((key) => {
      tmpVec.copy(anchors[key]).project(camera);
      const visible = tmpVec.z < 1 && tmpVec.z > -1 && Math.abs(tmpVec.x) < 1.05 && Math.abs(tmpVec.y) < 1.05;
      out[key] = {
        x: (tmpVec.x * 0.5 + 0.5) * w,
        y: (-tmpVec.y * 0.5 + 0.5) * h,
        visible,
      };
    });
    opts.onHotspots(out);
  };

  const frame = (now: number) => {
    if (disposed) return;
    rafId = requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    elapsed += dt;

    // Wireframe boot sequence: 0 → 2.6s
    if (!bootDone) {
      bootTime += dt;
      const p = THREE.MathUtils.clamp(bootTime / 2.6, 0, 1);
      const roomReveal = THREE.MathUtils.smoothstep(p, 0.38, 0.96);
      const wireFade = 1 - THREE.MathUtils.smoothstep(p, 0.48, 0.98);
      wireMat.opacity = wireFade * 0.92;
      wireGroup.visible = wireFade > 0.01;
      roomGroup.visible = roomReveal > 0.01;
      (scene.background as THREE.Color).lerpColors(nightBg, roomBg, roomReveal);
      hemi.intensity = 0.08 + roomReveal * 0.64;
      moonLight.intensity = 0.1 + roomReveal * 1.15;
      fillLight.intensity = roomReveal * 0.65;
      opts.onBootProgress?.(p, p >= 1);
      if (p >= 1) bootDone = true;
    }

    // Subtle alive animations
    headPivot.rotation.y = Math.sin(elapsed * 0.55) * 0.1;
    headPivot.rotation.x = Math.sin(elapsed * 0.9) * 0.03;
    satRing.rotation.z = -0.35 + Math.sin(elapsed * 0.6) * 0.03;
    bulbMats.forEach((m, i) => {
      m.emissiveIntensity = 1.9 + Math.sin(elapsed * 2.2 + i * 0.9) * 0.45;
    });

    // Smooth lamp toggle (keeps moonlight + neon + screen ambient alive)
    const targetLamp = lampOn ? 1 : 0;
    lampIntensity += (targetLamp - lampIntensity) * Math.min(1, dt * 6);
    floorLampLight.intensity = lampIntensity * 8.5;
    if (bootDone) {
      hemi.intensity = 0.56 + lampIntensity * 0.22;
    }
    shadeMat.emissiveIntensity = 0.08 + lampIntensity * 1.27;
    (lampBulb.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.1 + lampIntensity * 2.4;

    updateCamera(dt);
    renderer.render(scene, camera);
    projectHotspots();
  };

  if (opts.reduced) {
    roomGroup.visible = true;
    wireGroup.visible = false;
    opts.onBootProgress?.(1, true);
  } else {
    roomGroup.visible = false;
    wireGroup.visible = true;
    opts.onBootProgress?.(0, false);
  }

  rafId = requestAnimationFrame(frame);

  return {
    setProgress(t: number) {
      targetProgress = THREE.MathUtils.clamp(t, 0, 1);
    },
    setLampOn(on: boolean) {
      lampOn = on;
    },
    setOverlayOpen(open: boolean) {
      overlayOpen = open;
    },
    setPointer(nx: number, ny: number) {
      ptrX = nx;
      ptrY = ny;
    },
    resize,
    skipBoot() {
      bootDone = true;
      bootTime = 10;
      roomGroup.visible = true;
      wireGroup.visible = false;
      (scene.background as THREE.Color).copy(roomBg);
      hemi.intensity = 0.72;
      moonLight.intensity = 1.25;
      fillLight.intensity = 0.65;
      opts.onBootProgress?.(1, true);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
