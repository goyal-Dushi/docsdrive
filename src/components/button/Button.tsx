import clsx from "clsx";
import type { ButtonProps } from "@/types";

export function Button({
	label,
	variant = "primary",
	icon,
	type,
	iconPosition = "start",
	onClick,
	disabled = false,
	className,
	fullWidth = false,
}: ButtonProps) {
	const base =
		"inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer select-none";

	const variants = {
		primary:
			"bg-primary-container text-on-primary-fixed font-semibold hover:bg-primary focus:ring-primary/50 disabled:opacity-45 disabled:cursor-not-allowed shadow-glow-primary",
		secondary:
			"bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest focus:ring-outline disabled:opacity-50 disabled:cursor-not-allowed",
	};

	return (
		<button
			type={type || "button"}
			onClick={onClick}
			disabled={disabled}
			className={clsx(
				base,
				variants[variant],
				fullWidth && "w-full",
				className,
			)}
		>
			{icon && iconPosition === "start" && (
				<span className="shrink-0">{icon}</span>
			)}
			<span>{label}</span>
			{icon && iconPosition === "end" && (
				<span className="shrink-0">{icon}</span>
			)}
		</button>
	);
}
