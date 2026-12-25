const STRIDE_PX = 14;
const STEP_MS = 400;

export function walkingPose(distance: number, elapsed: number) {
  const steps = Math.max(1, Math.round(distance / STRIDE_PX));
  const progress = Math.min(1, elapsed / (steps * STEP_MS));
  const sway = progress === 1 ? 0 : Math.sin(progress * steps * Math.PI);
  return {
    progress,
    lift: Math.round(3 * Math.abs(sway)),
    tilt: 4 * sway,
  };
}
