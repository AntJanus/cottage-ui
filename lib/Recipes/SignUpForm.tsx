import { useState, type FormEvent, type ReactNode } from 'react'
import {
	Alert,
	ALERT_VARIANTS,
	Button,
	BUTTON_VARIANTS,
	Checkbox,
	Input,
	INPUT_VARIANTS,
	Label,
	LABEL_VARIANTS,
	Select,
	Stack,
	TextArea
} from '../main'

// Recipe: a validated form. In your own app, import from '@antjanus/cottage-ui' instead of '../main'.

export interface SignUpValues {
	name: string
	email: string
	role: string
	about: string
	acceptedTerms: boolean
}

export interface SignUpFormProps {
	onSubmit: (values: SignUpValues) => void
}

type FieldName = 'name' | 'email' | 'acceptedTerms'

const ROLE_OPTIONS = [
	{ label: 'Developer', value: 'developer' },
	{ label: 'Designer', value: 'designer' },
	{ label: 'Other', value: 'other' }
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validate = (values: SignUpValues): Partial<Record<FieldName, string>> => {
	const errors: Partial<Record<FieldName, string>> = {}
	if (!values.name.trim()) errors.name = 'Enter your name.'
	if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Enter a valid email address.'
	if (!values.acceptedTerms) errors.acceptedTerms = 'You must accept the terms to continue.'
	return errors
}

const errorTextStyle = { color: 'var(--cu-foreground)', fontSize: '0.875rem' }

export const SignUpForm = ({ onSubmit }: SignUpFormProps): ReactNode => {
	const [values, setValues] = useState<SignUpValues>({
		name: '',
		email: '',
		role: 'developer',
		about: '',
		acceptedTerms: false
	})
	const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
	const [submitted, setSubmitted] = useState(false)

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		const nextErrors = validate(values)
		setErrors(nextErrors)
		if (Object.keys(nextErrors).length > 0) {
			setSubmitted(false)
			return
		}
		onSubmit(values)
		setSubmitted(true)
	}

	return (
		<form onSubmit={handleSubmit} noValidate aria-label="Sign up" style={{ maxWidth: '28rem' }}>
			<Stack>
				{submitted && (
					<Alert variant={ALERT_VARIANTS.SUCCESS} title="Account created">
						Welcome aboard, {values.name}.
					</Alert>
				)}

				<Stack>
					<Label htmlFor="signup-name" variant={LABEL_VARIANTS.REQUIRED}>Name</Label>
					<Input
						id="signup-name"
						value={values.name}
						onChange={(event) => setValues({ ...values, name: event.target.value })}
						variant={errors.name ? INPUT_VARIANTS.ERROR : INPUT_VARIANTS.DEFAULT}
						aria-describedby={errors.name ? 'signup-name-error' : undefined}
					/>
					{errors.name && <span id="signup-name-error" style={errorTextStyle}>{errors.name}</span>}
				</Stack>

				<Stack>
					<Label htmlFor="signup-email" variant={LABEL_VARIANTS.REQUIRED}>Email</Label>
					<Input
						id="signup-email"
						type="email"
						value={values.email}
						onChange={(event) => setValues({ ...values, email: event.target.value })}
						variant={errors.email ? INPUT_VARIANTS.ERROR : INPUT_VARIANTS.DEFAULT}
						aria-describedby={errors.email ? 'signup-email-error' : undefined}
					/>
					{errors.email && <span id="signup-email-error" style={errorTextStyle}>{errors.email}</span>}
				</Stack>

				<Stack>
					<Label htmlFor="signup-role">Role</Label>
					<Select
						id="signup-role"
						options={ROLE_OPTIONS}
						value={values.role}
						onChange={(event) => setValues({ ...values, role: event.target.value })}
					/>
				</Stack>

				<Stack>
					<Label htmlFor="signup-about">About you</Label>
					<TextArea
						id="signup-about"
						value={values.about}
						onChange={(event) => setValues({ ...values, about: event.target.value })}
					/>
				</Stack>

				<Stack>
					<Checkbox
						label="I accept the Terms"
						checked={values.acceptedTerms}
						onChange={(event) => setValues({ ...values, acceptedTerms: event.target.checked })}
						aria-invalid={errors.acceptedTerms ? true : undefined}
						aria-describedby={errors.acceptedTerms ? 'signup-terms-error' : undefined}
					/>
					{errors.acceptedTerms && <span id="signup-terms-error" style={errorTextStyle}>{errors.acceptedTerms}</span>}
				</Stack>

				<Button type="submit" variant={BUTTON_VARIANTS.PRIMARY}>Create account</Button>
			</Stack>
		</form>
	)
}
