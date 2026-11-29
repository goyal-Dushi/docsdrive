import { useEffect, useRef } from "react";
import type { Toast as ToastType } from "../../context/ToastContext";
import Toast from "./Toast";

interface ToastContainerProps {
	toasts: ToastType[];
	onRemove: (id: string) => void;
}

const ToastContainer = ({ toasts, onRemove }: ToastContainerProps) => {
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = containerRef.current;
		if (!el || typeof el.showPopover !== "function") return;

		if (toasts.length > 0) {
			// Re-show so the toast container is always promoted to the top of the
			// top-layer stack above any open modal <dialog> and its ::backdrop.
			if (el.matches(":popover-open")) {
				el.hidePopover();
			}
			el.showPopover();
		} else if (el.matches(":popover-open")) {
			el.hidePopover();
		}
	}, [toasts]);

	return (
		<div
			ref={containerRef}
			popover="manual"
			className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-3 w-full max-w-sm px-4 m-0 p-0 border-0 bg-transparent overflow-visible"
		>
			{toasts.map((toast) => (
				<Toast
					key={toast.id}
					id={toast.id}
					type={toast.type}
					message={toast.message}
					timeout={toast.timeout}
					onRemove={onRemove}
				/>
			))}
		</div>
	);
};

export default ToastContainer;
