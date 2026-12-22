import { useEffect, useReducer, useRef, type MouseEvent } from "react";

/** `card`: a business card lying on the page. `home`: the card grown into the page itself. */
export type SheetView = "card" | "home";

const REST = {
  /** 0 flat on the page, 1 raised toward the viewer. */
  lift: 0,
  /** 0 solid lettering, 1 its construction drawing. */
  blueprint: 0,
  /** 0 frosted glass, 1 opaque paper. */
  paper: 0,
  tiltX: 0,
  tiltY: 0,
  /** Where the light falls on the card, in % of its size. */
  glareX: 30,
  glareY: 20,
};
type Pose = typeof REST;

const SLOW: (keyof Pose)[] = ["lift", "blueprint", "paper"];
const FAST: (keyof Pose)[] = ["tiltX", "tiltY", "glareX", "glareY"];

const OPEN_MS = 500;
const CLOSE_MS = 450;
const DRAG_PX = 6;

/** cubic-bezier(0.32, 0.72, 0, 1): moves at once, then settles gently, never overshoots. */
function ease(progress: number) {
  if (progress <= 0) return 0;
  if (progress >= 1) return 1;
  const bezier = (t: number, p1: number, p2: number) =>
    3 * p1 * t * (1 - t) ** 2 + 3 * p2 * t ** 2 * (1 - t) + t ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (low + high) / 2;
    if (bezier(mid, 0.32, 0) < progress) low = mid;
    else high = mid;
  }
  return bezier((low + high) / 2, 0.72, 1);
}

const clampHalf = (v: number) => Math.max(-0.5, Math.min(0.5, v));

/**
 * Animates the sheet frame by frame. It is scripted rather than a CSS transition because browsers
 * don't redraw a backdrop blur during one, and so that a change of view can turn around midway.
 */
export function useSheetMotion(view: SheetView) {
  const target = view === "home" ? 1 : 0;
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  // Starts at rest in the given view, so opening a page directly plays nothing.
  const motion = useRef({
    pose: { ...REST },
    aim: { ...REST },
    open: target,
    trip: null as null | { from: number; to: number; start: number; ms: number },
    frame: 0,
    last: 0,
    pressedAt: null as null | { x: number; y: number },
    dragged: false,
  }).current;

  function run() {
    if (motion.frame) return;
    motion.last = performance.now();
    motion.frame = requestAnimationFrame(step);
  }

  function step(now: number) {
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dt = Math.max(0, Math.min(0.05, (now - motion.last) / 1000));
    motion.last = now;

    const { pose, aim } = motion;
    let moving = false;
    const follow = (keys: (keyof Pose)[], seconds: number) => {
      const share = instant ? 1 : 1 - Math.exp(-dt / seconds);
      for (const key of keys) {
        pose[key] += (aim[key] - pose[key]) * share;
        if (Math.abs(aim[key] - pose[key]) < 0.001) pose[key] = aim[key];
        else moving = true;
      }
    };
    follow(SLOW, 0.13);
    follow(FAST, 0.08);

    const { trip } = motion;
    if (trip) {
      const progress = instant ? 1 : Math.min(1, (now - trip.start) / trip.ms);
      motion.open = trip.from + (trip.to - trip.from) * ease(progress);
      if (progress < 1) moving = true;
      else motion.trip = null;
    }

    motion.frame = moving ? requestAnimationFrame(step) : 0;
    redraw();
  }

  useEffect(() => {
    if (motion.open === target && !motion.trip) return;
    // Opening keeps the card opaque; closing lets it turn back into glass.
    Object.assign(motion.aim, REST, { paper: target });
    motion.pressedAt = null;
    motion.trip = {
      from: motion.open,
      to: target,
      start: performance.now(),
      ms: target ? OPEN_MS : CLOSE_MS,
    };
    run();
  }, [target]);

  useEffect(
    () => () => {
      cancelAnimationFrame(motion.frame);
      motion.frame = 0;
    },
    [],
  );

  // Hovering lifts the corner under the cursor; holding the button presses that corner into the page.
  function point(event: MouseEvent<HTMLElement>) {
    if (view !== "card") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = clampHalf((event.clientX - box.left) / box.width - 0.5);
    const y = clampHalf((event.clientY - box.top) / box.height - 0.5);
    const direction = motion.pressedAt ? -1 : 1;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    Object.assign(motion.aim, {
      lift: motion.pressedAt || still ? 0 : 1,
      paper: 1,
      tiltX: still ? 0 : direction * y * 7.5,
      tiltY: still ? 0 : -direction * x * 10,
      glareX: 50 + x * 90,
      glareY: 50 + y * 90,
    });
    run();
  }

  const cardHandlers = {
    onMouseEnter(event: MouseEvent<HTMLElement>) {
      motion.aim.blueprint = 1;
      point(event);
    },
    onMouseMove(event: MouseEvent<HTMLElement>) {
      const from = motion.pressedAt;
      if (from && Math.hypot(event.clientX - from.x, event.clientY - from.y) > DRAG_PX) {
        motion.dragged = true;
      }
      point(event);
    },
    onMouseDown(event: MouseEvent<HTMLElement>) {
      if (event.button !== 0) return;
      motion.pressedAt = { x: event.clientX, y: event.clientY };
      motion.dragged = false;
      point(event);
    },
    onMouseUp(event: MouseEvent<HTMLElement>) {
      motion.pressedAt = null;
      point(event);
    },
    onMouseLeave() {
      if (view !== "card") return;
      motion.pressedAt = null;
      Object.assign(motion.aim, REST);
      run();
    },
    // Holding the button and moving around is inspecting the card, not clicking it.
    onClick(event: MouseEvent<HTMLElement>) {
      if (motion.dragged) event.preventDefault();
      motion.dragged = false;
    },
  };

  return { pose: motion.pose, open: motion.open, cardHandlers };
}
