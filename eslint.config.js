import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default [
  { ignores: ["dist"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: {
        window: "readonly", document: "readonly", console: "readonly",
        localStorage: "readonly", sessionStorage: "readonly", fetch: "readonly",
        setTimeout: "readonly", clearTimeout: "readonly",
        setInterval: "readonly", clearInterval: "readonly",
        URL: "readonly", URLSearchParams: "readonly", FormData: "readonly",
        alert: "readonly", confirm: "readonly", navigator: "readonly",
        location: "readonly", history: "readonly", matchMedia: "readonly",
        IntersectionObserver: "readonly", ResizeObserver: "readonly",
        requestAnimationFrame: "readonly", cancelAnimationFrame: "readonly",
        Event: "readonly", CustomEvent: "readonly", HTMLElement: "readonly",
        FileReader: "readonly", Blob: "readonly", process: "readonly",
      },
    },
    plugins: {
      react,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    settings: { react: { version: "18.3" } },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs["jsx-runtime"].rules,
      ...reactHooks.configs.recommended.rules,
      "no-undef": "error",
      // Codebase does not use PropTypes; enabling this flags every component.
      "react/prop-types": "off",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },
];
