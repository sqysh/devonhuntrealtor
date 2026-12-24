import type { Face } from "./face";
import { clamp, type Pt } from "./math";

// His eyes when no move owns them: blinks now and then, follows the cursor (or looks around with no recent cursor), blink-pops
// when someone clicks elsewhere, and glances at taps on touch screens. Split out of rig.ts; `locked` is true while a move owns them.
export const createEyes = (face: Face, locked: () => boolean) => {
  let nextBlink = 0;
  let nextIdleLook = 0;
  let glanceUntil = 0;
  let pointer: (Pt & { at: number }) | null = null;
  const timers: ReturnType<typeof setTimeout>[] = [];

  // Effects a new move shouldn't cancel (blinks, glances)
  const fx = (ms: number, fn: () => void) => {
    timers.push(setTimeout(fn, ms));
    if (timers.length > 32) timers.splice(0, 16);
  };
  const ifFree = (fn: () => void) => () => {
    if (!locked()) fn();
  };
  const look = (x: number, y: number) => {
    face.lookX.t = x;
    face.lookY.t = y;
  };

  return {
    fx,
    look,
    reset(now: number) {
      nextBlink = now + 2500;
      nextIdleLook = now + 3000;
    },
    dispose() {
      timers.forEach(clearTimeout);
    },
    setPointer(x: number, y: number) {
      pointer = { x, y, at: performance.now() };
    },
    idle(now: number, toScreen: ((p: Pt) => Pt | null) | null) {
      if (now > nextBlink) {
        face.eyeOpen.t = 0.06;
        fx(
          110,
          ifFree(() => (face.eyeOpen.t = 1)),
        );
        nextBlink = now + 2500 + Math.random() * 2500;
      }
      if (now < glanceUntil) return;
      if (pointer && now - pointer.at < 4000 && toScreen) {
        const e = toScreen({ x: 120, y: 105 });
        if (e)
          look(
            clamp((pointer.x - e.x) / 260, -1, 1) * 7,
            clamp((pointer.y - e.y) / 260, -1, 1) * 4,
          );
      } else if (now > nextIdleLook) {
        face.lookX.t = -7;
        fx(
          900,
          ifFree(() => (face.lookX.t = 7)),
        );
        fx(
          1800,
          ifFree(() => (face.lookX.t = 0)),
        );
        nextIdleLook = now + 5000 + Math.random() * 2000;
      }
    },
    startle() {
      if (locked()) return;
      face.eyeOpen.t = 0.06;
      fx(
        70,
        ifFree(() => (face.eyeOpen.t = 1.12)),
      );
      fx(
        240,
        ifFree(() => (face.eyeOpen.t = 1)),
      );
    },
    glance(x: number, y: number, toScreen: ((p: Pt) => Pt | null) | null) {
      if (locked() || !toScreen) return;
      const e = toScreen({ x: 120, y: 105 });
      if (!e) return;
      look(
        clamp((x - e.x) / (innerWidth / 2), -1, 1) * 7,
        clamp((y - e.y) / (innerHeight / 2), -1, 1) * 4,
      );
      glanceUntil = performance.now() + 900;
      fx(
        900,
        ifFree(() => look(0, 0)),
      );
    },
  };
};
