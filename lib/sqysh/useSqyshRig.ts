import { useCallback, useEffect, useRef, type PointerEvent } from "react";
import { REDUCED_MOTION_QUERY, useMotionPaused } from "./ambient";
import { MOVES } from "./moves";
import type { RigEls } from "./render";
import { createRig, type SqyshRig } from "./rig";
import { TENT_IDS, type TentId } from "./tentacle";
import { YETI_EYES } from "./yeti";

const PARTS = [
  "char",
  "face",
  "body",
  "eyeL",
  "eyeR",
  "hlL",
  "hlR",
  "browL",
  "browR",
  "mouth",
  "glow",
  "skirtOver",
  "skirtRect",
  "yetiArt",
  "yetiLidL",
  "yetiLidR",
  "yetiScowl",
  "yetiMouth",
  "yetiSmile",
  "yetiFangs",
] as const;

// Runs the spring rig behind the yeti's drawing: finds his parts in the SVG, follows the cursor, blink-pops at clicks elsewhere
// (or glances at taps on touch), flaps his mouth while `talking`, inflates into a new `size`, and lets a mouse drag and fling him.
// Physics only run while he is on screen and the tab is visible.
export function useSqyshRig({
  size,
  talking,
  liftFilter,
  onBoop,
}: {
  size: number;
  talking: boolean;
  liftFilter: string;
  onBoop: () => void;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const rigRef = useRef<SqyshRig | null>(null);
  const dragRef = useRef<{
    x: number;
    y: number;
    id: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);
  // Pausing the page's motion calms him too: no breathing or idle sway, as under reduced motion
  const paused = useMotionPaused();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const part = <T extends Element>(name: string) =>
      svg.querySelector(`[data-part="${name}"]`) as T;
    const named = Object.fromEntries(PARTS.map((name) => [name, part(name)]));
    const tents = Object.fromEntries(
      TENT_IDS.map((id) => [id, part(`t-${id}`)]),
    ) as Record<TentId, SVGPathElement>;
    const els = { ...named, tents, liftFilter } as RigEls;
    const rig = createRig({
      reduced: paused || matchMedia(REDUCED_MOTION_QUERY).matches,
    });
    // The yeti's eyes stay on his drawn face
    rig.setEyeFit(YETI_EYES);
    rig.attach(els, (p) => {
      const m = els.char.getScreenCTM();
      return m ? new DOMPoint(p.x, p.y).matrixTransform(m) : null;
    });
    rigRef.current = rig;

    let onScreen = false;
    const sync = () =>
      onScreen && !document.hidden ? rig.start() : rig.stop();
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    io.observe(svg);
    document.addEventListener("visibilitychange", sync);

    const fine = matchMedia("(pointer: fine)");
    const onMove = (e: globalThis.PointerEvent) =>
      rig.setPointer(e.clientX, e.clientY);
    const onDown = (e: globalThis.PointerEvent) => {
      if (svg.contains(e.target as Node)) return; // that's a boop
      rig.startle();
      if (!fine.matches) rig.glance(e.clientX, e.clientY);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      rig.dispose();
      rigRef.current = null;
    };
  }, [liftFilter, paused]);

  useEffect(() => {
    rigRef.current?.setPx(size / 240);
  }, [size, paused]);

  // Flaps his mouth open and shut at a slightly uneven pace, so it reads as speech rather than a metronome
  useEffect(() => {
    const rig = rigRef.current;
    if (!rig || !talking) return;
    let open = false;
    let timer: ReturnType<typeof setTimeout>;
    const flap = () => {
      open = !open;
      if (open) rig.mouth(5 + Math.random() * 3, 3 + Math.random() * 5);
      else rig.mouth(3, 1);
      timer = setTimeout(flap, 80 + Math.random() * 70);
    };
    flap();
    return () => {
      clearTimeout(timer);
      rig.mouth(0, 0);
    };
  }, [talking]);

  const boop = useCallback(() => {
    if (suppressClick.current) return; // that was a drag
    const rig = rigRef.current;
    if (rig && !rig.dragging) MOVES.boop(rig);
    onBoop();
  }, [onBoop]);

  // Drag him (mouse only — on touch screens a drag should scroll the page)
  const endDrag = () => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d?.moved) return;
    rigRef.current?.endDrag();
    suppressClick.current = true;
    setTimeout(() => (suppressClick.current = false), 0);
  };

  const handlers = {
    onClick: boop,
    onPointerDown: (e: PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragRef.current = {
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
        moved: false,
      };
    },
    onPointerMove: (e: PointerEvent<HTMLButtonElement>) => {
      const d = dragRef.current;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.moved) {
        if (Math.hypot(dx, dy) < 5) return;
        d.moved = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        rigRef.current?.beginDrag();
      }
      rigRef.current?.dragTo(dx, dy);
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  };

  return { svgRef, handlers };
}
