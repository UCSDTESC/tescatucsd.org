import { Shader, StudioBackground, FilmGrain } from "shaders/react";

export type BandTone = "blue" | "dark";

/**
 * The colors of the moving light for each kind of dark section. `color` is the section's own background color
 * (the same as --blue and --dark in site.css), so the picture blends into the flat color it sits on.
 */
const TONES: Record<BandTone, { color: string; key: string; fill: string; back: string; seed: number }> = {
  blue: { color: "#11426B", key: "#3F86C2", fill: "#1D5F96", back: "#0C3152", seed: 12 },
  dark: { color: "#373536", key: "#6B6668", fill: "#4A4648", back: "#262425", seed: 41 },
};

/**
 * The picture itself: a wall lit by soft studio lights that drift very slowly, with a little film grain on top.
 * Only cheap parts are used (one generator and grain, no blur), so it costs a fraction of a millisecond per frame.
 * This file is loaded on demand by BandShader.tsx, so the shader library is not in the first download.
 */
export default function BandShaderCanvas({ tone, onReady }: { tone: BandTone; onReady: () => void }) {
  const t = TONES[tone];
  return (
    <Shader disableTelemetry onReady={onReady} style={{ width: "100%", height: "100%" }}>
      <StudioBackground
        color={t.color}
        keyColor={t.key}
        keyIntensity={44}
        keySoftness={85}
        fillColor={t.fill}
        fillIntensity={26}
        fillSoftness={90}
        fillAngle={80}
        backColor={t.back}
        backIntensity={22}
        backSoftness={90}
        brightness={88}
        vignette={6}
        center={{ x: 0.5, y: 1 }}
        lightTarget={40}
        wallCurvature={60}
        ambientIntensity={70}
        ambientSpeed={0.5}
        seed={t.seed}
      />
      <FilmGrain strength={0.035} bias={0} />
    </Shader>
  );
}
