import type { Meta, StoryObj } from '@storybook/react-vite'
import { SignUpForm } from './SignUpForm'
import { ConfirmDeleteDialog } from './ConfirmDeleteDialog'
import { SettingsLayout } from './SettingsLayout'

const meta: Meta = {
	title: 'Recipes',
	parameters: {
		docs: {
			description: {
				component:
					'Real-world compositions built only from the public exports. Copy a recipe into your app and import from `@antjanus/cottage-ui` instead of the relative path. See docs/GETTING_STARTED.md.'
			}
		}
	}
}

export default meta

type Story = StoryObj

export const SignUpFormRecipe: Story = {
	name: 'Form: sign up with validation',
	render: () => <SignUpForm onSubmit={() => undefined} />
}

export const ConfirmDeleteDialogRecipe: Story = {
	name: 'Dialog: confirm a destructive action',
	render: () => <ConfirmDeleteDialog itemName="Project Atlas" onConfirm={() => undefined} />
}

export const SettingsLayoutRecipe: Story = {
	name: 'Layout: settings page with tabs',
	render: () => <SettingsLayout name="Ada Lovelace" email="ada@example.com" plan="Pro" />
}
