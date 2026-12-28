# facebas

A modern monorepo powered by [Turborepo](https://turborepo.dev/), [pnpm](https://pnpm.io/), [Convex](https://convex.dev/), and [Better Auth](https://www.better-auth.com/).

## Project Structure

```
facebas/
├── apps/
│   ├── native/            # Expo / React Native app (@repo/native)
│   └── web/               # Next.js App Router app (@repo/web)
├── packages/
│   └── backend/           # Shared Convex backend + Better Auth (@repo/backend)
├── turbo/generators/      # Custom @turbo/gen package generator
├── .oxfmtrc.json          # oxfmt formatter configuration
├── .oxlintrc.json         # oxlint linter configuration
├── tsconfig.base.json     # Shared base TypeScript configuration
└── turbo.json             # Turborepo task pipeline
```

## Tech Stack

- **Monorepo**: [Turborepo](https://turborepo.dev/) v2, [pnpm](https://pnpm.io/) v12
- **Backend**: [Convex](https://convex.dev/) (`@repo/backend`)
- **Auth**: [Better Auth](https://www.better-auth.com/) via `@convex-dev/better-auth` (with `@better-auth/expo` for native)
- **Web**: [Next.js](https://nextjs.org/) App Router (`@repo/web`)
- **Mobile**: [Expo](https://expo.dev/) + Expo Router (`@repo/native`)
- **Tooling**: TypeScript 7 (`@effect/tsgo` & `@effect/language-service`), `oxlint`, `oxfmt`

## Prerequisites

- Node.js >= 24
- pnpm 12.21.0 (enforced via `packageManager` field)

## Getting Started

```bash
# 1. Install dependencies
pnpm install

# 2. Configure and start Convex backend (creates deployment & generates convex/_generated)
pnpm --filter @repo/backend run dev:setup

# 3. Set Convex environment variables
pnpm --filter @repo/backend exec convex env set BETTER_AUTH_SECRET "$(openssl rand -base64 32)"
pnpm --filter @repo/backend exec convex env set SITE_URL http://localhost:3000

# 4. Copy .env.example to .env.local in apps/web and apps/native and fill in your Convex URLs
cp apps/web/.env.example apps/web/.env.local
cp apps/native/.env.example apps/native/.env.local

# 5. Start all workspaces in development mode
pnpm dev
```

## Available Scripts

```bash
pnpm dev              # Run all apps and Convex dev server
pnpm build            # Build all packages and apps
pnpm test             # Run tests across workspaces
pnpm lint             # Lint with oxlint
pnpm format           # Format files with oxfmt --write
pnpm format:check     # Check formatting without writing
pnpm typecheck        # Type-check all packages and apps
pnpm gen              # Run Turborepo generator interactively
pnpm clean            # Remove node_modules and run clean tasks
```

### Adding a New Shared Package

```bash
pnpm turbo gen package --args <name>
```
