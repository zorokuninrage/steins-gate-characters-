// Future Gadget Lab — Dynamic Cast Inspection Stage (supports 4, 5, and 9-character lineups)
// Procedural honey-oak plank floor, dynamic brass medallions, Worldline drafting wall,
// painted 3D Nixie Tube Divergence Meter (1.048596), and warm standing lab lamp.
import * as THREE from "three";
import { getLineupLayout, type LineupSlot } from "../cast/steinsGateCast";
import { INK } from "../kit/paint";
import { paintedWood } from "../kit/paintedWood";
import { LAMP_WORLD_POS, type LightingPreset } from "./lightingPresets";

export interface CastStage {
  group: THREE.Group;
  heightChart: THREE.Group;
  lampBulbMat: THREE.MeshStandardMaterial;
  lampPoint: THREE.PointLight;
  applyLighting: (preset: LightingPreset) => void;
  updateRoster: (slots: LineupSlot[], isNight: boolean) => void;
  dispose: () => void;
}

function getWallWidthForCount(count: number): number {
  if (count >= 8) return 9.6;
  if (count === 5) return 6.2;
  return 5.6;
}

/** Draw a crisp architectural height-comparison wall (100–200 cm) matching the active lineup slots. */
function createHeightChartTexture(slots: LineupSlot[], wallW: number, isNight: boolean): THREE.CanvasTexture {
  const W = wallW > 6.8 ? 2560 : 2048;
  const H = 1024;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = isNight ? "#323D58" : "#F6F1E8";
  ctx.fillRect(0, 0, W, H);

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, isNight ? "rgba(20,27,44,0.34)" : "rgba(212,198,178,0.24)");
  grad.addColorStop(0.65, "rgba(0,0,0,0)");
  grad.addColorStop(1, isNight ? "rgba(14,18,30,0.42)" : "rgba(178,162,138,0.25)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  const wallH = 2.4;
  const toY = (m: number) => H * (1 - m / wallH);
  const toX = (m: number) => W * ((m + wallW / 2) / wallW);

  const inkSoft = isNight ? "rgba(216, 226, 245, 0.18)" : "rgba(50, 29, 38, 0.12)";
  const inkMed = isNight ? "rgba(225, 234, 250, 0.44)" : "rgba(50, 29, 38, 0.34)";
  const inkBold = isNight ? "rgba(244, 247, 255, 0.86)" : "rgba(50, 29, 38, 0.78)";

  // Architectural drafting header strip along top of board
  ctx.fillStyle = isNight ? "rgba(20, 26, 42, 0.48)" : "rgba(50, 29, 38, 0.05)";
  ctx.fillRect(0, 0, W, 62);
  ctx.strokeStyle = inkSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 62);
  ctx.lineTo(W, 62);
  ctx.stroke();

  ctx.fillStyle = inkMed;
  ctx.font = "600 20px 'JetBrains Mono', monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(`FUTURE GADGET LABORATORY · AKIHABARA (${slots.length} CAST)`, 58, 32);

  ctx.textAlign = "right";
  ctx.fillStyle = isNight ? "#FFB86B" : "#9E5C2E";
  ctx.fillText("WORLDLINE 1.048596 · STEINS;GATE", W - 58, 32);

  // 10 cm minor grid lines from 20 cm to 210 cm
  for (let cm = 20; cm <= 210; cm += 10) {
    const y = toY(cm / 100);
    const isMajor = cm % 50 === 0 || cm === 160 || cm === 170 || cm === 180;
    ctx.strokeStyle = isMajor ? inkMed : inkSoft;
    ctx.lineWidth = isMajor ? 2.4 : 1.2;
    ctx.beginPath();
    ctx.moveTo(120, y);
    ctx.lineTo(W - 140, y);
    ctx.stroke();

    if (cm >= 140 && cm <= 190) {
      ctx.fillStyle = isMajor ? inkBold : inkMed;
      ctx.font = "600 22px 'JetBrains Mono', monospace";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(`${cm}`, 104, y);
      ctx.textAlign = "left";
      ctx.fillText(`${cm} cm`, W - 126, y);
    }
  }

  const isDense = slots.length >= 8;
  const tickHalf = isDense ? 66 : 102;

  // Exact cast member height ticks & subtle vertical stance guides
  for (const slot of slots) {
    const m = slot.member;
    const x = toX(slot.x);
    const yTop = toY(m.heightCm / 100);

    ctx.save();
    ctx.strokeStyle = isNight ? "rgba(216, 226, 245, 0.12)" : "rgba(50, 29, 38, 0.08)";
    ctx.setLineDash([8, 10]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, toY(0.05));
    ctx.lineTo(x, toY(2.02));
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = m.accentHex;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(x - tickHalf, yTop);
    ctx.lineTo(x + tickHalf, yTop);
    ctx.stroke();

    ctx.fillStyle = inkMed;
    ctx.font = isDense ? "600 18px 'JetBrains Mono', monospace" : "600 21px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(`${m.labNumber} · ${m.heightCm} CM`, x, toY(1.98));

    ctx.fillStyle = inkBold;
    ctx.font = isDense ? "700 24px 'Plus Jakarta Sans', sans-serif" : "700 28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(m.shortName.toUpperCase(), x, toY(2.07));
  }

  // Baseboard shadow trim
  ctx.fillStyle = isNight ? "#222A3E" : "#C9BCA9";
  ctx.fillRect(0, H - 38, W, 38);
  ctx.fillStyle = INK;
  ctx.fillRect(0, H - 40, W, 4);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Painted studio floor medallion disk sitting flush beneath each cast member. */
function createMedallionTexture(labNumber: string, accentHex: string): THREE.CanvasTexture {
  const N = 256;
  const c = document.createElement("canvas");
  c.width = N;
  c.height = N;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, N, N);

  const cx = N / 2;
  const cy = N / 2;

  ctx.fillStyle = "rgba(50, 29, 38, 0.075)";
  ctx.beginPath();
  ctx.arc(cx, cy, 114, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(186, 146, 86, 0.72)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 114, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = accentHex;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 102, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.strokeStyle = "rgba(50, 29, 38, 0.32)";
  ctx.lineWidth = 2;
  for (let a = 0; a < 8; a++) {
    const rad = (a * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * 104, cy + Math.sin(rad) * 104);
    ctx.lineTo(cx + Math.cos(rad) * 114, cy + Math.sin(rad) * 114);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(50, 29, 38, 0.56)";
  ctx.font = "700 22px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(labNumber, cx, cy + 84);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Glowing warm-amber Nixie digit texture for each of the 8 Divergence Meter tubes ("1.048596"). */
function createNixieDigitTexture(ch: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 192;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#160C08";
  ctx.fillRect(0, 0, 128, 192);

  ctx.strokeStyle = "rgba(255, 160, 80, 0.12)";
  ctx.lineWidth = 2;
  for (let y = 24; y < 172; y += 18) {
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(112, y);
    ctx.stroke();
  }

  const g = ctx.createRadialGradient(64, 98, 6, 64, 98, 68);
  g.addColorStop(0, "rgba(255, 150, 48, 0.55)");
  g.addColorStop(0.5, "rgba(255, 92, 18, 0.24)");
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 192);

  ctx.shadowColor = "#FF6A14";
  ctx.shadowBlur = 18;
  ctx.fillStyle = "#FFD188";
  ctx.font = "700 108px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(ch, 64, ch === "." ? 128 : 100);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Soft radial contact-occlusion shadow texture for grounding studio props (table & lamp). */
function createPropShadowTexture(): THREE.CanvasTexture {
  const N = 128;
  const c = document.createElement("canvas");
  c.width = N;
  c.height = N;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(N / 2, N / 2, 4, N / 2, N / 2, N / 2);
  g.addColorStop(0, "rgba(38, 22, 34, 0.56)");
  g.addColorStop(0.55, "rgba(38, 22, 34, 0.24)");
  g.addColorStop(1, "rgba(38, 22, 34, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, N, N);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createCastStage(): CastStage {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];

  // 1. Honey-oak painted wooden floor (Future Gadget Lab floorboards — wide enough for 9 characters)
  const floorMat = paintedWood({
    base: "#D7B489",
    seam: "#5C402E",
    width: 0.22,
    len: 2.4,
    metres: 2.2,
    grain: 0.85,
    variation: 0.065,
    rough: 0.86,
    relief: 0.012,
    seed: 19,
  });
  const floorGeo = new THREE.PlaneGeometry(18, 14);
  floorGeo.rotateX(-Math.PI / 2);
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.position.set(0, 0, 0.5);
  floor.receiveShadow = true;
  group.add(floor);
  disposables.push(floorGeo, floorMat);

  // Subtle dark plum studio framing line along front of lineup (scales with wall width)
  const stripGeo = new THREE.PlaneGeometry(5.2, 0.026);
  stripGeo.rotateX(-Math.PI / 2);
  const stripMat = new THREE.MeshBasicMaterial({
    color: "#321D26",
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
  });
  const strip = new THREE.Mesh(stripGeo, stripMat);
  strip.position.set(0, 0.002, 0.58);
  group.add(strip);
  disposables.push(stripGeo, stripMat);

  // Dynamic turntable floor medallions container
  const medGeo = new THREE.PlaneGeometry(0.76, 0.76);
  medGeo.rotateX(-Math.PI / 2);
  disposables.push(medGeo);
  const medallionGroup = new THREE.Group();
  group.add(medallionGroup);
  let medallionDisposables: { dispose: () => void }[] = [];

  // 2. Architectural Height Comparison & Worldline Drafting Wall (dynamic width for 4 / 5 / 9 cast)
  const heightChart = new THREE.Group();
  const wallGeo = new THREE.PlaneGeometry(5.6, 2.4);
  const wallMat = new THREE.MeshStandardMaterial({
    roughness: 0.92,
    metalness: 0.0,
  });
  const wallMesh = new THREE.Mesh(wallGeo, wallMat);
  wallMesh.position.set(0, 1.2, -0.95);
  wallMesh.receiveShadow = true;
  heightChart.add(wallMesh);
  disposables.push(wallGeo, wallMat);

  const postMat = paintedWood({
    base: "#7A5B44",
    seam: "#3B281E",
    width: 0.14,
    metres: 1.4,
    vertical: true,
    rough: 0.8,
    seed: 31,
  });
  const postGeo = new THREE.BoxGeometry(0.085, 2.46, 0.09);
  const capGeo = new THREE.BoxGeometry(5.82, 0.075, 0.11);
  const postL = new THREE.Mesh(postGeo, postMat);
  postL.position.set(-2.84, 1.23, -0.94);
  const postR = new THREE.Mesh(postGeo, postMat);
  postR.position.set(2.84, 1.23, -0.94);
  const topCap = new THREE.Mesh(capGeo, postMat);
  topCap.position.set(0, 2.44, -0.93);
  heightChart.add(postL, postR, topCap);
  disposables.push(postGeo, capGeo, postMat);

  group.add(heightChart);

  // 3. Painted 3D Nixie Tube Divergence Meter ("1.048596") on wooden side pedestal (left side)
  const nixieGroup = new THREE.Group();
  const tableMat = paintedWood({
    base: "#8C684B",
    seam: "#432E20",
    width: 0.16,
    metres: 1.2,
    rough: 0.78,
    seed: 57,
  });
  const chassisMat = new THREE.MeshStandardMaterial({
    color: "#3A333E",
    roughness: 0.48,
    metalness: 0.52,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: "#C49A5A",
    roughness: 0.34,
    metalness: 0.68,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: "#FFEBD2",
    roughness: 0.15,
    metalness: 0.1,
    transparent: true,
    opacity: 0.34,
  });
  disposables.push(tableMat, chassisMat, brassMat, glassMat);

  const topBoardGeo = new THREE.BoxGeometry(0.56, 0.04, 0.32);
  const topBoard = new THREE.Mesh(topBoardGeo, tableMat);
  topBoard.position.y = 0.7;
  const shelfGeo = new THREE.BoxGeometry(0.48, 0.03, 0.26);
  const shelf = new THREE.Mesh(shelfGeo, tableMat);
  shelf.position.y = 0.26;
  const legGeo = new THREE.BoxGeometry(0.036, 0.7, 0.036);
  for (const lx of [-0.23, 0.23]) {
    for (const lz of [-0.11, 0.11]) {
      const leg = new THREE.Mesh(legGeo, tableMat);
      leg.position.set(lx, 0.35, lz);
      nixieGroup.add(leg);
    }
  }
  nixieGroup.add(topBoard, shelf);
  disposables.push(topBoardGeo, shelfGeo, legGeo);

  const boxGeo = new THREE.BoxGeometry(0.42, 0.075, 0.13);
  const meterBase = new THREE.Mesh(boxGeo, chassisMat);
  meterBase.position.set(0, 0.758, 0);
  const trimBarGeo = new THREE.BoxGeometry(0.426, 0.014, 0.134);
  const trimBar = new THREE.Mesh(trimBarGeo, brassMat);
  trimBar.position.set(0, 0.795, 0);
  nixieGroup.add(meterBase, trimBar);
  disposables.push(boxGeo, trimBarGeo);

  const digits = ["1", ".", "0", "4", "8", "5", "9", "6"];
  const tubeGlassGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.095, 14);
  const socketGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.016, 14);
  const digitCardGeo = new THREE.PlaneGeometry(0.03, 0.068);
  disposables.push(tubeGlassGeo, socketGeo, digitCardGeo);

  const nixieCardMats: THREE.MeshStandardMaterial[] = [];
  digits.forEach((ch, idx) => {
    const x = -0.168 + idx * 0.048;
    const sock = new THREE.Mesh(socketGeo, brassMat);
    sock.position.set(x, 0.806, 0);
    const glass = new THREE.Mesh(tubeGlassGeo, glassMat);
    glass.position.set(x, 0.858, 0);
    const dTex = createNixieDigitTexture(ch);
    const dMat = new THREE.MeshStandardMaterial({
      map: dTex,
      emissive: new THREE.Color("#FF8A30"),
      emissiveMap: dTex,
      emissiveIntensity: 1.5,
      roughness: 0.3,
    });
    nixieCardMats.push(dMat);
    disposables.push(dTex, dMat);
    const card = new THREE.Mesh(digitCardGeo, dMat);
    card.position.set(x, 0.856, 0.004);
    nixieGroup.add(sock, card, glass);
  });

  // Lower-shelf props: lab notebooks, Metal Upa, crimson soda can
  const book1Geo = new THREE.BoxGeometry(0.18, 0.026, 0.13);
  const book2Geo = new THREE.BoxGeometry(0.16, 0.022, 0.12);
  const book1Mat = new THREE.MeshStandardMaterial({ color: "#36544F", roughness: 0.82, metalness: 0.04 });
  const book2Mat = new THREE.MeshStandardMaterial({ color: "#DFD4BE", roughness: 0.86, metalness: 0.02 });
  const book1 = new THREE.Mesh(book1Geo, book1Mat);
  book1.position.set(-0.11, 0.288, 0.01);
  book1.rotation.y = 0.08;
  const book2 = new THREE.Mesh(book2Geo, book2Mat);
  book2.position.set(-0.105, 0.312, 0.006);
  book2.rotation.y = -0.14;

  const upaMat = new THREE.MeshStandardMaterial({ color: "#D6DCE8", roughness: 0.22, metalness: 0.82 });
  const upaBodyGeo = new THREE.SphereGeometry(0.036, 16, 12);
  const upaEarGeo = new THREE.ConeGeometry(0.012, 0.024, 10);
  const upaBody = new THREE.Mesh(upaBodyGeo, upaMat);
  upaBody.scale.set(1.06, 0.9, 1.0);
  upaBody.position.set(0.065, 0.307, 0.02);
  const upaEarL = new THREE.Mesh(upaEarGeo, upaMat);
  upaEarL.position.set(0.042, 0.34, 0.02);
  upaEarL.rotation.z = 0.36;
  const upaEarR = new THREE.Mesh(upaEarGeo, upaMat);
  upaEarR.position.set(0.088, 0.34, 0.02);
  upaEarR.rotation.z = -0.36;

  const canGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.084, 16);
  const canRimGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.008, 16);
  const canMat = new THREE.MeshStandardMaterial({ color: "#8E1D2F", roughness: 0.32, metalness: 0.45 });
  const canRimMat = new THREE.MeshStandardMaterial({ color: "#D9DDE4", roughness: 0.24, metalness: 0.78 });
  const sodaCan = new THREE.Mesh(canGeo, canMat);
  sodaCan.position.set(0.155, 0.317, -0.02);
  const sodaRim = new THREE.Mesh(canRimGeo, canRimMat);
  sodaRim.position.set(0.155, 0.362, -0.02);

  nixieGroup.add(book1, book2, upaBody, upaEarL, upaEarR, sodaCan, sodaRim);
  disposables.push(
    book1Geo,
    book2Geo,
    book1Mat,
    book2Mat,
    upaMat,
    upaBodyGeo,
    upaEarGeo,
    canGeo,
    canRimGeo,
    canMat,
    canRimMat
  );

  const propShadowTex = createPropShadowTexture();
  const propShadowMat = new THREE.MeshBasicMaterial({
    map: propShadowTex,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const tableShadowGeo = new THREE.PlaneGeometry(0.82, 0.56);
  tableShadowGeo.rotateX(-Math.PI / 2);
  const tableShadow = new THREE.Mesh(tableShadowGeo, propShadowMat);
  tableShadow.position.set(0, 0.003, 0);
  nixieGroup.add(tableShadow);
  disposables.push(propShadowTex, propShadowMat, tableShadowGeo);

  nixieGroup.position.set(-2.62, 0, -0.45);
  nixieGroup.rotation.y = 0.24;
  group.add(nixieGroup);

  const nixieLight = new THREE.PointLight("#FF8D3A", 0.35, 3.2, 1.8);
  nixieLight.position.set(-2.55, 0.92, -0.35);
  group.add(nixieLight);

  // 4. Standing Akihabara Lab Floor Lamp (right side)
  const lampGroup = new THREE.Group();
  const metalMat = new THREE.MeshStandardMaterial({
    color: "#3F3846",
    roughness: 0.42,
    metalness: 0.55,
  });
  const shadeMat = new THREE.MeshStandardMaterial({
    color: "#E8D7BC",
    roughness: 0.85,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: "#FFF2D6",
    emissive: new THREE.Color("#FFB85C"),
    emissiveIntensity: 0.15,
    roughness: 0.3,
  });

  const baseGeo = new THREE.CylinderGeometry(0.18, 0.21, 0.04, 24);
  const baseMesh = new THREE.Mesh(baseGeo, metalMat);
  baseMesh.position.y = 0.02;

  const poleGeo = new THREE.CylinderGeometry(0.018, 0.022, 1.72, 16);
  const poleMesh = new THREE.Mesh(poleGeo, metalMat);
  poleMesh.position.y = 0.88;

  const collarGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.05, 16);
  const collarMesh = new THREE.Mesh(collarGeo, brassMat);
  collarMesh.position.y = 1.72;

  const shadeGeo = new THREE.CylinderGeometry(0.13, 0.23, 0.24, 24, 1, true);
  const shadeMesh = new THREE.Mesh(shadeGeo, shadeMat);
  shadeMesh.position.y = 1.78;

  const bulbGeo = new THREE.SphereGeometry(0.055, 16, 12);
  const bulbMesh = new THREE.Mesh(bulbGeo, lampBulbMat);
  bulbMesh.position.y = 1.74;

  const lampShadowGeo = new THREE.PlaneGeometry(0.62, 0.62);
  lampShadowGeo.rotateX(-Math.PI / 2);
  const lampShadow = new THREE.Mesh(lampShadowGeo, propShadowMat);
  lampShadow.position.set(0, 0.003, 0);

  lampGroup.add(baseMesh, poleMesh, collarMesh, shadeMesh, bulbMesh, lampShadow);
  lampGroup.position.set(LAMP_WORLD_POS[0], 0, LAMP_WORLD_POS[2]);
  group.add(lampGroup);

  const lampPoint = new THREE.PointLight("#FFBD6B", 0, 8, 1.4);
  lampPoint.position.set(LAMP_WORLD_POS[0], LAMP_WORLD_POS[1], LAMP_WORLD_POS[2]);
  group.add(lampPoint);

  disposables.push(metalMat, shadeMat, lampBulbMat, baseGeo, poleGeo, collarGeo, shadeGeo, bulbGeo, lampShadowGeo);

  let currentSlots: LineupSlot[] = getLineupLayout("all");
  let currentIsNight = false;
  let activeWallTex: THREE.CanvasTexture | null = null;

  const rebuildWallTexture = () => {
    const wallW = getWallWidthForCount(currentSlots.length);
    const nextTex = createHeightChartTexture(currentSlots, wallW, currentIsNight);
    wallMat.map = nextTex;
    wallMat.needsUpdate = true;
    activeWallTex?.dispose();
    activeWallTex = nextTex;
  };

  const updateRoster = (slots: LineupSlot[], isNight: boolean) => {
    currentSlots = slots;
    currentIsNight = isNight;
    const wallW = getWallWidthForCount(slots.length);

    wallMesh.scale.x = wallW / 5.6;
    postL.position.x = -(wallW / 2 + 0.04);
    postR.position.x = wallW / 2 + 0.04;
    topCap.scale.x = (wallW + 0.22) / 5.82;
    strip.scale.x = (wallW - 0.4) / 5.2;

    const sideOffset = wallW / 2 + 0.14;
    nixieGroup.position.set(-Math.max(2.62, sideOffset - 0.16), 0, -0.45);
    nixieLight.position.set(nixieGroup.position.x + 0.07, 0.92, -0.35);

    const lampX = Math.max(LAMP_WORLD_POS[0], sideOffset - 0.05);
    lampGroup.position.set(lampX, 0, LAMP_WORLD_POS[2]);
    lampPoint.position.set(lampX, LAMP_WORLD_POS[1], LAMP_WORLD_POS[2]);

    rebuildWallTexture();

    // Rebuild floor medallions cleanly for active slots
    medallionGroup.clear();
    for (const d of medallionDisposables) d.dispose();
    medallionDisposables = [];

    for (const slot of slots) {
      const tex = createMedallionTexture(slot.member.labNumber, slot.member.accentHex);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      });
      const med = new THREE.Mesh(medGeo, mat);
      med.position.set(slot.x, 0.0025, 0);
      medallionGroup.add(med);
      medallionDisposables.push(tex, mat);
    }
  };

  // Initialize with full 9-character roster
  updateRoster(currentSlots, false);

  const applyLighting = (preset: LightingPreset) => {
    const isNight = preset.id === "night";
    if (isNight !== currentIsNight) {
      currentIsNight = isNight;
      rebuildWallTexture();
    }

    lampPoint.intensity = preset.lampIntensity;
    lampBulbMat.emissiveIntensity = preset.lampOn ? (isNight ? 2.4 : 1.1) : 0.1;
    shadeMat.emissive = new THREE.Color(preset.lampOn ? "#FFBA63" : "#000000");
    shadeMat.emissiveIntensity = preset.lampOn ? (isNight ? 0.55 : 0.22) : 0;

    nixieLight.intensity = isNight ? 1.4 : preset.id === "sunset" ? 0.85 : 0.32;
    const nixieEm = isNight ? 2.8 : preset.id === "sunset" ? 2.1 : 1.4;
    for (const m of nixieCardMats) {
      m.emissiveIntensity = nixieEm;
    }
  };

  return {
    group,
    heightChart,
    lampBulbMat,
    lampPoint,
    applyLighting,
    updateRoster,
    dispose: () => {
      activeWallTex?.dispose();
      for (const d of medallionDisposables) d.dispose();
      for (const d of disposables) d.dispose();
    },
  };
}
