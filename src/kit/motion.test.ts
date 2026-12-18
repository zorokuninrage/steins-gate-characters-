import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import {
  STEP_F,
  anticipationDip,
  landingSquash,
  parabolicBounce,
  walkCycle,
} from "./motion";
import { solvePose, type Pose3 } from "./skeleton";
import {
  applySoftFloorDrape,
  averageSeamNormals,
  computeForearmPropQuaternion,
} from "./build";
import { faceTexCacheKey } from "./paint";
import { CAST_BY_ID } from "../cast/steinsGateCast";

function makeBasePose(handRY: number, handLY: number): Pose3 {
  return {
    hips: [0, 1.21, 0],
    turn: 0,
    footR: { p: [-0.17, 0.034, 0], heading: 0 },
    footL: { p: [0.17, 0.034, 0], heading: 0 },
    handR: [-0.45, handRY, 0.25],
    handL: [0.45, handLY, 0.25],
    face: { eyes: "arc", mouth: "smile" },
  };
}

test("solvePose subtly lifts shoulderR and shoulderL when target hands rise above shoulder height", () => {
  const cam = new THREE.Vector3(0, 1.8, 6);
  const low = solvePose(makeBasePose(1.4, 1.4), cam);
  const highR = solvePose(makeBasePose(2.65, 1.4), cam);
  const highL = solvePose(makeBasePose(1.4, 2.7), cam);

  assert.ok(highR.shoulderR.y > low.shoulderR.y + 0.03, "right shoulder should elevate when right hand rises");
  assert.ok(highR.shoulderR.y - low.shoulderR.y <= 0.086, "shoulder lift remains subtle and clamped");
  assert.ok(Math.abs(highR.shoulderL.y - low.shoulderL.y) < 1e-6, "left shoulder stays unchanged when only right hand rises");

  assert.ok(highL.shoulderL.y > low.shoulderL.y + 0.03, "left shoulder should elevate when left hand rises");
  assert.ok(Math.abs(highL.shoulderR.y - low.shoulderR.y) < 1e-6, "right shoulder stays unchanged when only left hand rises");
});

test("walkCycle shifts hips laterally over planted stance foot and counter-twists torso", () => {
  const period = STEP_F * 2;
  // turn = 0 -> right vector is (-1, 0, 0), so planted right foot is at x < 0, left foot at x > 0
  const rightMidStance = walkCycle([0, 0], 0, period * 0.25, 1.21, 0.52, 0.2);
  const leftMidStance = walkCycle([0, 0], 0, period * 0.75, 1.21, 0.52, 0.2);

  assert.ok(rightMidStance.hipShift > 0.05, "hipShift positive during right stance");
  assert.ok(rightMidStance.hips[0] < -0.05, "hips shift toward planted right foot (-x when turn=0)");
  assert.ok(leftMidStance.hipShift < -0.05, "hipShift negative during left stance");
  assert.ok(leftMidStance.hips[0] > 0.05, "hips shift toward planted left foot (+x when turn=0)");

  const rightForward = walkCycle([0, 0], 0, 0, 1.21, 0.52, 0.2);
  const leftForward = walkCycle([0, 0], 0, period * 0.5, 1.21, 0.52, 0.2);
  assert.ok(rightForward.forwardR > 0.9 && rightForward.torsoTwist < -0.05, "torso counter-twists opposite right leg forward");
  assert.ok(leftForward.forwardR < -0.9 && leftForward.torsoTwist > 0.05, "torso counter-twists opposite left leg forward");
});

test("parabolicBounce is pure, deterministic, non-negative, and damps floor bounces", () => {
  const g = 10;
  const opts = { y0: 2.0, vy0: 0, gravity: g, restitution: 0.5, minBounceVel: 0.05 };
  const t0 = parabolicBounce(0, opts);
  assert.equal(t0.y, 2.0);
  assert.equal(t0.bounceCount, 0);

  // First impact at sqrt(2*2/10) = sqrt(0.4) ≈ 0.6324555s; rebound v1 = sqrt(40)*0.5, apex at tHit + v1/g -> height = y0 * e^2 = 0.5
  const tHit = Math.sqrt(0.4);
  const v1 = Math.sqrt(40) * 0.5;
  const apex1 = parabolicBounce(tHit + v1 / g, opts);
  assert.equal(apex1.bounceCount, 1);
  assert.ok(Math.abs(apex1.y - 0.5) < 1e-6, `expected bounce apex 0.5, got ${apex1.y}`);
  assert.ok(Math.abs(apex1.vy) < 1e-6);

  // Never goes below floor and settles smoothly
  for (let t = 0; t <= 4; t += 0.07) {
    const s = parabolicBounce(t, opts);
    assert.ok(s.y >= 0, `height dipped below floor at t=${t}`);
  }
  const settled = parabolicBounce(10, opts);
  assert.equal(settled.grounded, true);
  assert.equal(settled.y, 0);
  assert.equal(settled.vy, 0);
});

test("anticipationDip dips smoothly below zero before launch and returns cleanly to zero", () => {
  assert.equal(anticipationDip(0), 0);
  assert.equal(anticipationDip(1), 0);
  const peak = anticipationDip(0.62, { depth: 0.2, peakAt: 0.62 });
  assert.ok(Math.abs(peak + 0.2) < 1e-6, `expected -0.2 at peak, got ${peak}`);
  for (let i = 1; i < 20; i++) {
    const v = anticipationDip(i / 20, { depth: 0.2 });
    assert.ok(v <= 0 && v >= -0.200001);
  }
});

test("landingSquash preserves volume (sx * sy * sz === 1) across the entire impact curve", () => {
  assert.deepEqual(landingSquash(0), [1, 1, 1]);
  assert.deepEqual(landingSquash(1), [1, 1, 1]);

  const atPeak = landingSquash(0.22, { impact: 0.25, peakAt: 0.22 });
  assert.ok(atPeak[1] < 0.76, "vertical scale compresses on landing");
  assert.ok(atPeak[0] > 1.1 && atPeak[2] > 1.1, "horizontal axes widen to preserve volume");

  for (let i = 0; i <= 40; i++) {
    const [sx, sy, sz] = landingSquash(i / 40, { impact: 0.25 });
    const volume = sx * sy * sz;
    assert.ok(Math.abs(volume - 1) < 1e-9, `volume drift at t=${i / 40}: ${volume}`);
    assert.equal(sx, sz);
  }
});

test("applySoftFloorDrape pools softly over bottom 0.08D band without dropping below floorY", () => {
  const floorY = 0.035;
  const above = applySoftFloorDrape(new THREE.Vector3(0.5, floorY + 0.12, 0), 1, 0, floorY, 0.08);
  assert.equal(above.x, 0.5, "vertices above 0.08D band stay untouched");

  const midBand = applySoftFloorDrape(new THREE.Vector3(0.5, floorY + 0.04, 0), 1, 0, floorY, 0.08);
  assert.ok(midBand.x > 0.5, "vertices inside bottom 0.08D band ease outward smoothly");
  assert.ok(midBand.y >= floorY, "mid-band vertex stays above floorY");

  const below = applySoftFloorDrape(new THREE.Vector3(0.5, floorY - 0.1, 0), 1, 0, floorY, 0.08);
  assert.equal(below.y, floorY, "vertices below floorY clamp cleanly to floorY");
  assert.ok(below.x > midBand.x, "vertices deeper below floorY flare further outward");
});

test("averageSeamNormals welds i=0 and i=cols normals on every row", () => {
  const cols = 4;
  const rows = 2;
  const ge = new THREE.BufferGeometry();
  const nArr = new Float32Array((rows + 1) * (cols + 1) * 3);
  for (let j = 0; j <= rows; j++) {
    const idx0 = j * (cols + 1);
    const idx1 = idx0 + cols;
    // Intentionally divergent normals at seam edges
    nArr[idx0 * 3] = 0.3;
    nArr[idx0 * 3 + 1] = 0;
    nArr[idx0 * 3 + 2] = -0.95;
    nArr[idx1 * 3] = -0.3;
    nArr[idx1 * 3 + 1] = 0;
    nArr[idx1 * 3 + 2] = -0.95;
  }
  ge.setAttribute("normal", new THREE.BufferAttribute(nArr, 3));
  averageSeamNormals(ge, rows, cols);

  const norm = ge.attributes.normal as THREE.BufferAttribute;
  for (let j = 0; j <= rows; j++) {
    const idx0 = j * (cols + 1);
    const idx1 = idx0 + cols;
    assert.ok(Math.abs(norm.getX(idx0) - norm.getX(idx1)) < 1e-6);
    assert.ok(Math.abs(norm.getY(idx0) - norm.getY(idx1)) < 1e-6);
    assert.ok(Math.abs(norm.getZ(idx0) - norm.getZ(idx1)) < 1e-6);
    assert.ok(Math.abs(norm.getZ(idx0) + 1) < 1e-5, "averaged seam normal points straight back (-z)");
  }
});

test("computeForearmPropQuaternion aligns local +z along forearm (hand - elbow) and applies wrist-local offsets", () => {
  const elbow = new THREE.Vector3(0, 1.0, 0);
  const hand = new THREE.Vector3(0.4, 1.2, 0.8);
  const forearmDir = hand.clone().sub(elbow).normalize();

  const qBase = computeForearmPropQuaternion(elbow, hand, new THREE.Vector3(0, 0, 1), 0, 0, 0);
  const localZ = new THREE.Vector3(0, 0, 1).applyQuaternion(qBase);
  assert.ok(localZ.distanceTo(forearmDir) < 1e-6, "base prop +z aligns with forearm direction");

  const qYaw = computeForearmPropQuaternion(elbow, hand, new THREE.Vector3(0, 0, 1), Math.PI / 2, 0, 0);
  const rotatedZ = new THREE.Vector3(0, 0, 1).applyQuaternion(qYaw);
  assert.ok(Math.abs(rotatedZ.dot(forearmDir)) < 1e-5, "90-degree wrist-local yaw rotates +z perpendicular to forearm");
});

test("faceTexCacheKey includes face.talk viseme parameters", () => {
  const kClosed = faceTexCacheKey(
    { eyes: "sharp", mouth: "talk", talk: { w: 0.14, h: 0.01, teeth: 0, tongue: 0, round: 0.2 } },
    0,
    0,
    1,
    "#FCEEE5"
  );
  const kWide = faceTexCacheKey(
    { eyes: "sharp", mouth: "talk", talk: { w: 0.2, h: 0.12, teeth: 0.5, tongue: 0.6, round: 0.1 } },
    0,
    0,
    1,
    "#FCEEE5"
  );
  const kRound = faceTexCacheKey(
    { eyes: "sharp", mouth: "talk", talk: { w: 0.1, h: 0.1, teeth: 0.1, tongue: 0.2, round: 0.9 } },
    0,
    0,
    1,
    "#FCEEE5"
  );
  assert.notEqual(kClosed, kWide, "different mouth heights produce distinct faceTex cache keys");
  assert.notEqual(kWide, kRound, "different mouth roundness/widths produce distinct faceTex cache keys");
});

test("SERN Rounder contrast/rimLight and Faris/Luka outlined #EAE5DC sock legs are configured", () => {
  const rounder = CAST_BY_ID.rounder.style;
  assert.ok((rounder.rimLight ?? 0) >= 0.3, `expected Rounder rimLight ~0.32, got ${rounder.rimLight}`);
  const vest = rounder.clothes.find((l) => l.t === "tacticalVest");
  assert.ok(vest && vest.t === "tacticalVest");
  assert.equal(vest.color, "#2C303C");
  assert.equal(vest.strap, "#3E4454");
  assert.equal(vest.pouch, "#3E4454");

  assert.equal(CAST_BY_ID.faris.style.legColor, "#EAE5DC");
  assert.equal(CAST_BY_ID.faris.style.legOutline, true);
  assert.equal(CAST_BY_ID.luka.style.legColor, "#EAE5DC");
  assert.equal(CAST_BY_ID.luka.style.legOutline, true);
});

