import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type SyntheticEvent } from "react";
import { gsap, prefersReducedMotion } from "./motion";
import "../Accomplishments/accomplishments.css";
import { WINS_2025, type ClubWins } from "../Accomplishments/databox";

const LOGOS_WEBP = "/home/logos-clean";

/** The logo to show: the small WebP copy if one exists, the original file otherwise (see onLogoError). */
function logoOf(club: ClubWins) {
  const original = club.logo.startsWith("/") ? club.logo : `/${club.logo}`;
  // TESC's own logo is white, so it sits on a blue tile and has no WebP copy
  if (club.id === "TESC") return { src: original, original, dark: true };
  const base = original.split("/").pop()!.replace(/\.[a-z]+$/i, "");
  return { src: `${LOGOS_WEBP}/${base}.webp`, original, dark: Boolean(club.dark) };
}

// a missing WebP copy falls back to the original file, once
function onLogoError(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  const original = img.dataset.original;
  if (original && !img.src.endsWith(original)) img.src = original;
}

/** The headline with its `pop` words wrapped in <mark>, which draws the gold marker highlight over them. */
function popHeadline(team: ClubWins) {
  const at = team.pop ? team.headline.indexOf(team.pop) : -1;
  if (at < 0) return team.headline;
  return (
    <>
      {team.headline.slice(0, at)}
      <mark>{team.pop}</mark>
      {team.headline.slice(at + team.pop.length)}
    </>
  );
}

/** A sentence with every number in it ("200+", "$5,000+", "73") made bold, so the figures stand out. */
function boldNumbers(text: string) {
  // split() with a capturing group keeps the numbers: they are the odd items of the list
  return text.split(/(\$?\d[\d,]*\+?)/).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}

/**
 * One team's sticker on the laptop lid. Each sticker is cut to fit its logo, like a real die-cut sticker: a wide
 * logo gets a wide sticker, a round badge gets a round one.
 *   x, y   the center, as a percentage of the lid's width and height
 *   r      the tilt, in degrees
 *   w      the width, as a percentage of the lid's width
 *   a      width divided by height (1 = square, 2 = twice as wide as tall). Left out = square
 *   round  a circle
 *   bg     for a logo file that is a filled picture with no see-through parts: the picture's own background
 *          color. The picture then fills the whole sticker up to its white edge
 *   zoom   how much to enlarge the logo inside the sticker (1 = not at all), for a logo file with empty space
 *          around the logo or a small logo in a big picture
 * Placed by hand in three loose rows so they look stuck on, not lined up.
 */
type Spot = { x: number; y: number; r: number; w: number; a?: number; round?: boolean; bg?: string; zoom?: number };

const STICKERS: Record<string, Spot> = {
  IEEE: { x: 10.5, y: 22, r: -8, w: 13, a: 0.95 },
  DBF: { x: 28.5, y: 20, r: 6, w: 12, a: 0.9 },
  HPS: { x: 47.5, y: 23, r: -4, w: 17, a: 1.8 },
  TritonAI: { x: 67, y: 19, r: 10, w: 12, round: true, bg: "#10283F", zoom: 1.4 },
  YonderDynamics: { x: 87.5, y: 23, r: -6, w: 13, round: true, zoom: 1.1 },
  TritonRobotics: { x: 12, y: 52, r: 5, w: 17, a: 1.64 },
  TritonDroids: { x: 31.5, y: 50, r: -9, w: 14, round: true, bg: "#000", zoom: 1.06 },
  WIC: { x: 49.5, y: 53, r: 4, w: 12, a: 0.88, bg: "#4D4B7E" },
  DS3: { x: 69, y: 48, r: -7, w: 18, a: 1.86 },
  AIChE: { x: 89.5, y: 53, r: 5, w: 12, bg: "#328FCD", zoom: 1.05 },
  TritonRacing: { x: 12.5, y: 82, r: -3, w: 19, a: 2.3 },
  TritonBAJA: { x: 32, y: 80, r: 9, w: 13, zoom: 1.2 },
  TritonSolarCar: { x: 51, y: 84, r: -6, w: 17, a: 1.65 },
  SASE: { x: 71, y: 80.5, r: 5, w: 18, a: 2.2 },
  NSBE: { x: 89.5, y: 82, r: -9, w: 12, a: 0.9 },
  // small and half on top of its neighbors, like a sticker added later
  TESC: { x: 60.5, y: 70.5, r: 14, w: 10, round: true, zoom: 1.3 },
};
/** a team that has no entry above yet still gets a sticker, in the middle of the lid */
const SPARE: Spot = { x: 50, y: 50, r: 0, w: 12 };

// Sizes shared by every sticker, as a percentage of the lid's width, so all stickers look cut from the same vinyl:
const EDGE = 0.5; // the white die-cut edge around the print
const MARGIN = 1.1; // the space between that edge and a logo
const CORNER = 2; // the corner radius

/**
 * The CSS variables for one sticker (used in accomplishments.css). CSS percentages are measured against the
 * sticker's own size, so the shared sizes above are converted here; that is what keeps the edge and the corners
 * the same on a wide sticker as on a square one.
 */
function stickerStyle(spot: Spot, dark: boolean): CSSProperties {
  const { x, y, r, w, round } = spot;
  const a = round ? 1 : spot.a ?? 1;
  const innerW = w - 2 * EDGE;
  const innerH = w / a - 2 * EDGE;
  const pct = (n: number) => `${n.toFixed(2)}%`;
  // a round sticker needs more room around its logo, or the logo's corners touch the circle
  const margin = spot.bg ? 0 : round ? w * 0.14 : MARGIN;
  return {
    "--x": `${x}%`,
    "--y": `${y}%`,
    "--r": `${r}deg`,
    "--w": `${w}%`,
    "--a": a,
    "--edge": pct((EDGE / w) * 100),
    "--margin": pct((margin / innerW) * 100),
    "--corner": round ? "50%" : `${pct((CORNER / w) * 100)} / ${pct(((CORNER * a) / w) * 100)}`,
    "--corner-in": round ? "50%" : `${pct(((CORNER - EDGE) / innerW) * 100)} / ${pct(((CORNER - EDGE) / innerH) * 100)}`,
    "--bg": spot.bg ?? (dark ? "var(--blue-deep)" : "transparent"),
    "--zoom": spot.zoom ?? 1,
  } as CSSProperties;
}

/** One sticker that is off the lid: how far along it is, how fast it is moving, and where it is heading. */
type Flight = {
  /** 0 = stuck on the lid, 1 = hovering in the spot beside the lid */
  p: number;
  /** speed of `p`, per second */
  v: number;
  to: 0 | 1;
  btn: HTMLElement;
  face: HTMLElement;
  /** the sticker's tilt on the lid, in degrees */
  tilt: number;
};

const SPRING = 7.5; // how quickly a sticker reaches its target; higher is faster
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * "What our teams pulled off in 2025" (data in Accomplishments/databox.tsx). Every team's logo is a sticker on a
 * laptop lid, the way engineering students cover theirs in club stickers. Press one and it peels off the lid and
 * flies to the right, where it hovers above that team's biggest win; the sticker that was there flies back to its
 * spot on the lid and is pressed down. Every team's text sits in the same grid cell, so the section is always as
 * tall as the longest one and pressing another sticker never moves anything. /accomplishments scrolls here.
 *
 * How the flying works: nothing is copied. The sticker's own face (.sticker-face) is moved with a transform, from
 * its button on the lid to the empty slot beside the lid (.wins-badge). Each sticker has one number, `p`, pulled
 * toward 0 (on the lid) or 1 (in the slot) by a spring, and everything you see (position, size, tilt, shadow) is
 * worked out from `p` on every frame. So pressing stickers quickly never jumps: a sticker in mid-air only gets a
 * new target and turns around from where it is, at the speed it has.
 */
export default function HomeWins() {
  const root = useRef<HTMLElement>(null);
  const lid = useRef<HTMLDivElement>(null);
  const badge = useRef<HTMLSpanElement>(null);
  const [pick, setPick] = useState(WINS_2025[0].id);
  const flights = useRef(new Map<string, Flight>());
  const drawNow = useRef<() => void>(() => {});
  const ready = useRef(false); // false until the first sticker has been put in the slot, without flying

  const choose = (id: string) => {
    if (id !== pick) setPick(id);
  };

  // draws every sticker that is off the lid, on every frame
  useLayoutEffect(() => {
    const slot = badge.current;
    const section = root.current;
    if (!slot || !section) return;
    const all = flights.current;
    const still = prefersReducedMotion(); // "reduce motion": stickers change place at once and do not bob
    let inView = true;

    const land = (id: string, f: Flight) => {
      all.delete(id);
      f.face.style.transform = "";
      f.face.style.removeProperty("--lift");
      f.face.style.removeProperty("--contact");
      f.btn.removeAttribute("data-out");
      if (still) return;
      f.btn.setAttribute("data-land", ""); // plays the "pressed onto the lid" animation (accomplishments.css)
      window.setTimeout(() => f.btn.removeAttribute("data-land"), 420);
    };

    const draw = (time: number, dt: number) => {
      if (!all.size) return;
      // measure everything first, then write, so the browser lays the page out once
      const b = slot.getBoundingClientRect();
      const slotW = slot.offsetWidth;
      const jobs = [...all].map(([id, f]) => {
        const r = f.btn.getBoundingClientRect();
        const w = f.btn.offsetWidth || 1;
        const h = f.btn.offsetHeight || 1;
        // in the slot a sticker is as tall as the slot at most, and a wide one up to 1.5 times as wide
        const grow = Math.min((slotW * 1.5) / w, slotW / h);
        // it sits in the slot's bottom left corner, so every shape lines up with the text under it
        return { id, f, dx: b.left + (w * grow) / 2 - (r.left + r.width / 2), dy: b.bottom - (h * grow) / 2 - (r.top + r.height / 2), grow };
      });
      for (const { id, f, dx, dy, grow } of jobs) {
        if (still) {
          f.p = f.to;
          f.v = 0;
        } else {
          // a spring with no bounce pulls p toward its target; it keeps its speed when the target changes
          f.v += (SPRING * SPRING * (f.to - f.p) - 2 * SPRING * f.v) * dt;
          f.p += f.v * dt;
        }
        if (f.to === 0 && Math.abs(f.p) < 0.002 && Math.abs(f.v) < 0.03) {
          land(id, f);
          continue;
        }
        const p = f.p;
        const air = Math.sin(Math.PI * clamp(p, 0, 1)); // 0 at both ends, 1 in the middle of the flight
        // the path bends upward in the middle, as if the sticker is lifted over the lid's edge
        const dist = Math.hypot(dx, dy) || 1;
        let nx = dy / dist;
        let ny = -dx / dist;
        if (ny > 0) [nx, ny] = [-nx, -ny];
        const arc = Math.min(70, dist * 0.14) * air;
        let x = dx * p + nx * arc;
        let y = dy * p + ny * arc;
        // in the slot it bobs and turns slowly; the three periods differ so the motion never visibly repeats
        const rest = still ? 0 : clamp(p, 0, 1) ** 3;
        y -= 2.5 * (1 + Math.sin(time * 0.95)) * rest;
        // while it moves it leans into the direction it is going
        const leanY = clamp(dx * f.v * 0.009, -16, 16) + 9 * Math.sin(time * 0.68) * rest;
        const leanX = clamp(-dy * f.v * 0.009, -16, 16) + 6 * Math.sin(time * 0.51 + 1) * rest;
        const size = (1 + (grow - 1) * p) * (1 + 0.08 * air);
        // the button is tilted on the lid, so the move is turned into the button's own tilted directions
        const turn = (-f.tilt * Math.PI) / 180;
        const lx = x * Math.cos(turn) - y * Math.sin(turn);
        const ly = x * Math.sin(turn) + y * Math.cos(turn);
        f.face.style.transform = `translate3d(${lx.toFixed(2)}px,${ly.toFixed(2)}px,0) perspective(700px) rotate(${(-f.tilt * p).toFixed(3)}deg) rotateX(${leanX.toFixed(2)}deg) rotateY(${leanY.toFixed(2)}deg) scale(${size.toFixed(4)})`;
        // two shadows cross over: the tight one of a sticker lying on metal, and the soft one of a sticker in the air
        f.face.style.setProperty("--contact", (1 - clamp(p * 4, 0, 1)).toFixed(3));
        f.face.style.setProperty("--lift", clamp(0.75 * p + 0.5 * air, 0, 1).toFixed(3));
      }
    };

    const moving = () => [...all.values()].some((f) => Math.abs(f.to - f.p) > 0.001 || Math.abs(f.v) > 0.01);
    const tick = (time: number, deltaMs: number) => {
      if (!inView && !moving()) return; // off screen and nothing in the air: do no work
      draw(time, Math.min(deltaMs / 1000, 1 / 30));
    };
    drawNow.current = () => draw(gsap.ticker.time, 0);
    if (!still) gsap.ticker.add(tick);
    const seen = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), { rootMargin: "200px" });
    seen.observe(section);
    const resized = new ResizeObserver(() => drawNow.current()); // the slot moves when the layout changes
    resized.observe(section);

    return () => {
      gsap.ticker.remove(tick);
      seen.disconnect();
      resized.disconnect();
      drawNow.current = () => {};
      [...all].forEach(([id, f]) => {
        f.btn.removeAttribute("data-land");
        all.delete(id);
        f.face.style.transform = "";
        f.face.style.removeProperty("--lift");
        f.face.style.removeProperty("--contact");
        f.btn.removeAttribute("data-out");
      });
      ready.current = false;
    };
  }, []);

  // after a pick: the picked sticker heads for the slot, every other sticker that is off the lid heads home
  useLayoutEffect(() => {
    const all = flights.current;
    all.forEach((f) => (f.to = 0));
    let f = all.get(pick);
    if (!f) {
      const btn = document.getElementById(`win-tab-${pick}`);
      const face = btn?.querySelector<HTMLElement>(".sticker-face");
      if (!btn || !face) return;
      // a sticker pressed while it is still being stuck on (the entrance below) stops that animation
      gsap.killTweensOf(face);
      face.style.opacity = "";
      face.style.visibility = "";
      btn.removeAttribute("data-land");
      f = { p: ready.current ? 0 : 1, v: 0, to: 1, btn, face, tilt: (STICKERS[pick] ?? SPARE).r };
      all.set(pick, f);
    }
    f.to = 1;
    ready.current = true;
    all.forEach((g) => g.btn.setAttribute("data-out", g.to ? "in" : "back")); // "in" is drawn above "back"
    drawNow.current();
  }, [pick]);

  // the first time the lid scrolls into view, the stickers are pressed on one by one
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !lid.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".sticker[data-out] .sticker-face", { opacity: 0, duration: 0.6, clearProps: "opacity", scrollTrigger: { trigger: lid.current, start: "top 75%", once: true } });
      gsap.from(".sticker:not([data-out]) .sticker-face", {
        scale: 1.35,
        autoAlpha: 0,
        y: -10,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.05,
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: lid.current, start: "top 75%", once: true },
      });
    }, lid);
    return () => ctx.revert();
  }, []);

  // arrow keys move through the stickers, like any tab list
  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    const at = WINS_2025.findIndex((c) => c.id === pick);
    let next = -1;
    if (step) next = (at + step + WINS_2025.length) % WINS_2025.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = WINS_2025.length - 1;
    if (next < 0) return;
    e.preventDefault();
    choose(WINS_2025[next].id);
    document.getElementById(`win-tab-${WINS_2025[next].id}`)?.focus();
  };

  return (
    <section className="home-wins" id="wins" aria-labelledby="wins-h" ref={root}>
      <div className="sec-head">
        <h2 className="h2" id="wins-h">
          What our teams pulled off in 2025
        </h2>
      </div>

      <div className="wins">
        <div className="lid" role="tablist" aria-label="Teams" ref={lid} onKeyDown={onKey}>
          {WINS_2025.map((team) => {
            const logo = logoOf(team);
            const spot = STICKERS[team.id] ?? SPARE;
            const on = team.id === pick;
            return (
              <button
                key={team.id}
                id={`win-tab-${team.id}`}
                className={`sticker${spot.bg ? " sticker--filled" : ""}`}
                style={stickerStyle(spot, logo.dark)}
                role="tab"
                aria-selected={on}
                aria-controls={`win-${team.id}`}
                aria-label={team.name}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(team.id)}
              >
                <span className="sticker-face">
                  <span className="sticker-art">
                    <img src={logo.src} data-original={logo.original} onError={onLogoError} alt="" loading="lazy" decoding="async" />
                  </span>
                </span>
                <span className="sticker-name" aria-hidden="true">
                  {team.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="wins-side">
          {/* the empty slot the picked sticker flies to and hovers in */}
          <span className="wins-badge" ref={badge} aria-hidden="true" />
          <div className="wins-stage">
            {WINS_2025.map((team) => {
              const on = team.id === pick;
              return (
                <div
                  key={team.id}
                  id={`win-${team.id}`}
                  className="wins-panel"
                  role="tabpanel"
                  aria-labelledby={`win-tab-${team.id}`}
                  data-on={on}
                  aria-hidden={!on}
                  {...(on ? {} : { inert: "" })}
                >
                  <p className="wins-headline">{popHeadline(team)}</p>
                  <p className="wins-does">
                    <b>{team.name}</b> {team.does}
                  </p>
                  <ul className="wins-more">
                    {team.more.map((win) => (
                      <li key={win}>{boldNumbers(win)}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
