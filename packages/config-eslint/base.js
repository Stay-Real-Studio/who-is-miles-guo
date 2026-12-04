import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import turbo from "eslint-config-turbo/flat";
import tseslint from "typescript-eslint";

/**
 * Shared ESLint flat config for TypeScript packages.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export default tseslint.config(
  { ignores: ["**/node_modules/**", "**/dist/**"] },
  js.configs.recommended,
  tseslint.configs.recommended,
  turbo,
  // Last: turns off rules that conflict with Prettier formatting.
  prettier,
);
