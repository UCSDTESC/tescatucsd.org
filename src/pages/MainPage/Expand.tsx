import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Icon from "../../components/site/Icon";
import { gsap, ScrollTrigger, prefersReducedMotion, scroller } from "./motion";

/**
 * The extra part of a homepage section, shown while the section is open (see useOpenSection.ts).
 * Opening grows it from nothing to its full height, then its `data-stagger` items rise in one after another.
 * Closing shrinks it back; if you had scrolled into it, the page first glides back up to the section.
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
    if (prefersReducedMotion()) {
      if (!open) setShown(false);
      requestAnimationFrame(done);
      return;
    }
    if (open) {
      const tl = gsap.timeline({ onComplete: done });
      tl.fromTo(el, { height: 0, overflow: "hidden" }, { height: "auto", duration: 0.9, ease: "expo.inOut", clearProps: "height,overflow" }).from(
        el.querySelectorAll("[data-stagger]"),
        { y: 36, opacity: 0, duration: 0.8, ease: "expo.out", stagger: { amount: 0.5 }, clearProps: "transform,opacity" },
        0.3,
      );
      return () => void tl.kill();
    }
    const section = el.closest("section");
    if (section && section.getBoundingClientRect().top < 0) scroller.lenis?.scrollTo(section, { duration: 0.8, force: true });
    const tween = gsap.to(el, {
      height: 0,
      overflow: "hidden",
      duration: 0.7,
      ease: "expo.inOut",
      onComplete: () => {
        setShown(false);
        requestAnimationFrame(done);
      },
    });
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
 * The button that opens and closes a section. Both labels sit in the same spot and crossfade,
 * so the button keeps one width and nothing next to it moves.
 */
export function OpenButton({ open, onClick, more, less, controls }: { open: boolean; onClick: () => void; more: string; less: string; controls: string }) {
  return (
    <button className="btn btn--line-blue open-btn" aria-expanded={open} aria-controls={controls} onClick={onClick}>
      <span aria-hidden={open}>{more}</span>
      <span aria-hidden={!open}>{less}</span>
    </button>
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
