import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import Icon from "../../components/site/Icon";
import { gsap, ScrollTrigger, prefersReducedMotion, scroller, scrollToHash } from "./motion";

const NAV = 72; // the pinned nav bar's height (site.css)

/**
 * The extra part of a homepage section, shown while the section is open (see useOpenSection.ts).
 *
 * Opening: the part unfolds under the section and the page glides down to it, so the reader sees what they
 * asked for arrive. Only the first screenful unfolds; the rest is below the window and is simply there. (The
 * part can be several screens tall. Growing all of it at once made everything under it fly down the page.)
 * Its `data-stagger` items rise in one after another.
 *
 * Closing: if the reader has scrolled into the part, it fades out and the page cuts back to the top of the
 * section, which fades in. Nothing scrolls past. If the section's top is still on screen, the part folds up.
 *
 * Loading the page with the section already open (for example /events) shows it at once, with no animation.
 */
export default function Expand({ open, id, children }: { open: boolean; id: string; children: ReactNode }) {
  const [shown, setShown] = useState(open);
  const ref = useRef<HTMLDivElement>(null);
  const was = useRef(open);
  if (open && !shown) setShown(true); // render the content in the same update that opens it

  useLayoutEffect(() => {
    if (was.current === open) return;
    was.current = open;
    const el = ref.current;
    if (!el) return;
    const done = () => ScrollTrigger.refresh();
    const still = prefersReducedMotion();
    const section = el.closest("section");

    if (open) {
      // bring the new part up under the nav bar, unless it is already in the upper half of the window
      const top = el.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.5) {
        const gap = NAV + 28;
        if (scroller.lenis) scroller.lenis.scrollTo(el, { offset: -gap, duration: 1, force: true });
        else window.scrollTo({ top: top + window.scrollY - gap });
      }
      if (still) return void requestAnimationFrame(done);
      const tl = gsap.timeline({ onComplete: done });
      tl.fromTo(
        el,
        { height: 0, overflow: "hidden" },
        { height: Math.min(el.offsetHeight, window.innerHeight), duration: 0.7, ease: "power3.out", clearProps: "height,overflow" },
      ).from(
        el.querySelectorAll("[data-stagger]"),
        { y: 24, opacity: 0, duration: 0.7, ease: "expo.out", stagger: { amount: 0.4 }, clearProps: "transform,opacity" },
        0.15,
      );
      return () => void tl.kill();
    }

    const inside = !!section && section.getBoundingClientRect().top < 0;
    const remove = () => {
      flushSync(() => setShown(false)); // take the part out of the page now, so the page can be measured without it
      if (inside && section) scrollToHash(`#${section.id}`, true);
      requestAnimationFrame(done);
    };
    if (still) return remove();
    if (inside && section) {
      const tl = gsap.timeline();
      tl.to(el, { opacity: 0, duration: 0.22, ease: "power1.out" })
        .add(remove)
        .fromTo(section, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.out", clearProps: "opacity", immediateRender: false });
      return () => {
        tl.kill();
        gsap.set(section, { clearProps: "opacity" });
      };
    }
    // (as when opening, only the first screenful folds; the rest is below the window)
    const tween = gsap.fromTo(
      el,
      { height: Math.min(el.offsetHeight, window.innerHeight), overflow: "hidden" },
      { height: 0, duration: 0.5, ease: "power3.inOut", onComplete: remove },
    );
    return () => void tween.kill();
  }, [open]);

  if (!shown) return null;
  return (
    <div className="expand" id={id} ref={ref}>
      {children}
    </div>
  );
}

/**
 * The button that opens and closes a section. It sits in the middle of a thin line, right above the part it opens,
 * and its arrow points down (opens) or up (closes). Both labels sit in the same spot and crossfade,
 * so the button keeps one width.
 */
export function OpenButton({ open, onClick, more, less, controls }: { open: boolean; onClick: () => void; more: string; less: string; controls: string }) {
  return (
    <div className="open-row">
      <button className="btn btn--blue open-btn" aria-expanded={open} aria-controls={controls} onClick={onClick}>
        <span aria-hidden={open}>{more}</span>
        <span aria-hidden={!open}>{less}</span>
        <Icon name="down" />
      </button>
    </div>
  );
}

/**
 * While a section is open and you have scrolled past its own "Show fewer" button, this pill floats at the bottom
 * of the window, so you can close the section from anywhere in it. It slides away again when the section's
 * button is back in view or the section is off screen.
 * `watch` is a selector, inside the section, for the button it stands in for.
 */
export function CloseBar({ open, section, watch, label, onClose }: { open: boolean; section: string; watch: string; label: string; onClose: () => void }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!open) return setOn(false);
    let frame = 0;
    const check = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const sec = document.getElementById(section);
        const btn = sec?.querySelector(watch);
        if (!sec || !btn) return setOn(false);
        const s = sec.getBoundingClientRect();
        const b = btn.getBoundingClientRect();
        setOn(b.bottom < 72 && s.bottom > window.innerHeight * 0.55);
      });
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [open, section, watch]);

  if (!open) return null;
  return (
    <div className={`close-bar${on ? " is-on" : ""}`} aria-hidden={!on}>
      <button className="close-bar-btn" onClick={onClose} tabIndex={on ? 0 : -1}>
        <Icon name="arrow" />
        {label}
      </button>
    </div>
  );
}
