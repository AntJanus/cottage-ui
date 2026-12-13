import { useState, type ReactNode } from 'react'
import {
	Alert,
	ALERT_VARIANTS,
	Avatar,
	AVATAR_SIZES,
	Badge,
	BADGE_VARIANTS,
	Button,
	BUTTON_VARIANTS,
	Card,
	CARD_VARIANTS,
	Checkbox,
	Divider,
	Stack,
	STACK_DIRECTIONS,
	STACK_GAPS,
	Tabs
} from '../main'

// Recipe: a page layout composed from Card, Tabs, Stack, Avatar, Badge and Divider.
// In your own app, import from '@antjanus/cottage-ui' instead of '../main'.

export interface SettingsLayoutProps {
	name: string
	email: string
	plan: string
}

export const SettingsLayout = ({ name, email, plan }: SettingsLayoutProps): ReactNode => {
	const [activeTab, setActiveTab] = useState(0)
	const [weeklySummary, setWeeklySummary] = useState(false)
	const [saved, setSaved] = useState(false)

	const profileTab = (
		<Stack direction={STACK_DIRECTIONS.HORIZONTAL} gap={STACK_GAPS.LARGE}>
			<Avatar name={name} size={AVATAR_SIZES.LARGE} />
			<Stack gap={STACK_GAPS.SMALL}>
				<strong>{name}</strong>
				<span>{email}</span>
				<div><Badge variant={BADGE_VARIANTS.PRIMARY}>{plan}</Badge></div>
			</Stack>
		</Stack>
	)

	const notificationsTab = (
		<Stack>
			{saved && <Alert variant={ALERT_VARIANTS.SUCCESS}>Preferences saved</Alert>}
			<Checkbox
				label="Weekly summary email"
				checked={weeklySummary}
				onChange={(event) => {
					setWeeklySummary(event.target.checked)
					setSaved(false)
				}}
			/>
			<Divider />
			<div>
				<Button variant={BUTTON_VARIANTS.PRIMARY} onClick={() => setSaved(true)}>Save preferences</Button>
			</div>
		</Stack>
	)

	return (
		<div style={{ maxWidth: '40rem' }}>
			<Card
				variant={CARD_VARIANTS.OUTLINED}
				header={<h1 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Settings</h1>}
			>
				<Tabs
					aria-label="Settings sections"
					activeTab={activeTab}
					onTabChange={setActiveTab}
					tabs={[
						{ label: 'Profile', content: profileTab },
						{ label: 'Notifications', content: notificationsTab }
					]}
				/>
			</Card>
		</div>
	)
}
