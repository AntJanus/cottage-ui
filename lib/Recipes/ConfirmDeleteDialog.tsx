import { useState, type ReactNode } from 'react'
import {
	Button,
	BUTTON_VARIANTS,
	Modal,
	MODAL_SIZES,
	Stack,
	STACK_DIRECTIONS
} from '../main'

// Recipe: a confirm-before-destructive-action dialog. In your own app, import from '@antjanus/cottage-ui'.

export interface ConfirmDeleteDialogProps {
	itemName: string
	onConfirm: () => void
}

export const ConfirmDeleteDialog = ({ itemName, onConfirm }: ConfirmDeleteDialogProps): ReactNode => {
	const [isOpen, setIsOpen] = useState(false)

	const handleConfirm = () => {
		onConfirm()
		setIsOpen(false)
	}

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Delete project</Button>
			<Modal
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				title={`Delete ${itemName}?`}
				size={MODAL_SIZES.SMALL}
			>
				<Stack>
					<p>This permanently removes {itemName} and cannot be undone.</p>
					<Stack direction={STACK_DIRECTIONS.HORIZONTAL}>
						<Button onClick={() => setIsOpen(false)}>Cancel</Button>
						<Button variant={BUTTON_VARIANTS.PRIMARY} onClick={handleConfirm}>Yes, delete</Button>
					</Stack>
				</Stack>
			</Modal>
		</>
	)
}
