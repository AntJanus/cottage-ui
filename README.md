# Cottage UI

> 🌐 **PUBLIC repository** — hosted publicly on GitHub. Scrub PII and secrets before every commit.

A React component library built with TypeScript, TailwindCSS, and Vite. Created as part of the [Build A React UI Library series](https://www.youtube.com/playlist?list=PLcfAVClOb1BiA6oIfHQ6Am3lpWzOmMO6J).

## Documentation site

Browse every component with its props table and live examples at
**https://antjanus.github.io/cottage-ui/**. It is the Storybook, rebuilt and deployed to GitHub Pages on every push to `main`.

## Demo

![Cottage UI Components](docs/demo.png)

## Features

- TypeScript-first component library
- TailwindCSS utility styling
- ESM + UMD bundles
- Vitest + React Testing Library coverage
- Storybook docs with `@storybook/react-vite`
- Bundled type declarations

## Installation

```bash
npm install @antjanus/cottage-ui
```

## Usage

```tsx
import { Button, BUTTON_VARIANTS, BUTTON_SIZES } from '@antjanus/cottage-ui'
import '@antjanus/cottage-ui/dist/cottage-ui.css'

function App() {
	return (
		<Button
			variant={BUTTON_VARIANTS.PRIMARY}
			size={BUTTON_SIZES.LARGE}
			onClick={() => console.log('Clicked!')}
		>
			Click me
		</Button>
	)
}
```

For a step-by-step walkthrough from install to a working themed screen, plus composed
form, dialog and layout recipes, see the
[Getting started guide](https://github.com/antjanus/cottage-ui/blob/main/docs/GETTING_STARTED.md).

## Theming

Cottage UI ships four themes — **cottage** (the signature AJ palette: warm clay,
amber, pine & teal), **graphite**, **evergreen**, and **bloom** — each with a light
and dark mode. Components are styled by semantic role, so switching theme recolors
the whole library.

Set `data-theme` (and optionally `data-mode="dark"`) on any ancestor element:

```html
<html data-theme="cottage">              <!-- light, default theme -->
<html data-theme="graphite" data-mode="dark">
```

With no attributes set, the default is **cottage / light**. Switch at runtime by
updating the attributes:

```ts
document.documentElement.dataset.theme = 'evergreen'
document.documentElement.dataset.mode = 'dark'
```

Status `-strong`-on-`-soft` pairs (badges, alerts) are WCAG AA verified in both modes.
The local demo (`npm run dev`) includes a theme/mode switcher and a palette showcase.

## Development

This repo uses npm.

```bash
npm install
npm run dev
npm run storybook
npm run lint
npm run test -- --run
npm run build
```

## Project Layout

```
cottage-ui/
├── lib/                  # Published library source
├── src/                  # Local demo app
├── .storybook/           # Storybook config
└── dist/                 # Build outputs
```

## Contributing

1. Add or update code in `lib/`
2. Add/adjust tests and stories
3. Export new APIs in `lib/main.ts`
4. Run lint, tests, and build before opening a PR

## Documentation

- [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md) - Install-to-first-screen guide and usage recipes
- [AGENTS.md](AGENTS.md) - Agent and component architecture conventions
- [CLAUDE.md](CLAUDE.md) - AI coding-agent guidance
- [CREATE_COMPONENT_PROMPT.md](CREATE_COMPONENT_PROMPT.md) - Step-by-step component creation workflow
- [lib/README.md](lib/README.md) - Library directory-specific guidance

## License

MIT. See [LICENSE](LICENSE).

## Contributing

See [CONTRIBUTING guidelines](CLAUDE.md#component-structure): add code in `lib/`, add tests and stories, export from `lib/main.ts`, then run lint/test/build before opening a PR.
