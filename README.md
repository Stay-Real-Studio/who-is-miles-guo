# who-is-miles-guo

pnpm + Turborepo monorepo.

## Apps and packages

- `apps/wimg-web` — the web app, built with [TanStack Start](https://tanstack.com/start) and [Tailwind CSS](https://tailwindcss.com/), deployed to Vercel
- `packages/ui` — shared React components; styles are compiled to `dist/` with a `ui-` class prefix
- `packages/config-tailwind` — shared Tailwind config
- `packages/config-eslint` — shared ESLint config
- `packages/config-typescript` — shared `tsconfig.json`s

## Commands

```sh
pnpm install
pnpm dev         # run all apps in dev mode
pnpm build
pnpm lint
pnpm type-check
pnpm format      # prettier
```

CI (`.github/workflows/ci.yml`) runs install, type-check, lint and build on every push to `main` and on every pull request.
