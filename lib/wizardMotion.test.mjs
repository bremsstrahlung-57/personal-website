import test from "node:test";
import assert from "node:assert/strict";
import { walkingPose } from "./wizardMotion.ts";

test("the wizard travels at a steady pace and leans on alternating steps", () => {
  const poses = [0, 200, 400, 600, 800].map(ms => walkingPose(28, ms));
  assert.deepEqual(poses.map(pose => pose.progress), [0, 0.25, 0.5, 0.75, 1]);
  assert.deepEqual(poses.map(pose => pose.lift), [0, 3, 0, 3, 0]);
  assert.equal(poses[1].tilt, -poses[3].tilt);
});

test("even a short walk ends upright without overshooting after a delayed frame", () => {
  assert.deepEqual(walkingPose(2, 500), { progress: 1, lift: 0, tilt: 0 });
});
