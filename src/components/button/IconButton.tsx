import clsx from "clsx";
import type { IconButtonProps } from "@/types";

export function IconButton({
	icon,
	tooltip,
	variant = "secondary",
	onClick,
	disabled = false,
	className,
}: IconButtonProps) {
	const base =
		"inline-flex items-center justify-center rounded-lg p-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer";

	const variants = {
		primary:
			"bg-primary-container text-on-primary-fixed hover:bg-primary focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed",
		secondary:
			"bg-transparent text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface focus:ring-outline-variant disabled:opacity-50 disabled:cursor-not-allowed",
	};

	return (
		<button
			type="button"
			title={tooltip}
			aria-label={tooltip}
			onClick={onClick}
			disabled={disabled}
			className={clsx(base, variants[variant], className)}
		>
			{icon}
		</button>
	);
}
