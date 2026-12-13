# Getting started

This guide takes you from `npm install` to a working, themed screen. Every code block
below is a complete file you can paste in. Nothing here needs Tailwind in your own app:
the library ships a compiled stylesheet.

## 1. Install

```bash
npm install @antjanus/cottage-ui react react-dom
```

`react` and `react-dom` (18 or 19) are peer dependencies. If your app already has them,
you only need the first package.

## 2. Import the stylesheet once

The components carry no styles of their own until you import the CSS. Do this once, at
your app's entry point, not in every file:

```tsx
// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@antjanus/cottage-ui/dist/cottage-ui.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<App />
	</StrictMode>
)
```

If a screen renders unstyled, this import is almost always the cause.

## 3. Pick a theme

Themes switch through attributes on any ancestor element. Set them on `<html>` so
portal-rendered components such as `Modal` are themed too:

```html
<html lang="en" data-theme="cottage">            <!-- default: cottage, light -->
<html lang="en" data-theme="graphite" data-mode="dark">
```

Available themes: `cottage`, `graphite`, `evergreen`, `bloom`. Add `data-mode="dark"`
for dark mode. With no attributes you get cottage, light.

The page background and text color are not set for you. Give your body the theme's
tokens so the page matches the components:

```css
body {
	background: var(--cu-background);
	color: var(--cu-foreground);
	font-family: system-ui, sans-serif;
}
```

## 4. Build a first screen

```tsx
// src/App.tsx
import { useState } from 'react'
import {
	Alert,
	ALERT_VARIANTS,
	Button,
	BUTTON_VARIANTS,
	Card,
	Input,
	Label,
	Stack
} from '@antjanus/cottage-ui'

export const App = () => {
	const [name, setName] = useState('')
	const [greeted, setGreeted] = useState(false)

	return (
		<main style={{ maxWidth: '28rem', margin: '2rem auto' }}>
			<Card header={<h1>Hello, Cottage</h1>}>
				<Stack>
					{greeted && <Alert variant={ALERT_VARIANTS.SUCCESS}>Welcome, {name}!</Alert>}
					<Label htmlFor="name">Your name</Label>
					<Input id="name" value={name} onChange={(event) => setName(event.target.value)} />
					<Button variant={BUTTON_VARIANTS.PRIMARY} onClick={() => setGreeted(true)}>
						Say hello
					</Button>
				</Stack>
			</Card>
		</main>
	)
}
```

Run your dev server and you should see a themed card with a field and a primary button.

## How the components behave

- **Enums, not strings.** Variants and sizes are exported enums (`BUTTON_VARIANTS.PRIMARY`),
  each with a default, so most props are optional.
- **Native props pass through.** Every component accepts the attributes of the element it
  renders (`id`, `aria-*`, `onChange`, `disabled`, `data-*`), and `className` is added to the
  internal classes instead of replacing them.
- **Refs.** The form controls (`Button`, `Input`, `TextArea`, `Select`, `Checkbox`) forward refs.
- **Layout.** `Stack` handles vertical and horizontal spacing. The compiled stylesheet only
  contains the utility classes the library itself uses, so for page-level layout use inline
  styles, your own CSS, or your own Tailwind setup, as the example above does.
- **Reset included.** The stylesheet includes a CSS reset (Tailwind's preflight), so headings,
  lists and margins start unstyled. Style your own headings and paragraphs as you need.
- **Types.** Each component exports its props type (`ButtonProps`, `InputProps`, ...) for
  wrapping.

## Recipes

Three composed examples live in [`lib/Recipes`](../lib/Recipes), each tested and shown in
Storybook under **Recipes** (`npm run storybook`):

| Recipe | What it shows | Components |
|---|---|---|
| [`SignUpForm`](../lib/Recipes/SignUpForm.tsx) | A form with required fields, inline validation messages tied to their fields, and a success alert | `Label`, `Input`, `Select`, `TextArea`, `Checkbox`, `Button`, `Alert`, `Stack` |
| [`ConfirmDeleteDialog`](../lib/Recipes/ConfirmDeleteDialog.tsx) | A confirm-before-destructive-action dialog that closes on Cancel, Escape, or confirm | `Modal`, `Button`, `Stack` |
| [`SettingsLayout`](../lib/Recipes/SettingsLayout.tsx) | A settings page: a card with tabs, a profile summary and a preferences form | `Card`, `Tabs`, `Avatar`, `Badge`, `Checkbox`, `Divider`, `Alert`, `Stack` |

To use one, copy the file into your app and change the import from `'../main'` to
`'@antjanus/cottage-ui'`.

### Form notes

- Mark an invalid field with the `ERROR` variant (`INPUT_VARIANTS.ERROR`). The control sets
  `aria-invalid` for you; for `Checkbox`, pass `aria-invalid` yourself.
- Point `aria-describedby` at the error message's `id` so screen readers read it with the field.
- Use `Label variant={LABEL_VARIANTS.REQUIRED}` for required fields. It adds the visual
  asterisk and a screen-reader "(required)".

### Dialog notes

- `Modal` is controlled: you own `isOpen` and pass `onClose`. It handles Escape, backdrop
  click, the close button, focus trapping and returning focus to the trigger.
- Give it a `title` (or an `aria-label`) so the dialog has an accessible name.

### Layout notes

- `Card` takes `header` and `footer` props. `Tabs` is controlled too (`activeTab`,
  `onTabChange`) and supports arrow, Home and End keys.
