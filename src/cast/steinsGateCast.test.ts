import assert from "node:assert/strict";
import { describe, it } from "node:test";
import * as THREE from "three";
import {
  CAST_BY_ID,
  CAST_LIST,
  EMOTION_LIST,
  GESTURE_LIST,
  buildCastFace,
  buildCastPose,
  estimatedHeightMeters,
  getLineupLayout,
} from "./steinsGateCast.ts";
import { solvePose } from "../kit/skeleton.ts";

describe("Steins;Gate Expanded 9-Character Cast, 7 Gestures & 12 Fast-Cut Expressions", () => {
  it("preserves exact PDF height ordering across all 9 characters (Mr. Braun 182 down to Faris 143)", () => {
    const orderedIds = ["braun", "rounder", "okabe", "moeka", "daru", "luka", "kurisu", "mayuri", "faris"] as const;
    const heights = orderedIds.map((id) => estimatedHeightMeters(CAST_BY_ID[id]));
    for (let i = 0; i < heights.length - 1; i++) {
      assert.ok(
        heights[i] > heights[i + 1],
        `${orderedIds[i]} (${heights[i].toFixed(3)}m) must be taller than ${orderedIds[i + 1]} (${heights[i + 1].toFixed(3)}m)`
      );
    }
    assert.ok(Math.abs(estimatedHeightMeters(CAST_BY_ID.braun) - 1.82) < 0.02);
    assert.ok(Math.abs(estimatedHeightMeters(CAST_BY_ID.rounder) - 1.81) < 0.02);
    assert.ok(Math.abs(estimatedHeightMeters(CAST_BY_ID.okabe) - 1.77) < 0.02);
    assert.ok(Math.abs(estimatedHeightMeters(CAST_BY_ID.moeka) - 1.67) < 0.02);
    assert.ok(Math.abs(estimatedHeightMeters(CAST_BY_ID.daru) - 1.64) < 0.02);
    assert.ok(Math.abs(estimatedHeightMeters(CAST_BY_ID.luka) - 1.61) < 0.02);
    assert.ok(Math.abs(estimatedHeightMeters(CAST_BY_ID.kurisu) - 1.6) < 0.02);
    assert.ok(Math.abs(estimatedHeightMeters(CAST_BY_ID.mayuri) - 1.52) < 0.02);
    assert.ok(Math.abs(estimatedHeightMeters(CAST_BY_ID.faris) - 1.43) < 0.02);
  });

  it("computes clean lineup layouts for All (9), Core Lab (4), and New Cast (5)", () => {
    const all = getLineupLayout("all");
    const core = getLineupLayout("core");
    const expanded = getLineupLayout("expanded");
    assert.equal(all.length, 9);
    assert.equal(core.length, 4);
    assert.equal(expanded.length, 5);
    // All 9 sorted ascending height (Faris -> Mr. Braun) and strictly increasing X
    for (let i = 0; i < all.length - 1; i++) {
      assert.ok(all[i].member.heightCm <= all[i + 1].member.heightCm);
      assert.ok(all[i].x < all[i + 1].x);
    }
  });

  it("implements PDF Page 3 fast-cut dramatic facial cues for Okabe, Kurisu, Mayuri & Daru", () => {
    const okabeDesp = buildCastFace("okabe", "desperation");
    assert.equal(okabeDesp.eyeBags, true);
    assert.equal(okabeDesp.mouth, "grit");

    const okabeDefeat = buildCastFace("okabe", "defeat");
    assert.equal(okabeDefeat.gloomShade, true);
    assert.equal(okabeDefeat.eyeBags, true);
    assert.ok((okabeDefeat.lid ?? 1) <= 0.4);

    const okabeHorror = buildCastFace("okabe", "horror");
    assert.equal(okabeHorror.paleTerror, true);
    assert.equal(okabeHorror.shockShrink, true);
    assert.equal(okabeHorror.mouth, "gasp");

    const kurisuStill = buildCastFace("kurisu", "stillness");
    assert.equal(kurisuStill.eyes, "closed");
    assert.equal(kurisuStill.mouth, "slack");
    assert.equal(kurisuStill.blush, undefined);

    const mayuriDread = buildCastFace("mayuri", "defeat");
    assert.equal(mayuriDread.tears, true);
    assert.ok((mayuriDread.look?.[1] ?? 0) < -0.2);
  });

  it("assigns signature props: Okabe flip phone, Luka pager, Moeka glowing phone, Rounder suppressed SMG", () => {
    const okabeSig = buildCastPose("okabe", { atD: [0, 0], turn: 0, gesture: "signature", emotion: "default", frame: 0 });
    assert.equal(okabeSig.heldProp?.kind, "flipPhone");
    assert.ok(Math.sin(okabeSig.heldProp?.yaw ?? 0) > 0.85);

    const lukaSig = buildCastPose("luka", { atD: [0, 0], turn: 0, gesture: "signature", emotion: "default", frame: 0 });
    assert.equal(lukaSig.heldProp?.kind, "pager");

    const moekaSig = buildCastPose("moeka", { atD: [0, 0], turn: 0, gesture: "signature", emotion: "default", frame: 0 });
    assert.equal(moekaSig.heldProp?.kind, "glowPhone");

    const rounderSig = buildCastPose("rounder", { atD: [0, 0], turn: 0, gesture: "signature", emotion: "default", frame: 0 });
    assert.equal(rounderSig.heldProp?.kind, "suppressedSmg");
  });

  it("solves clean finite 2-bone IK across all 9 × 7 × 12 = 756 cast/gesture/emotion combos", () => {
    const toCam = new THREE.Vector3(0, 0.1, 1).normalize();
    let count = 0;

    for (const member of CAST_LIST) {
      const bodyW = (member.style.width ?? 1) + (member.style.belly ?? 0) * 0.25;
      const hs: [number, number] = member.style.headScale ?? [1, 1];
      for (const g of GESTURE_LIST) {
        for (const e of EMOTION_LIST) {
          const pose = buildCastPose(member.id, {
            atD: [member.lineupX * 2, 0],
            turn: member.lineupTurn,
            gesture: g.id,
            emotion: e.id,
            frame: g.id === "walk" ? 9 : 0,
            time: 1.2,
            blink: 0,
            clothSway: { midX: 0.1, midZ: -0.04, tipX: 0.16, tipZ: -0.07, billow: 0.12, phase: 1.2 },
          });
          const jt = solvePose(pose, toCam, bodyW, hs);

          for (const v of [
            jt.head,
            jt.shoulderR,
            jt.elbowR,
            jt.handR,
            jt.shoulderL,
            jt.elbowL,
            jt.handL,
            jt.hipR,
            jt.kneeR,
            jt.ankleR,
            jt.hipL,
            jt.kneeL,
            jt.ankleL,
          ]) {
            assert.ok(Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z));
          }

          if (g.id !== "walk") {
            assert.ok(Math.abs(jt.ankleR.y - jt.ankleL.y) < 0.02);
          }

          if (member.id === "daru") {
            const chestC = jt.spine(0.45).p;
            const dR = Math.hypot(jt.handR.x - chestC.x, jt.handR.z - chestC.z);
            const dL = Math.hypot(jt.handL.x - chestC.x, jt.handL.z - chestC.z);
            assert.ok(dR > 0.65, `Daru right hand clears belly in ${g.id}`);
            assert.ok(dL > 0.65, `Daru left hand clears belly in ${g.id}`);
          }
          count++;
        }
      }
    }
    assert.equal(count, 9 * 7 * 12);
  });
});
