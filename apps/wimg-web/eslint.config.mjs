import react from "@repo/eslint-config/react";

export default [
  {
    ignores: [".vinxi/**", ".vercel/**", ".output/**", "app/routeTree.gen.ts"],
  },
  ...react,
];
