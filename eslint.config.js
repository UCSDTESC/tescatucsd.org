// The lint rules of this project. Run them with `npm run lint`.
// The project-specific rules below are the code rules in CONTRIBUTING.md, checked automatically.
import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

// Files that may use the `style` attribute, because the value is computed while the page runs
// (for example a photo's crop that comes from data). Fixed values must be Tailwind classes.
const MAY_USE_STYLE = [
  "src/components/OrgLogo.tsx", // each logo's tile color and size, from data
  "src/pages/Organizations/OrgGrid.tsx", // how many columns the closing note spans, from the logos shown
  "src/pages/Organizations/OrgPanel.tsx", // where the panel's point is, from the picked logo's place in its row
  "src/pages/Home/BoardFan.tsx", // each portrait's tilt in the fan, from data
  "src/pages/Board/MemberCard.tsx", // each photo's crop, from data
];

const noEffectInComponent = {
  selector: "CallExpression[callee.name=/^use(Layout)?Effect$/]",
  message: "Put this effect in a custom hook with a descriptive name in src/hooks/ (see CONTRIBUTING.md).",
};
const noStyleAttribute = {
  selector: "JSXAttribute[name.name='style']",
  message: "Use Tailwind classes. `style` is only for values computed at run time; add the file to MAY_USE_STYLE in eslint.config.js if it is one.",
};

export default tseslint.config(
  { ignores: ["dist", "design", "public", "gulpfile.mjs"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: { ecmaVersion: 2022, globals: globals.browser },
    plugins: { "react-hooks": reactHooks },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      // one way to define things: named functions, components and hooks are `function` declarations;
      // arrow functions are for inline callbacks only
      "func-style": ["error", "declaration", { allowArrowFunctions: false }],
      "no-restricted-syntax": ["error", noEffectInComponent, noStyleAttribute],
      // styling is Tailwind: the only CSS file is src/index.css, imported once in src/main.tsx
      "no-restricted-imports": ["error", { patterns: [{ group: ["*.css"], message: "Style with Tailwind classes. The only CSS file is src/index.css." }] }],
    },
  },
  // custom hooks are where effects live
  { files: ["src/hooks/**/*.{ts,tsx}"], rules: { "no-restricted-syntax": ["error", noStyleAttribute] } },
  ...(MAY_USE_STYLE.length ? [{ files: MAY_USE_STYLE, rules: { "no-restricted-syntax": ["error", noEffectInComponent] } }] : []),
  { files: ["src/main.tsx"], rules: { "no-restricted-imports": "off" } },
);
