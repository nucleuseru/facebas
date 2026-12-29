# Graph Report - facebas  (2026-12-29)

## Corpus Check
- 73 files · ~12,520 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .hbs 5, .example 3)

## Summary
- 546 nodes · 683 edges · 46 communities (36 shown, 10 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0ef98d64`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- tasks
- helpers.ts
- compilerOptions
- dependencies
- with
- web/package.json
- .oxlintrc.json
- catalog
- index.ts
- scripts
- tsconfig.base.json
- convex/package.json
- shared/package.json
- expo
- compilerOptions
- compilerOptions
- scripts
- convex.json
- css.d.ts
- native/package.json
- components.json
- dependencies
- layout.tsx
- metro.config.js
- button.tsx
- .oxfmtrc.json
- _layout.tsx
- scripts
- index.tsx
- updates
- tasks.ts
- expo-linking@~58.0.18
- next
- convex/tsconfig.json
- shared/tsconfig.json
- @playwright/test
- pull_request_template.md
- expo-system-ui@~58.0.7

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 20 edges
2. `scripts` - 16 edges
3. `expo` - 13 edges
4. `rules` - 10 edges
5. `compilerOptions` - 9 edges
6. `parseClientEnv()` - 8 edges
7. `tasks` - 8 edges
8. `buildPackageActions()` - 8 edges
9. `validatePackageName()` - 8 edges
10. `scripts` - 8 edges

## Surprising Connections (you probably didn't know these)
- `TaskCardProps` --references--> `TaskStatus`  [EXTRACTED]
  apps/native/src/components/task-card.tsx → packages/shared/src/task.ts
- `TaskSummaryProps` --references--> `TaskStatus`  [EXTRACTED]
  apps/web/src/components/task-summary.tsx → packages/shared/src/task.ts
- `getNativeEnv()` --calls--> `parseClientEnv()`  [EXTRACTED]
  apps/native/src/lib/env.ts → packages/shared/src/env.ts
- `getWebEnv()` --calls--> `parseClientEnv()`  [EXTRACTED]
  apps/web/src/lib/env.ts → packages/shared/src/env.ts
- `TaskSummary()` --calls--> `summarizeTasks()`  [EXTRACTED]
  apps/web/src/components/task-summary.tsx → packages/shared/src/task.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Root Monorepo Tooling Configuration** — tsconfig_base, oxlintrc, oxfmtrc, turbo [EXTRACTED 1.00]

## Communities (46 total, 10 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, effect@catalog:, @effect/tsgo@0.73.4, oxfmt@^0.79.0, oxlint@1.94.0, oxlint-tsgolint@7.0.2008, turbo@^2.11.13, @turbo/gen@^2.11.13 (+17 more)

### Community 1 - "tasks"
Cohesion: 0.08
Nodes (24): Turborepo, dependsOn, env, inputs, outputs, cache, cache, cache (+16 more)

### Community 2 - "helpers.ts"
Cohesion: 0.25
Nodes (14): @turbo/gen, buildPackageActions(), generator(), assertValid(), findExistingTsPackageByName(), getRepoRoot(), getTsPackageShortName(), isRecord() (+6 more)

### Community 3 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, esModuleInterop, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, module, moduleResolution, noFallthroughCasesInSwitch (+12 more)

### Community 4 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, convex@catalog:, expo-constants@~58.0.16, expo-symbols@~58.0.5, @expo/ui@~58.2.1, react@catalog:, react-native-safe-area-context@~5.11.1, react-native-screens@~4.31.0 (+9 more)

### Community 5 - "with"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, jobs, verify, name, on, pull_request (+15 more)

### Community 6 - "web/package.json"
Cohesion: 0.11
Nodes (23): devDependencies, babel-plugin-react-compiler@^1.0.0, jsdom@^31.3.0, tailwindcss@catalog:, @tailwindcss/turbopack@^4.3.5, @testing-library/jest-dom@^8.0.0, @types/react@catalog:, @types/react-dom@^19.3.0 (+15 more)

### Community 7 - ".oxlintrc.json"
Cohesion: 0.08
Nodes (24): categories, correctness, perf, suspicious, env, builtin, extends, ignorePatterns (+16 more)

### Community 8 - "catalog"
Cohesion: 0.13
Nodes (14): allowBuilds, esbuild, @parcel/watcher, @swc/core, catalog, convex, effect, @effect/vitest (+6 more)

### Community 9 - "index.ts"
Cohesion: 0.12
Nodes (23): TaskCardProps, createNativeConvexClient(), getNativeEnv(), HomePage(), SAMPLE_TASKS, TaskSummary(), TaskSummaryProps, createWebConvexClient() (+15 more)

### Community 10 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, clean, dev, fallow, fallow:audit, format, format:check (+8 more)

### Community 11 - "tsconfig.base.json"
Cohesion: 0.27
Nodes (9): @effect/language-service, @effect/tsgo, Node.js, oxlint, pnpm, Turborepo Package Generator, Turborepo Monorepo Template, TypeScript 7 (+1 more)

### Community 12 - "convex/package.json"
Cohesion: 0.11
Nodes (21): dependencies, convex@catalog:, devDependencies, convex-test@^0.0.76, @edge-runtime/vm@^5.0.0, vite@^8.4.6, vitest@catalog:, convex (+13 more)

### Community 13 - "shared/package.json"
Cohesion: 0.13
Nodes (16): dependencies, effect@catalog:, devDependencies, @effect/vitest@catalog:, vitest@catalog:, exports, ./tokens.css, effect (+8 more)

### Community 14 - "expo"
Cohesion: 0.10
Nodes (20): edgeToEdgeEnabled, package, projectId, typedRoutes, expo, android, experiments, extra (+12 more)

### Community 15 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, allowImportingTsExtensions, allowJs, incremental, jsx, lib, noEmit, paths (+3 more)

### Community 16 - "compilerOptions"
Cohesion: 0.22
Nodes (8): compilerOptions, allowImportingTsExtensions, jsx, noEmit, paths, types, extends, include

### Community 17 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, android, dev, e2e:maestro, ios, test, typecheck, web

### Community 20 - "native/package.json"
Cohesion: 0.19
Nodes (13): devDependencies, jest@^30.5.2, jest-expo@~58.0.18, @types/jest@^30.0.0, @types/react@catalog:, @types/react, main, name (+5 more)

### Community 23 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 24 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, convex@catalog:, @phosphor-icons/react@^2.1.10, react@catalog:, react-dom@^19.3.1, @repo/shared@workspace:*, shadcn@^4.24.1, tw-animate-css@^1.5.0 (+7 more)

### Community 25 - "layout.tsx"
Cohesion: 0.20
Nodes (4): cn@^0.5.2, geist, metadata, cn

### Community 26 - "metro.config.js"
Cohesion: 0.25
Nodes (7): config, { getDefaultConfig }, { withUniwindConfig }, expo@~58.1.5, uniwind@^1.14.1, expo, uniwind

### Community 27 - "button.tsx"
Cohesion: 0.33
Nodes (6): @base-ui/react@^1.10.0, class-variance-authority@^0.7.1, Button(), buttonVariants, @base-ui/react, class-variance-authority

### Community 28 - ".oxfmtrc.json"
Cohesion: 0.25
Nodes (7): ignorePatterns, overrides, $schema, sortImports, sortTailwindcss, functions, oxfmt

### Community 29 - "_layout.tsx"
Cohesion: 0.29
Nodes (4): expo-router@~58.1.2, expo-status-bar@~58.0.6, expo-router, expo-status-bar

### Community 30 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, start, test, test:e2e, typecheck

### Community 31 - "index.tsx"
Cohesion: 0.29
Nodes (6): react-native@0.88.2, @testing-library/react-native@^14.1.1, HomeScreen(), TaskCard(), react-native, @testing-library/react-native

### Community 32 - "updates"
Cohesion: 0.11
Nodes (17): patterns, patterns, effect, expo, oxc, testing, patterns, day (+9 more)

### Community 33 - "tasks.ts"
Cohesion: 0.09
Nodes (8): @testing-library/react@^16.3.3, taskStatusValidator, create, list, taskDocValidator, updateStatus, modules, @testing-library/react

### Community 35 - "expo-linking@~58.0.18"
Cohesion: 0.33
Nodes (4): expo-linking@~58.0.18, @repo/shared@workspace:*, @repo/shared, expo-linking

### Community 40 - "next"
Cohesion: 0.50
Nodes (3): nextConfig, next@^16.5.3, next

### Community 42 - "convex/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, jsx, noEmit, extends, include

### Community 43 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, allowImportingTsExtensions, noEmit, extends, include

### Community 44 - "@playwright/test"
Cohesion: 0.40
Nodes (3): @playwright/test@^1.66.1, port, @playwright/test

### Community 45 - "pull_request_template.md"
Cohesion: 0.50
Nodes (3): Changes, Summary, Verification

## Knowledge Gaps
- **1 isolated node(s):** `Node.js`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 262 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `index.tsx` to `index.ts`, `native/package.json`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **What connects `Node.js` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10153846153846154 - nodes in this community are weakly interconnected._
- **Why does `@turbo/gen` connect `helpers.ts` to `package.json`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `tasks` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `@testing-library/react` connect `tasks.ts` to `web/package.json`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._