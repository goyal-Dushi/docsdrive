import { useEffect } from "react";
import { CheckIcon, CloseIcon, ExclamationIcon, WarningIcon } from "@/assets";
import type { ToastType } from "../../context/ToastContext";

interface ToastProps {
	id: string;
	type: ToastType;
	message: string;
	timeout: number;
	onRemove: (id: string) => void;
}

const Toast = ({ id, type, message, timeout, onRemove }: ToastProps) => {
	useEffect(() => {
		const timer = setTimeout(() => {
			onRemove(id);
		}, timeout * 1000);

		return () => clearTimeout(timer);
	}, [id, timeout, onRemove]);

	const getTypeStyles = () => {
		switch (type) {
			case "success":
				return "bg-surface-container-high/95 backdrop-blur-xl text-success border-tertiary/40";
			case "warning":
				return "bg-surface-container-high/95 backdrop-blur-xl text-warning border-warning/40";
			case "error":
				return "bg-surface-container-high/95 backdrop-blur-xl text-error border-error/40";
			default:
				return "bg-surface-container-high/95 backdrop-blur-xl text-on-surface border-outline-variant";
		}
	};

	const getIcon = () => {
		switch (type) {
			case "success":
				return <CheckIcon className="w-5 h-5 text-success" />;
			case "warning":
				return <WarningIcon className="w-5 h-5 text-warning" />;
			case "error":
				return <ExclamationIcon className="w-5 h-5 text-error" />;
		}
	};

	return (
		<div
			className={`flex items-center gap-3 p-4 rounded-xl border shadow-sm animate-in fade-in slide-in-from-top-4 duration-300 ${getTypeStyles()}`}
			role="alert"
		>
			<div className="shrink-0">{getIcon()}</div>
			<div className="flex-1 text-sm font-medium">{message}</div>
			<button
				type="button"
				onClick={() => onRemove(id)}
				aria-label="Dismiss notification"
				className="shrink-0 transition-opacity hover:opacity-70 cursor-pointer"
			>
				<CloseIcon className="w-4 h-4" />
			</button>
		</div>
	);
};

export default Toast;
