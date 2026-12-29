---
trigger: always_on
---

# facebas Project Meta

`facebas` uses the following technologies and tools. All contributions and operations should adhere to their patterns and conventions:

- **Package Manager**: pnpm (`nodeLinker: hoisted` for React Native / Expo compatibility)
- **Monorepo Management**: Turborepo
- **Runtime Environment**: Node.js (`>=24`)
- **Workspaces**:
  - `apps/web` (`@repo/web`) — Next.js 16 + Tailwind CSS v4 + Vitest / RTL + Playwright
  - `apps/native` (`@repo/native`) — Expo 58 + Expo Router + Uniwind + EAS + `jest-expo` / RNTL + Maestro
  - `packages/convex` (`@repo/convex`) — Convex backend (`src/` via `convex.json`) + `convex-test`
  - `packages/shared` (`@repo/shared`) — Shared Effect v4 domain schemas, client env parsing & CSS tokens
- **Defaults**: **Convex** as the backend; **Better Auth** for authentication; **shadcn/ui** for web UI components; prioritize **Expo UI** (`@expo/ui`) and **Expo Symbols** (`expo-symbols`) for native components and icons (SF Symbols on iOS, Material Icons on Android).
- **Tooling**: `oxfmt`, `oxlint`, TypeScript 7 (`@effect/tsgo`), `effect` v4, `fallow`, `graphify`

## Development Guidelines

1. **Package Management**: Always use `pnpm` (and `pnpm dlx` instead of `npx`). Avoid `npm`, `npx`, and `yarn`.
2. **Task Execution**: Use root scripts (`pnpm verify`, `pnpm build`, `pnpm lint`, `pnpm format`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm fallow:audit`) or targeted filters (`pnpm --filter @repo/<pkg> <script>`) during iteration.
3. **Tooling**: Use root-configured tools (`.oxfmtrc.json`, `.oxlintrc.json`, `tsconfig.base.json`). Do not add per-package ESLint/Prettier configs or weaken root configs to silence errors.
4. **Monorepo Structure**: Shared packages live in `packages/` under `@repo/*`, extend `../../tsconfig.base.json`, and are consumed as source TypeScript (no build step required).
5. **Package Generation**: Use `pnpm turbo gen package --args <name>` to create a new shared TypeScript package.
6. **Generated & Template Files**: Do not hand-edit `packages/convex/src/_generated/**`, `next-env.d.ts`, or `uniwind-types.d.ts`. Existing `task*` files across workspaces are disposable smoke-test scaffolding.
7. **Verify Before Finishing**: Run `pnpm verify` after code or config changes.
