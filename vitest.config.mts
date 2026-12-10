// Settings for the tests (`npm test`). The tests are the files named *.test.ts or *.test.tsx in src/.
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", include: ["src/**/*.test.{ts,tsx}"], setupFiles: ["src/tests/setup.ts"], css: false },
});
