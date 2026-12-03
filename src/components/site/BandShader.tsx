import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { BandTone } from "./BandShaderCanvas";

const Canvas = lazy(() => import("./BandShaderCanvas"));

/**
 * A slowly moving soft light behind a dark section (the past-event posters, funding, the footer).
 * Put it first inside a section that has the `has-shader` class (site.css).
 *
 * It is decoration only. The section keeps its flat background color, and this picture fades in over it once
 * it is drawing. So nothing changes for a browser that cannot run it (no WebGPU), and for a visitor whose
 * device is set to "reduce motion" it is never loaded at all. It is not loaded on phones either, and on other
 * screens only once the section is near the screen.
 */
export default function BandShader({ tone }: { tone: BandTone }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("gpu" in navigator)) return; // no WebGPU: keep the flat color
    // The shader library is a large download (about 400 KB), so phones and visitors who asked their browser
    // to save data keep the flat color too.
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(max-width: 760px)").matches) return;
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className={`band-shader${ready ? " is-on" : ""}`} aria-hidden="true">
      {near && (
        <Suspense fallback={null}>
          <Canvas tone={tone} onReady={() => setReady(true)} />
        </Suspense>
      )}
    </div>
  );
}
