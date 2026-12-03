import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Icon from "../../components/site/Icon";
import Chips from "../../components/site/Chips";
import { gsap, prefersReducedMotion, useMediaQuery } from "./motion";
import { ORGS, ORG_CATEGORIES, countInCategory, fallbackTo } from "./home-data";

type Org = (typeof ORGS)[number];

/** The CSS variables for one org's logo tile: its shape, color and crop (the values are in home-data.ts). */
function chipStyle(o: Org) {
  const { a, round, bg, pos, zoom } = o.look;
  return {
    "--a": round ? 1 : a ?? 1,
    "--bg": bg ?? (o.darkLogo ? "var(--blue)" : "var(--white)"),
    "--pos": pos ?? "center",
    "--zoom": zoom ?? 1,
  } as CSSProperties;
}

/**
 * The organizations section: every council member's name, set large in one block of text, each with its logo on
 * a small tile in front of it. Each tile is cut to fit its logo (wide, tall, round or filled; see LOGO_LOOKS in
 * home-data.ts). Picking a department or typing a search fades the names that don't match, so nothing moves.
 * Each name opens the org's website (or its Instagram if it has no website). With a mouse, pointing at a name
 * shows a card with its big logo and full name that follows the pointer. /council-members scrolls here.
 */
export default function Orgs() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [hover, setHover] = useState<Org | null>(null);
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const wall = useRef<HTMLUListElement>(null);
  const card = useRef<HTMLDivElement>(null);

  const term = query.trim().toLowerCase();
  const matches = (o: Org) =>
    (category === "All" || o.categories.includes(category)) && (!term || `${o.acronym} ${o.name}`.toLowerCase().includes(term));
  const count = ORGS.filter(matches).length;

  // the first time the names scroll into view, they rise in one after another
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !wall.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".org-name", {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: { amount: 0.7 },
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: wall.current, start: "top 80%", once: true },
      });
    }, wall);
    return () => ctx.revert();
  }, []);

  // the hover card follows the pointer with a little lag
  useEffect(() => {
    const el = card.current;
    if (!fine || !el) return;
    const reduced = prefersReducedMotion();
    const x = gsap.quickTo(el, "x", { duration: reduced ? 0 : 0.45, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: reduced ? 0 : 0.45, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      x(e.clientX + 22);
      y(e.clientY + 22);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [fine]);

  return (
    <section className="orgs" id="orgs" aria-labelledby="orgs-h">
      <div className="sec-head">
        <h2 className="h2" id="orgs-h">
          Find a club to join
        </h2>
        <label className="search">
          <Icon name="search" />
          <input
            type="search"
            placeholder="Search organizations"
            aria-label="Search organizations"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <Chips
        label="Filter by department"
        options={ORG_CATEGORIES.map((c) => ({ value: c, label: c, count: c === "All" ? undefined : countInCategory(c) }))}
        value={category}
        onChange={setCategory}
      />

      <ul className="org-wall" ref={wall} onPointerLeave={() => setHover(null)}>
        {ORGS.map((o) => {
          const on = matches(o);
          const href = o.website || o.instagram;
          const inner = (
            <>
              <span
                className={`org-chip${o.look.round ? " org-chip--round" : ""}${o.look.bleed ? " org-chip--bleed" : ""}${o.look.cover ? " org-chip--cover" : ""}`}
                style={chipStyle(o)}
                aria-hidden="true"
              >
                <img src={o.logo} alt="" loading="lazy" decoding="async" onError={fallbackTo(o.originalLogo)} />
              </span>
              <span className="org-label">{o.acronym}</span>
            </>
          );
          return (
            <li key={o.acronym} className="org-name" data-on={on}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${o.acronym}, ${o.name}${on ? "" : " (doesn't match the filter)"}`}
                  tabIndex={on ? 0 : -1}
                  onPointerEnter={() => fine && setHover(o)}
                  onFocus={() => setHover(null)}
                >
                  {inner}
                </a>
              ) : (
                <span onPointerEnter={() => fine && setHover(o)}>{inner}</span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="org-status" aria-live="polite">
        {count === 0
          ? `Nothing matches "${query}". Try a shorter name, or pick All.`
          : category === "All" && !term
            ? null
            : `${count} of ${ORGS.length} match.`}
      </p>
      <p className="org-missing">
        Is your club on the council but missing here, or listed with an old logo or link? Email{" "}
        <a href="mailto:contact@tescatucsd.org?subject=Organization%20listing">contact@tescatucsd.org</a> and we'll fix it.
      </p>

      {fine && (
        <div className={`org-card${hover ? " is-on" : ""}`} ref={card} aria-hidden="true">
          {hover && (
            <>
              <span className={`org-card-logo${hover.darkLogo ? " org-chip--dark" : ""}`}>
                <img src={hover.logo} alt="" onError={fallbackTo(hover.originalLogo)} />
              </span>
              <span className="org-card-name">{hover.name}</span>
            </>
          )}
        </div>
      )}
    </section>
  );
}
