import eslintReact from "@eslint-react/eslint-plugin";
import globals from "globals";
import tseslint from "typescript-eslint";
import base from "./base.js";

/**
 * Shared ESLint flat config for React apps and libraries.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export default tseslint.config(
  ...base,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    ...eslintReact.configs["recommended-typescript"],
  },
  {
    languageOptions: { globals: { ...globals.browser } },
  },
  {
    files: ["**/*.config.{js,mjs,ts}"],
    languageOptions: { globals: { ...globals.node } },
  },
);
