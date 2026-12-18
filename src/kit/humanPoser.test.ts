import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { CAST_LIST, buildCastPose } from "../cast/steinsGateCast";
import {
  DEFAULT_HUMAN_RIG,
  POSTURE_LIST,
  applyHumanPosture,
  isDefaultHumanRig,
} from "./humanPoser";
import { solvePose } from "./skeleton";

const CAM_DIR = new THREE.Vector3(0, 0.2, 1).normalize();

test("all 8 human postures x 4 cast members produce finite IK joints with anchored heads", () => {
  for (const posture of POSTURE_LIST) {
    for (const member of CAST_LIST) {
      const base = buildCastPose(member.id, {
        atD: [member.lineupX / 0.5, 0],
        turn: member.lineupTurn,
        gesture: "signature",
        emotion: "default",
        frame: 0,
        blink: 0,
        time: 1.2,
      });
      const posed = applyHumanPosture(
        base,
        member.id,
        { ...DEFAULT_HUMAN_RIG, posture: posture.id },
        1.2,
        member.style.width ?? 1
      );
      const jt = solvePose(posed, CAM_DIR, member.style.width ?? 1);

      const joints = [
        jt.chin,
        jt.head,
        jt.headAxis,
        jt.shoulderR,
        jt.shoulderL,
        jt.elbowR,
        jt.elbowL,
        jt.handR,
        jt.handL,
        jt.kneeR,
        jt.kneeL,
        jt.ankleR,
        jt.ankleL,
      ];
      for (const p of joints) {
        assert.ok(
          Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z),
          `non-finite joint for ${member.id} in ${posture.id}`
        );
      }

      // Head stays rigidly neck-pivoted at ~0.455 D from chin even during extreme bows/climbs
      const neckDist = jt.head.distanceTo(jt.chin);
      assert.ok(
        neckDist > 0.42 && neckDist < 0.52,
        `head detached (${neckDist}) for ${member.id} in ${posture.id}`
      );
    }
  }
});

test("3-axis head sliders pitch, turn, tilt head and sync eye gaze", () => {
  const base = buildCastPose("okabe", {
    atD: [0, 0],
    turn: 0,
    gesture: "idle",
    emotion: "default",
    frame: 0,
    blink: 0,
    time: 0,
  });

  const lookDown = applyHumanPosture(base, "okabe", { ...DEFAULT_HUMAN_RIG, headNodDeg: 35 }, 0, 1);
  const lookUp = applyHumanPosture(base, "okabe", { ...DEFAULT_HUMAN_RIG, headNodDeg: -35 }, 0, 1);
  const jtDown = solvePose(lookDown, CAM_DIR, 1);
  const jtUp = solvePose(lookUp, CAM_DIR, 1);

  assert.ok(jtDown.headAxis.z > 0.35, "nodding down tilts head axis forward (+z)");
  assert.ok(jtUp.headAxis.z < -0.35, "looking up tilts head axis backward (-z)");
  assert.ok((lookDown.face.look?.[1] ?? 0) < (lookUp.face.look?.[1] ?? 0), "eyes follow vertical nod");

  const turnRight = applyHumanPosture(base, "okabe", { ...DEFAULT_HUMAN_RIG, headTurnDeg: 45 }, 0, 1);
  assert.ok((turnRight.head?.turn ?? 0) > 0.6, "head turn rotates yaw");
  assert.ok((turnRight.face.look?.[0] ?? 0) > 0.3, "eye gaze leads head turn");
});

test("sit, kneel, and crouch drop hips significantly below standing; climb alternates feet & hands", () => {
  const base = buildCastPose("kurisu", {
    atD: [0, 0],
    turn: 0,
    gesture: "idle",
    emotion: "default",
    frame: 0,
    blink: 0,
    time: 0,
  });

  const sit = applyHumanPosture(base, "kurisu", { ...DEFAULT_HUMAN_RIG, posture: "sit" }, 0, 1);
  const kneel = applyHumanPosture(base, "kurisu", { ...DEFAULT_HUMAN_RIG, posture: "kneel" }, 0, 1);
  const crouch = applyHumanPosture(base, "kurisu", { ...DEFAULT_HUMAN_RIG, posture: "crouch" }, 0, 1);

  assert.ok(sit.hips[1] < 0.78, "sit lowers hips");
  assert.ok(kneel.hips[1] < 0.7, "kneel lowers hips");
  assert.ok(crouch.hips[1] < 0.65, "crouch lowers hips");

  const climbA = applyHumanPosture(base, "kurisu", { ...DEFAULT_HUMAN_RIG, posture: "climb" }, 0.3, 1);
  const climbB = applyHumanPosture(base, "kurisu", { ...DEFAULT_HUMAN_RIG, posture: "climb" }, 1.45, 1);
  const footDiffA = climbA.footR.p[1] - climbA.footL.p[1];
  const footDiffB = climbB.footR.p[1] - climbB.footL.p[1];
  assert.ok(footDiffA * footDiffB < 0, "climb alternates left and right feet over time");
  assert.ok((climbA.head?.pitch ?? 0) < -0.2, "climb pitches head upward toward next rung");
});

test("localLean leans along character forward direction even when rotated 90 degrees", () => {
  const base = buildCastPose("mayuri", {
    atD: [0, 0],
    turn: Math.PI / 2, // facing +X
    gesture: "idle",
    emotion: "default",
    frame: 0,
    blink: 0,
    time: 0,
  });
  const bowed = applyHumanPosture(base, "mayuri", { ...DEFAULT_HUMAN_RIG, posture: "bow" }, 0, 0.92);
  const jt = solvePose(bowed, CAM_DIR, 0.92, [1.04, 0.96]);
  assert.ok(jt.chin.x > bowed.hips[0] + 0.45, "bowing while facing +X leans spine toward +X");
  assert.equal(isDefaultHumanRig(DEFAULT_HUMAN_RIG), true);
});

test("hands, elbows, and forearms NEVER pierce any character's head/face across all 8 postures & extreme sliders", () => {
  const sliderCases = [
    { headTurnDeg: 0, headNodDeg: 0, headTiltDeg: 0, leanFwdDeg: 0, peekSideDeg: 0 },
    { headTurnDeg: 45, headNodDeg: -35, headTiltDeg: 25, leanFwdDeg: 35, peekSideDeg: 25 },
    { headTurnDeg: -45, headNodDeg: 35, headTiltDeg: -25, leanFwdDeg: -20, peekSideDeg: -30 },
  ];

  for (const posture of POSTURE_LIST) {
    for (const sliders of sliderCases) {
      for (const member of CAST_LIST) {
        const base = buildCastPose(member.id, {
          atD: [0, 0],
          turn: 0,
          gesture: "signature",
          emotion: "default",
          frame: 0,
          blink: 0,
          time: 0.7,
        });
        const posed = applyHumanPosture(
          base,
          member.id,
          { posture: posture.id, ...sliders },
          0.7,
          member.style.width ?? 1
        );
        const [hsx, hsy] = member.style.headScale ?? [1, 1];
        const jt = solvePose(
          posed,
          CAM_DIR,
          (member.style.width ?? 1) + (member.style.belly ?? 0) * 0.25,
          [hsx, hsy]
        );

        const rx = 0.5 * hsx;
        const ry = 0.5 * 0.93 * hsy;

        for (const [label, a, b] of [
          ["armR", jt.elbowR, jt.handR],
          ["armL", jt.elbowL, jt.handL],
        ] as const) {
          for (const frac of [0, 0.35, 0.7, 1]) {
            const p = a.clone().lerp(b, frac);
            const normDist = Math.hypot(
              (p.x - jt.head.x) / rx,
              (p.y - jt.head.y) / ry,
              (p.z - jt.head.z) / rx
            );
            assert.ok(
              normDist >= 1.0,
              `${member.id} ${label} (t=${frac}) pierced head (normDist=${normDist.toFixed(3)}) in ${posture.id}`
            );
          }
        }
      }
    }
  }
});

