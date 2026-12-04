# `@repo/eslint-config`

Shared ESLint 10 flat configs.

- `@repo/eslint-config/base` — JavaScript + typescript-eslint recommended, turbo, prettier
- `@repo/eslint-config/react` — `base` + @eslint-react rules (incl. rules-of-hooks, exhaustive-deps), browser globals

Usage in a package's `eslint.config.js`:

```js
import react from "@repo/eslint-config/react";

export default react;
```
