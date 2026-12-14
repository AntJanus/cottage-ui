# CLAUDE.md

Guidance for AI coding agents working in this repository.

## Repository Visibility: PUBLIC

**This repo is PUBLIC on GitHub (`AntJanus/cottage-ui`) and the package is PUBLISHED ON NPM
as `@antjanus/cottage-ui`.** Everything committed here is world-readable and permanent, and
anything exported from `lib/main.ts` is public API that outside consumers depend on.

- Before every commit, scrub PII and secrets: no API keys, tokens, `.env` values, real emails
  (beyond intended author attribution), internal/employer identifiers, or absolute paths
  containing a username (`/Users/<user>/...`).
- When in doubt, run the `/publish-check` privacy scan over the diff before pushing.

## Project Overview

A small, accessible React + Tailwind component library of 14 UI primitives, published to npm
under the MIT license.

| | |
|---|---|
| Package | `@antjanus/cottage-ui` |
| Local version (`package.json`) | `2.0.0` |
| Latest published on npm | `2.0.0` (published versions: `1.0.0`, `2.0.0`) |
| Git tags | `v0.1.2`, `v1.0.0`, `v2.0.0` |
| Peer dependencies | `react` and `react-dom`, `^18.0.0 \|\| ^19.0.0` |
| Package manager | npm (use npm commands, not pnpm/yarn) |
| License | MIT |

Local and published versions are in sync. `main` carries commits after the `chore(release):
2.0.0` commit (theming docs, Storybook theme toolbar, visibility docs) — all `chore`/`docs`,
so semantic-release correctly cut no release for them.

## Development Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (runs `husky` via `prepare`) |
| `npm run dev` | Vite dev server for the `src/` demo app |
| `npm run storybook` | Storybook on port 6006 |
| `npm run build-storybook` | Static Storybook to `storybook-static/` |
| `npm run lint` | `eslint . --max-warnings 0` — zero warnings tolerated |
| `npm run test -- --run` | Vitest single run (`npm run test` alone watches) |
| `npm run coverage` | Vitest with v8 coverage + thresholds |
| `npm run build` | `rm -rf dist` (prebuild) → `tsc` → `vite build` |
| `npm run preview` | Preview the built demo app |

Current state of the gates, verified 2026-09-08: **156 tests across 15 files pass**, lint is
clean, build emits `dist/cottage-ui.js` (14.92 kB), `dist/cottage-ui.umd.cjs` (11.49 kB),
`dist/cottage-ui.css` (22.55 kB) and a rolled-up `dist/cottage-ui.d.ts`.

## Architecture

### Directory layout

| Path | Role |
|---|---|
| `lib/` | **The published library.** Only this ships. |
| `lib/main.ts` | Sole entry point — the public API surface |
| `lib/tailwind.css` | Semantic color tokens and the four themes |
| `lib/<Component>/` | One folder per component: `.tsx`, `.test.tsx`, `.stories.tsx` |
| `lib/test/setup.ts` | Vitest setup (jest-dom matchers) |
| `lib/Recipes/` | Tested usage recipes (form, dialog, layout) and their stories; built only from `lib/main.ts` exports, not exported themselves |
| `src/` | Local demo app only — **never published** |
| `.storybook/` | `main.ts` + `preview.tsx` (theme/mode toolbar lives here) |
| `docs/` | `GETTING_STARTED.md` (install-to-first-screen guide), phase summaries, type-bundling notes, demo screenshot |
| `dist/` | Build output, gitignored |

### Build and packaging

- Vite library mode, entry `lib/main.ts`, `copyPublicDir: false` so demo assets never leak
  into the bundle.
- `vite-plugin-dts` with `rollupTypes: true` produces a single `dist/cottage-ui.d.ts`.
- `react`, `react-dom`, and `react/jsx-runtime` are externalized — they are peer deps, never
  bundled.
- `files` ships only `dist`, `README.md`, `LICENSE`. `sideEffects: ["*.css"]` keeps the CSS
  import from being tree-shaken away.
- `exports` map: `.` → types/import/require; `./dist/cottage-ui.css` → the stylesheet, which
  consumers must import themselves.

### Test setup

Vitest + jsdom + Testing Library, globals enabled, `css: true`. Coverage thresholds are
enforced in `vite.config.ts`: **90% lines / functions / statements, 85% branches**, measured
over `lib/**` excluding tests, stories, `lib/test/**`, and `main.ts`.

## Public API — exported components

All 14 are named exports from `lib/main.ts`, each with its enums and its `Props` type.

| Component | Enums exported | Types exported | forwardRef |
|---|---|---|---|
| `Button` | `BUTTON_VARIANTS`, `BUTTON_SIZES` | `ButtonProps` | yes |
| `Input` | `INPUT_VARIANTS`, `INPUT_SIZES` | `InputProps` | yes |
| `TextArea` | `TEXTAREA_VARIANTS` | `TextAreaProps` | yes |
| `Select` | `SELECT_VARIANTS` | `SelectProps`, `SelectOption` | yes |
| `Checkbox` | `CHECKBOX_VARIANTS` | `CheckboxProps` | yes |
| `Label` | `LABEL_VARIANTS` | `LabelProps` | no |
| `Card` | `CARD_VARIANTS` | `CardProps` | no |
| `Alert` | `ALERT_VARIANTS` | `AlertProps` | no |
| `Badge` | `BADGE_VARIANTS` | `BadgeProps` | no |
| `Avatar` | `AVATAR_SIZES` | `AvatarProps` | no |
| `Spinner` | `SPINNER_SIZES` | `SpinnerProps` | no |
| `Divider` | `DIVIDER_ORIENTATIONS` | `DividerProps` | no |
| `Stack` | `STACK_DIRECTIONS`, `STACK_GAPS` | `StackProps` | no |
| `Tabs` | `TAB_VARIANTS` | `TabsProps`, `TabItem` | no |
| `Modal` | `MODAL_SIZES` | `ModalProps` | no |

`lib/main.ts` also does `import './tailwind.css'` at the top — that is what produces
`dist/cottage-ui.css`. Keep it first.

Every component extends the matching `ComponentPropsWithoutRef<'element'>` (several with
`Omit` for props they own, e.g. `Input` omits `size`, `Checkbox` omits `type`), so native
attributes pass through and `className` composes with the internal classes.

## Release Process

**Releases are automated by semantic-release. Do not bump versions or publish by hand.**

- `.github/workflows/release.yml` runs `npx semantic-release` on every push to `main`, using
  `NPM_TOKEN` and `GITHUB_TOKEN` repo secrets.
- `.releaserc.json` releases from `main` with commit-analyzer, release-notes-generator,
  `@semantic-release/changelog` (writes `CHANGELOG.md`), `@semantic-release/git` (commits
  `CHANGELOG.md`, `package.json`, `package-lock.json` as `chore(release): <version> [skip ci]`),
  and `@semantic-release/github`.
- The version in `package.json` is therefore **written by CI**, not by a human.
- `prepublishOnly` runs `npm run build` as a backstop.
- Commit messages drive the version bump, so they must be conventional commits — enforced
  locally by commitlint via the husky `commit-msg` hook (`@commitlint/config-conventional`,
  lower-case subject, header ≤100 chars).
- The husky `pre-commit` hook runs `npm run lint && npm run test -- --run && npm run build`.
  Every commit already passes the full gate.
- `.github/workflows/ci.yml` runs lint, test, build on PRs and pushes to `main`, plus a dist
  check that fails if `dist/vite.svg` appears or `dist/cottage-ui.d.ts` is missing.

## Documentation site

The Storybook is published at https://antjanus.github.io/cottage-ui/ by
`.github/workflows/docs.yml` (GitHub Pages, source set to GitHub Actions), on every push to
`main` and on manual dispatch. It runs `npm run build-storybook` and uploads `storybook-static/`.
Storybook's output uses relative asset paths, so the `/cottage-ui/` subpath needs no base setting.

- `tags: ['autodocs']` in `.storybook/preview.tsx` gives every component a Docs page with a props
  table and live examples; keep `argTypes` descriptions in each story up to date, they feed that table.
- `.storybook/main.ts` drops the `vite:dts` plugin from the merged `vite.config.ts`, so the docs
  build does not need a prior `npm run build`.
- The docs workflow is separate from semantic-release; docs-only changes use `docs:`/`ci:` commits.

Note: `RELEASE_CHECKLIST.md` still describes a manual `npm version` / `npm publish` flow and
calls semantic-release "future". That document is stale — semantic-release has been live since
the v2.0.0 release. Follow this file, not that one.

## Theming (semantic color tokens)

Colors are addressed by **semantic role**, never raw hue. Never write a Tailwind
palette class (`bg-orange-700`, `text-gray-500`, `border-blue-500`) in a component —
use a role token so the component recolors with the active theme.

- Tokens live in `lib/tailwind.css`: `@theme inline` maps Tailwind color utilities
  to `--cu-*` base variables; each theme block swaps the `--cu-*` values.
- Themes: `cottage` (default, AJ signature), `graphite`, `evergreen`, `bloom`.
  Modes: light (default) and `data-mode="dark"`. Switch by setting
  `data-theme` / `data-mode` on any ancestor (e.g. `<html>`).
- Role utilities:
  - Structure: `bg-background`, `bg-surface`, `bg-surface-raised`, `border-border`,
    `border-border-strong` (form controls), `text-foreground`, `text-muted-foreground`,
    `text-subtle-foreground`.
  - Brand: `bg-primary` / `bg-primary-hover` / `text-primary-foreground`,
    `accent-primary` (form accents), `bg-accent`.
  - Secondary action: `bg-neutral` / `bg-neutral-hover` / `text-neutral-foreground`.
  - Status: `success` / `warning` / `error` / `info`, each with a `-soft` background
    and a `-strong` text variant for badges/alerts (e.g. `bg-error-soft text-error-strong`).
- `-soft` / `-strong` are derived with `color-mix(in oklab, …)`; all `-strong`-on-`-soft`
  pairs are WCAG AA (≥4.5:1) verified in both modes. Keep that property when adding roles.
- Palettes come from the `color-system` skill (Terracotta + Lunar Valley signature for
  Cottage; Graphite/Evergreen/Bloom UI sets). Re-verify contrast if you change a hex.

## Component Structure

Create in `lib/ComponentName/`:
- `ComponentName.tsx`
- `ComponentName.test.tsx`
- `ComponentName.stories.tsx`

### `ComponentName.tsx`

- Use `import type` for type-only React imports.
- Use normal React imports when hooks/runtime APIs are needed.
- Export enums in UPPER_SNAKE_CASE with lowercase values.
- Define internal `Record<ENUM, string>` styling maps (these stay module-private).
- Extend `ComponentPropsWithoutRef<'element'>`, `Omit`-ing any prop name the component
  redefines, and **export the props interface** — it is re-exported from `lib/main.ts` so
  consumers can type their wrappers.
- Export the component as a named export.
- Return type should be `ReactNode`.
- Form controls and anything a consumer may need a DOM handle on wrap in
  `React.forwardRef` and set `displayName`.
- Compose incoming `className` onto the internal classes rather than replacing them.

### `ComponentName.test.tsx`

- `describe("Component: ComponentName", ...)`
- Cover default render, enum variants/sizes, and handlers.
- Prefer `screen.getByRole`.
- Use inline snapshots for markup.
- Coverage thresholds are enforced — a new component with thin tests fails `npm run coverage`.

### `ComponentName.stories.tsx`

- `import type { Meta, StoryObj } from '@storybook/react-vite'`
- Include `argTypes` for exposed props.
- Enum controls should use `Object.values(ENUM)`.
- Provide at least `Default` + one meaningful variant story.

## Export Contract

Update `lib/main.ts` for each component — component, enums, and types:

```ts
import './tailwind.css'
export { ComponentName, COMPONENT_VARIANTS } from './ComponentName/ComponentName'
export type { ComponentNameProps } from './ComponentName/ComponentName'
```

A component not listed in `lib/main.ts` does not exist as far as consumers are concerned.

## API Stability

The npm package is at 2.0.0 and has outside consumers. Anything reachable from `lib/main.ts`
is public API.

- Removing or renaming an export, an enum member, or a prop is a **breaking change** — it
  needs a `feat!:` / `BREAKING CHANGE:` commit so semantic-release cuts a major.
- Recoloring counts. The v2.0.0 breaking change was that the default theme changed the
  rendered colors of every component; the JS/TS API was untouched but the emitted CSS utility
  classes changed. Treat visual token changes as consumer-visible.
- Additive props with defaults, new components, and new enum members are `feat:` (minor).

## Accessibility Expectations

- Controls must have accessible names.
- Preserve keyboard accessibility for custom widgets (Tabs, Modal).
- Error visual states on fields should also use `aria-invalid`.
- Dialogs require an accessible name (`aria-labelledby` or `aria-label`).
- Modal has a focus trap and Tabs has keyboard navigation with an active-tab guard — both are
  covered by tests; do not regress them. Patterns are documented in `ACCESSIBILITY.md`.

## Verification Gate

Always run before finalizing:

```bash
npm run lint
npm run test -- --run
npm run build
```

## Do Not

- Do not hand-bump `package.json` version, run `npm publish`, or create `v*` git tags —
  semantic-release owns all three.
- Do not write raw Tailwind palette classes (`bg-orange-700`, `text-gray-500`) in a component;
  use semantic role tokens.
- Do not add a component to `lib/` without also exporting it (and its enums and props type)
  from `lib/main.ts`.
- Do not put library code in `src/` — that is the demo app and is not published.
- Do not add runtime `dependencies`; React stays a peer dependency and nothing else should be
  bundled into consumers' apps.
- Do not remove or rename a public export without a breaking-change commit.
- Do not commit with a non-conventional commit message; commitlint will reject it and
  semantic-release depends on the format.
- Do not add `react`/`react-dom` to `dependencies` or widen `files` beyond `dist`, `README.md`,
  `LICENSE`.
- Do not create a `QA.md` — manual-QA checklists were retired portfolio-wide 2026-08-24.
  Hands-on checks are filed as `ROADMAP.md` items instead.
- Do not commit PII, secrets, or absolute paths containing a username; this repo is public.
