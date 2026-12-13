import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SignUpForm } from "./SignUpForm";
import { ConfirmDeleteDialog } from "./ConfirmDeleteDialog";
import { SettingsLayout } from "./SettingsLayout";

describe("Recipe: SignUpForm", () => {
	it("should show an error on each empty required field and not submit", async () => {
		const onSubmit = vi.fn();
		render(<SignUpForm onSubmit={onSubmit} />);

		await userEvent.click(screen.getByRole('button', { name: 'Create account' }));

		expect(screen.getByLabelText(/Name/)).toHaveAttribute('aria-invalid', 'true');
		expect(screen.getByLabelText(/Email/)).toHaveAttribute('aria-invalid', 'true');
		expect(screen.getByLabelText(/Terms/)).toHaveAttribute('aria-invalid', 'true');
		expect(screen.getByText('Enter your name.')).toBeInTheDocument();
		expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
		expect(screen.getByText('You must accept the terms to continue.')).toBeInTheDocument();
		expect(onSubmit).not.toHaveBeenCalled();
	});

	it("should link each error message to its field for screen readers", async () => {
		render(<SignUpForm onSubmit={vi.fn()} />);

		await userEvent.click(screen.getByRole('button', { name: 'Create account' }));

		const nameInput = screen.getByLabelText(/Name/);
		const describedBy = nameInput.getAttribute('aria-describedby');
		expect(describedBy).toBeTruthy();
		expect(document.getElementById(describedBy as string)).toHaveTextContent('Enter your name.');
	});

	it("should submit the collected values and confirm success", async () => {
		const onSubmit = vi.fn();
		render(<SignUpForm onSubmit={onSubmit} />);

		await userEvent.type(screen.getByLabelText(/Name/), 'Ada Lovelace');
		await userEvent.type(screen.getByLabelText(/Email/), 'ada@example.com');
		await userEvent.selectOptions(screen.getByLabelText('Role'), 'designer');
		await userEvent.type(screen.getByLabelText('About you'), 'Hello');
		await userEvent.click(screen.getByLabelText(/Terms/));
		await userEvent.click(screen.getByRole('button', { name: 'Create account' }));

		expect(onSubmit).toHaveBeenCalledWith({
			name: 'Ada Lovelace',
			email: 'ada@example.com',
			role: 'designer',
			about: 'Hello',
			acceptedTerms: true
		});
		expect(screen.getByRole('alert')).toHaveTextContent('Account created');
	});

	it("should clear an error once the field is corrected", async () => {
		render(<SignUpForm onSubmit={vi.fn()} />);

		await userEvent.click(screen.getByRole('button', { name: 'Create account' }));
		await userEvent.type(screen.getByLabelText(/Name/), 'Ada');
		await userEvent.click(screen.getByRole('button', { name: 'Create account' }));

		expect(screen.getByLabelText(/Name/)).not.toHaveAttribute('aria-invalid');
		expect(screen.queryByText('Enter your name.')).not.toBeInTheDocument();
	});
});

describe("Recipe: ConfirmDeleteDialog", () => {
	it("should keep the dialog closed until the delete button is pressed", () => {
		render(<ConfirmDeleteDialog itemName="Project Atlas" onConfirm={vi.fn()} />);

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});

	it("should name the item in the dialog and close on cancel without confirming", async () => {
		const onConfirm = vi.fn();
		render(<ConfirmDeleteDialog itemName="Project Atlas" onConfirm={onConfirm} />);

		await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));
		const dialog = screen.getByRole('dialog', { name: 'Delete Project Atlas?' });
		expect(dialog).toBeInTheDocument();

		await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(onConfirm).not.toHaveBeenCalled();
	});

	it("should confirm and close when the destructive action is chosen", async () => {
		const onConfirm = vi.fn();
		render(<ConfirmDeleteDialog itemName="Project Atlas" onConfirm={onConfirm} />);

		await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));
		await userEvent.click(screen.getByRole('button', { name: 'Yes, delete' }));

		expect(onConfirm).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});

	it("should close on Escape", async () => {
		render(<ConfirmDeleteDialog itemName="Project Atlas" onConfirm={vi.fn()} />);

		await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));
		await userEvent.keyboard('{Escape}');

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});
});

describe("Recipe: SettingsLayout", () => {
	it("should show the profile tab with the account holder's name and plan", () => {
		render(<SettingsLayout name="Ada Lovelace" email="ada@example.com" plan="Pro" />);

		expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument();
		expect(screen.getByRole('tab', { name: 'Profile', selected: true })).toBeInTheDocument();
		expect(screen.getByRole('img', { name: 'Ada Lovelace' })).toBeInTheDocument();
		expect(screen.getByText('ada@example.com')).toBeInTheDocument();
		expect(screen.getByRole('status')).toHaveTextContent('Pro');
	});

	it("should switch to the notifications tab", async () => {
		render(<SettingsLayout name="Ada Lovelace" email="ada@example.com" plan="Pro" />);

		await userEvent.click(screen.getByRole('tab', { name: 'Notifications' }));

		expect(screen.getByRole('tab', { name: 'Notifications', selected: true })).toBeInTheDocument();
		expect(screen.getByLabelText('Weekly summary email')).toBeInTheDocument();
	});

	it("should confirm saved notification preferences", async () => {
		render(<SettingsLayout name="Ada Lovelace" email="ada@example.com" plan="Pro" />);

		await userEvent.click(screen.getByRole('tab', { name: 'Notifications' }));
		await userEvent.click(screen.getByLabelText('Weekly summary email'));
		await userEvent.click(screen.getByRole('button', { name: 'Save preferences' }));

		expect(screen.getByRole('alert')).toHaveTextContent('Preferences saved');
	});
});
