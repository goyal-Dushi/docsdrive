import clsx from "clsx";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

interface DialogProps {
	open: boolean;
	onClose: () => void;
	ariaLabelledBy?: string;
	ariaLabel?: string;
	children: React.ReactNode;
	className?: string;
}

/**
 * Native modal <dialog> following Obsidian Kinetic Level 3 elevation.
 * Backdrop clicks do not dismiss the modal (closedby="closerequest");
 * users dismiss via Esc or the explicit close button.
 */
export function Dialog({
	open,
	onClose,
	ariaLabelledBy,
	ariaLabel,
	children,
	className,
}: DialogProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		if (open) {
			if (!dialog.open) {
				dialog.showModal();
			}
		} else if (dialog.open) {
			dialog.close();
		}
	}, [open]);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		const handleClose = () => {
			onClose();
		};

		dialog.addEventListener("close", handleClose);
		return () => {
			dialog.removeEventListener("close", handleClose);
		};
	}, [onClose]);

	return (
		<dialog
			ref={dialogRef}
			{...({ closedby: "closerequest" } as Record<string, string>)}
			aria-labelledby={ariaLabelledBy}
			aria-label={!ariaLabelledBy ? ariaLabel : undefined}
			className={clsx(
				"m-auto w-[calc(100%-2rem)] max-w-md rounded-xl p-0 text-on-surface glass-modal",
				"open:flex open:flex-col max-h-[90dvh] overflow-y-auto",
				className,
			)}
		>
			<div className="relative p-6 sm:p-8">
				<button
					type="button"
					onClick={onClose}
					aria-label="Close dialog"
					className="absolute top-4 right-4 inline-flex items-center justify-center rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors cursor-pointer"
				>
					<X size={18} />
				</button>
				{children}
			</div>
		</dialog>
	);
}
