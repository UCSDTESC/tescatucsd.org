import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { gsap, prefersReducedMotion } from "./motion";
import { ARCHIVE } from "./home-data";
import BandShader from "../../components/site/BandShader";

// How a taped poster behaves when it is dragged (desktop). All of it is a small physics model that runs every
// frame while something is moving. Distances are in px, angles in radians, time in seconds.
const PEEL_AT = 36; // how far the pointer must pull before the tape lets go of the wall
const STUCK_GIVE = 0.2; // while taped, the poster follows this share of the pull (the tape stretching)
const STUCK_TWIST = 0.07; // and turns at most this far around its tape
const FOLLOW = 30; // how fast a carried poster catches up with the pointer (higher = lighter paper)
const SWING = 90; // pulls a carried poster back to hanging straight (higher = faster swings)
const SWING_DAMP = 7; // how fast the swinging dies out
const SWING_KICK = 0.003; // how much a sudden sideways move makes it swing
const DRAG_TILT = 0.00006; // how much it trails behind when carried fast
const HANG_TILT = 0.17; // held by a side, it hangs this far off level at most (about 10 degrees)
const SETTLE_TILT = 0.16; // a poster stuck back down is at most this crooked (about 9 degrees)
const SLIDE_STOP = 16; // friction of the wall on a poster that is let go while moving

type Vec = { x: number; y: number };
const clamp = (low: number, high: number, n: number) => Math.min(high, Math.max(low, n));
const turn = (v: Vec, angle: number): Vec => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: v.x * c - v.y * s, y: v.x * s + v.y * c };
};
/** One step of a damped spring: moves `value` toward `target` and returns the new [value, speed]. */
const spring = (value: number, speed: number, target: number, stiff: number, damp: number, dt: number): [number, number] => {
  const next = speed + (stiff * (target - value) - damp * speed) * dt;
  return [value + next * dt, next];
};

/**
 * One poster on the wall.
 * taped = stuck to the wall (it may be strained by a pull that has not peeled it yet),
 * carried = peeled off and held by the pointer, settling = let go and coming to rest.
 */
type Sheet = {
  el: HTMLElement;
  mode: "taped" | "carried" | "settling";
  held: boolean;
  hover: boolean;
  w: number;
  h: number;
  home: Vec; // where the layout puts its middle, inside the rail
  rest: Vec; // where it is taped: an offset from home
  restAngle: number;
  pos: Vec; // where it is drawn right now: an offset from home
  angle: number;
  angleSpeed: number;
  give: Vec; // the taped poster's stretch toward a pull
  giveSpeed: Vec;
  twist: number;
  twistSpeed: number;
  grip: Vec; // where it was grabbed, measured from its middle in its own (unturned) frame
  hand: Vec; // the grabbed point, in the rail: it chases the pointer
  handSpeed: Vec;
  pointer: Vec;
  start: Vec;
  settleAngle: number;
  lift: number; // 0 = flat on the wall, 1 = in the air
  liftSpeed: number;
  peel: number; // 0 = tape flat, 1 = the tape's wall half standing up
  peelSpeed: number;
  enter: number; // px above its place, for the drop-in when the section first scrolls into view
};

/**
 * The dark "Event archive" corkboard. Desktop: the posters are taped to the wall and can be moved. A poster
 * resists a pull at first; pull a little further and its tape peels off, the poster lifts and hangs from the
 * pointer (it swings when moved fast, and tilts when held by a side); let go and it is pressed back down where
 * it is. Phone: swipe through the posters.
 * It has no "all events" button of its own: the one in the Events section just above it ("See all events")
 * is the only one, so the site does not offer the same thing twice under two names.
 */
export default function Archive() {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0); // which poster the phone's dots point at

  useLayoutEffect(() => {
    const rail = railRef.current!;
    const posters = Array.from(rail.querySelectorAll<HTMLElement>(".poster"));
    const calm = prefersReducedMotion(); // "reduce motion": posters still move, with no swing, peel or bounce
    const mm = gsap.matchMedia();
    mm.add("(min-width: 761px)", () => {
      let top = 10; // the poster you pick up comes to the front
      let frame = 0;
      let last = 0;

      const sheets: Sheet[] = posters.map((el) => {
        const angle = (parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 0) * (Math.PI / 180);
        const zero = { x: 0, y: 0 };
        return {
          el, mode: "taped", held: false, hover: false, w: 0, h: 0, home: { ...zero }, rest: { ...zero }, restAngle: angle,
          pos: { ...zero }, angle, angleSpeed: 0, give: { ...zero }, giveSpeed: { ...zero }, twist: 0, twistSpeed: 0,
          grip: { ...zero }, hand: { ...zero }, handSpeed: { ...zero }, pointer: { ...zero }, start: { ...zero },
          settleAngle: angle, lift: 0, liftSpeed: 0, peel: 0, peelSpeed: 0, enter: 0,
        };
      });
      // the layout's numbers (not changed by the transform): each poster's size and middle inside the rail
      const measure = () =>
        sheets.forEach((s) => {
          s.w = s.el.offsetWidth;
          s.h = s.el.offsetHeight;
          s.home = { x: s.el.offsetLeft + s.w / 2, y: s.el.offsetTop + s.h / 2 };
        });
      const draw = (s: Sheet) => {
        const scale = 1 + 0.045 * s.lift;
        s.el.style.transform = `translate(${s.pos.x.toFixed(2)}px,${(s.pos.y + s.enter).toFixed(2)}px) rotate(${s.angle.toFixed(4)}rad) scale(${scale.toFixed(4)})`;
        s.el.style.setProperty("--lift", s.lift.toFixed(3));
        s.el.style.setProperty("--peel", clamp(0, 1.15, s.peel).toFixed(3));
      };
      const inRail = (e: PointerEvent): Vec => {
        const box = rail.getBoundingClientRect();
        return { x: e.clientX - box.left, y: e.clientY - box.top };
      };
      const tapeOf = (s: Sheet): Vec => ({ x: 0, y: -s.h / 2 }); // the tape sits on the middle of the top edge

      /** Moves one poster forward by dt seconds. Returns true while it is still moving. */
      const step = (s: Sheet, dt: number) => {
        const pull = s.held ? { x: s.pointer.x - s.start.x, y: s.pointer.y - s.start.y } : { x: 0, y: 0 };
        const pulled = Math.hypot(pull.x, pull.y);
        let liftTo = 0;
        let peelTo = 0;

        if (s.mode === "taped") {
          // the tape holds: the poster stretches a little toward the pull and turns a little around its tape
          const strain = Math.min(1, pulled / PEEL_AT);
          const arm = turn({ x: s.grip.x, y: s.grip.y + s.h / 2 }, s.restAngle); // from the tape to the grabbed point
          const twistTo = s.held ? clamp(-STUCK_TWIST, STUCK_TWIST, (arm.x * pull.y - arm.y * pull.x) * 0.000012) : 0;
          [s.give.x, s.giveSpeed.x] = spring(s.give.x, s.giveSpeed.x, pull.x * STUCK_GIVE, 520, 30, dt);
          [s.give.y, s.giveSpeed.y] = spring(s.give.y, s.giveSpeed.y, pull.y * STUCK_GIVE, 520, 30, dt);
          [s.twist, s.twistSpeed] = spring(s.twist, s.twistSpeed, twistTo, 520, 30, dt);
          s.angle = s.restAngle + s.twist;
          const anchor = turn(tapeOf(s), s.restAngle); // the tape's place does not move
          const tapeNow = turn(tapeOf(s), s.angle);
          s.pos = { x: s.rest.x + anchor.x - tapeNow.x + s.give.x, y: s.rest.y + anchor.y - tapeNow.y + s.give.y };
          liftTo = s.held ? 0.1 + 0.15 * strain : s.hover ? 0.1 : 0;
          peelTo = s.held ? 0.12 + 0.5 * strain : s.hover ? 0.12 : 0;

          if (s.held && pulled > PEEL_AT) {
            // the tape lets go: from here the poster hangs from the point it was grabbed at
            s.mode = "carried";
            s.el.style.zIndex = String(++top);
            const grabbed = turn(s.grip, s.angle);
            s.hand = { x: s.home.x + s.pos.x + grabbed.x, y: s.home.y + s.pos.y + grabbed.y };
            s.handSpeed = { x: 0, y: 0 };
            s.angleSpeed = s.twistSpeed + s.twist * 6;
            s.give = { x: 0, y: 0 };
            s.giveSpeed = { x: 0, y: 0 };
            s.twist = 0;
            s.twistSpeed = 0;
          }
        } else {
          const scale = 1 + 0.045 * s.lift;
          const before = { ...s.handSpeed };
          if (s.mode === "carried") {
            // the grabbed point chases the pointer, and stays inside the wall
            const to = { x: clamp(0, rail.offsetWidth, s.pointer.x), y: clamp(0, rail.offsetHeight, s.pointer.y) };
            const catchUp = 1 - Math.exp(-dt * FOLLOW);
            const moved = { x: (to.x - s.hand.x) * catchUp, y: (to.y - s.hand.y) * catchUp };
            s.hand = { x: s.hand.x + moved.x, y: s.hand.y + moved.y };
            s.handSpeed = { x: moved.x / dt, y: moved.y / dt };
            // how it hangs: held above its middle it swings like a pendulum; held by a side it tilts; carried
            // fast it trails behind
            const lever = clamp(-1, 1, -s.grip.y / (s.h / 2));
            const hang = -clamp(-1, 1, s.grip.x / (s.w / 2)) * HANG_TILT;
            const trail = clamp(-0.2, 0.2, s.handSpeed.x * DRAG_TILT * lever);
            const kick = clamp(-60, 60, ((s.handSpeed.x - before.x) / dt) * SWING_KICK * lever);
            s.angleSpeed += (SWING * (hang + trail - s.angle) - SWING_DAMP * s.angleSpeed + kick) * dt;
            s.angle = clamp(-0.5, 0.5, s.angle + s.angleSpeed * dt);
            liftTo = 1;
            peelTo = 1;
          } else {
            // let go: it slides to a stop against the wall, straightens most of the way, and is pressed down
            const slow = Math.exp(-dt * SLIDE_STOP);
            s.handSpeed = { x: s.handSpeed.x * slow, y: s.handSpeed.y * slow };
            s.hand = {
              x: clamp(0, rail.offsetWidth, s.hand.x + s.handSpeed.x * dt),
              y: clamp(0, rail.offsetHeight, s.hand.y + s.handSpeed.y * dt),
            };
            [s.angle, s.angleSpeed] = spring(s.angle, s.angleSpeed, s.settleAngle, 170, 24, dt);
            liftTo = 0;
            peelTo = s.lift > 0.3 ? 1 : 0; // the tape goes down once the poster is nearly on the wall
          }
          const grabbed = turn({ x: s.grip.x * scale, y: s.grip.y * scale }, s.angle);
          // the whole poster stays on the wall: its middle cannot come closer to an edge than half its size
          const mid = { x: s.hand.x - grabbed.x, y: s.hand.y - grabbed.y };
          const inX = clamp(s.w / 2, Math.max(s.w / 2, rail.offsetWidth - s.w / 2), mid.x);
          const inY = clamp(s.h / 2, Math.max(s.h / 2, rail.offsetHeight - s.h / 2), mid.y);
          if (s.mode === "settling") s.hand = { x: s.hand.x + inX - mid.x, y: s.hand.y + inY - mid.y };
          s.pos = { x: inX - s.home.x, y: inY - s.home.y };
        }

        [s.lift, s.liftSpeed] = spring(s.lift, s.liftSpeed, liftTo, 300, 24, dt);
        [s.peel, s.peelSpeed] = spring(s.peel, s.peelSpeed, peelTo, 380, 22, dt);

        if (s.mode === "settling") {
          const still =
            Math.hypot(s.handSpeed.x, s.handSpeed.y) < 3 && Math.abs(s.angleSpeed) < 0.01 && Math.abs(s.angle - s.settleAngle) < 0.002 &&
            Math.abs(s.lift) < 0.004 && Math.abs(s.liftSpeed) < 0.02 && Math.abs(s.peel) < 0.004 && Math.abs(s.peelSpeed) < 0.02;
          if (still) {
            // taped again, here
            s.mode = "taped";
            s.rest = { ...s.pos };
            s.restAngle = s.angle;
            s.lift = s.peel = s.liftSpeed = s.peelSpeed = s.angleSpeed = 0;
          }
          return true;
        }
        if (s.mode === "carried" || s.held) return true;
        // taped and not held: moving only while a stretch, a hover or the lift is still easing
        return (
          Math.abs(s.give.x) + Math.abs(s.give.y) > 0.02 || Math.abs(s.giveSpeed.x) + Math.abs(s.giveSpeed.y) > 0.5 ||
          Math.abs(s.twist) > 0.0005 || Math.abs(s.lift - liftTo) > 0.003 || Math.abs(s.liftSpeed) > 0.02 ||
          Math.abs(s.peel - peelTo) > 0.003 || Math.abs(s.peelSpeed) > 0.02
        );
      };

      const tick = (now: number) => {
        // with "reduce motion" each frame counts as a long one, so every spring arrives at once
        const dt = calm ? 0.5 : Math.min(0.032, (now - last) / 1000 || 0.016);
        last = now;
        let moving = false;
        for (const s of sheets) {
          const parts = calm ? 40 : 2;
          let busy = false;
          for (let i = 0; i < parts; i++) busy = step(s, dt / parts);
          draw(s);
          moving = moving || busy;
        }
        frame = moving ? requestAnimationFrame(tick) : 0;
      };
      // the model only runs while something is moving
      const wake = () => {
        if (frame) return;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      };

      const stops: (() => void)[] = [];
      sheets.forEach((s) => {
        const down = (e: PointerEvent) => {
          if (e.button !== 0 || s.held) return;
          e.preventDefault();
          measure();
          s.held = true;
          s.pointer = s.start = inRail(e);
          s.el.setPointerCapture(e.pointerId);
          s.el.classList.add("is-dragging");
          if (s.mode !== "taped") {
            // caught again before it settled: it is still in the air, so no tape to peel
            s.mode = "carried";
          }
          // where on the poster the pointer is, in the poster's own unturned frame
          const middle = { x: s.home.x + s.pos.x, y: s.home.y + s.pos.y };
          const scale = 1 + 0.045 * s.lift;
          const local = turn({ x: s.pointer.x - middle.x, y: s.pointer.y - middle.y }, -s.angle);
          s.grip = { x: local.x / scale, y: local.y / scale };
          if (s.mode === "carried") s.hand = { ...s.pointer };
          wake();
        };
        const move = (e: PointerEvent) => {
          if (s.held) s.pointer = inRail(e);
        };
        const up = () => {
          if (!s.held) return;
          s.held = false;
          s.el.classList.remove("is-dragging");
          if (s.mode === "carried") {
            s.mode = "settling";
            s.settleAngle = clamp(-SETTLE_TILT, SETTLE_TILT, s.angle + s.angleSpeed * 0.05);
            const fast = Math.hypot(s.handSpeed.x, s.handSpeed.y);
            if (fast > 900) s.handSpeed = { x: (s.handSpeed.x / fast) * 900, y: (s.handSpeed.y / fast) * 900 };
          }
          wake();
        };
        const over = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          s.hover = e.type === "pointerenter";
          wake();
        };
        s.el.addEventListener("pointerdown", down);
        s.el.addEventListener("pointermove", move);
        s.el.addEventListener("pointerup", up);
        s.el.addEventListener("pointercancel", up);
        s.el.addEventListener("pointerenter", over);
        s.el.addEventListener("pointerleave", over);
        stops.push(() => {
          s.el.removeEventListener("pointerdown", down);
          s.el.removeEventListener("pointermove", move);
          s.el.removeEventListener("pointerup", up);
          s.el.removeEventListener("pointercancel", up);
          s.el.removeEventListener("pointerenter", over);
          s.el.removeEventListener("pointerleave", over);
        });
      });

      measure();
      sheets.forEach(draw);
      window.addEventListener("resize", measure);
      // the first time the wall scrolls into view, the posters drop into place one after another
      if (!calm) {
        const drop = { trigger: rail, start: "top 75%" };
        gsap.from(sheets, { enter: -40, duration: 0.7, ease: "back.out(1.6)", stagger: 0.07, scrollTrigger: drop, onUpdate: () => sheets.forEach(draw) });
        gsap.from(posters, { autoAlpha: 0, duration: 0.5, stagger: 0.07, scrollTrigger: drop });
        sheets.forEach(draw);
      }
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", measure);
        stops.forEach((stop) => stop());
        gsap.killTweensOf(sheets);
        posters.forEach((el) => {
          el.classList.remove("is-dragging");
          el.style.removeProperty("--lift");
          el.style.removeProperty("--peel");
        });
        gsap.set(posters, { clearProps: "transform,zIndex,opacity,visibility" });
      };
    });

    const onScroll = () => {
      if (posters.length < 2) return;
      const step = posters[1].offsetLeft - posters[0].offsetLeft;
      if (step > 0) setActive(Math.round(rail.scrollLeft / step));
    };
    rail.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      rail.removeEventListener("scroll", onScroll);
      mm.revert();
    };
  }, []);

  return (
    <section className="archive on-dark has-shader" id="archive" aria-labelledby="archive-h">
      <BandShader tone="dark" />
      <div className="sec-head">
        <div>
          <h2 className="h2" id="archive-h">
            Posters from past events
            <span className="desk-only"> (you can drag them)</span>
          </h2>
        </div>
      </div>
      <div className="rail" ref={railRef}>
        {ARCHIVE.map((p) => (
          <figure className="poster" key={p.src} style={{ "--x": p.x, "--y": p.y, "--r": p.r, ...(p.w ? { "--w": p.w } : {}) } as CSSProperties}>
            {/* the strip of tape, in two halves: the half on the wall can stand up when the tape is peeled */}
            <i className="tape" aria-hidden="true">
              <i className="tape-wall" />
              <i className="tape-on" />
            </i>
            {p.when && <time>{p.when}</time>}
            <img src={p.src} alt={p.alt} loading="lazy" draggable={false} />
            <h3>{p.title}</h3>
          </figure>
        ))}
      </div>
      <div className="pager phone-only">
        <span className="dots" aria-hidden="true">
          {ARCHIVE.map((p, i) => (
            <i key={p.src} className={i === active ? "on" : undefined} />
          ))}
        </span>
      </div>
    </section>
  );
}
