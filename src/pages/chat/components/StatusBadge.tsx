import clsx from "clsx";

interface StatusBadgeProps {
	status: string;
}

const colors: Record<string, string> = {
	connected: "bg-success-bg text-success border-tertiary/40",
	connecting: "bg-warning-bg text-warning border-warning/40",
	disconnected:
		"bg-surface-container-high text-on-surface-variant border-outline-variant",
	error: "bg-error-bg text-error border-error/40",
};

const StatusBadge: React.FC<StatusBadgeProps> = (props) => {
	const { status } = props;

	return (
		<span
			className={clsx(
				"text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border shadow-sm",
				colors[status] ?? colors.disconnected,
			)}
		>
			{status.toUpperCase()}
		</span>
	);
};

export default StatusBadge;
