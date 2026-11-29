import clsx from "clsx";
import { useCallback, useState } from "react";
import type { FormFieldBaseProps } from "@/types";
import { runValidations } from "./validationUtils";

interface TextAreaProps extends FormFieldBaseProps {
	rows?: number;
}

export function TextArea({
	name,
	label,
	placeholder,
	value,
	onChange,
	onValidationChange,
	validations = [],
	required = false,
	disabled = false,
	className,
	rows = 4,
}: TextAreaProps) {
	const [error, setError] = useState<string | null>(null);
	const [touched, setTouched] = useState(false);

	const validate = useCallback(
		(val: string) => {
			const err = runValidations(val, validations);
			setError(err);
			onValidationChange?.(name, err === null);
			return err;
		},
		[validations, name, onValidationChange],
	);

	const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		const val = e.target.value;
		onChange(val);
		if (touched) validate(val);
	};

	const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
		setTouched(true);
		validate(e.target.value);
	};

	const hasError = touched && error;

	return (
		<div className={clsx("flex flex-col gap-1.5", className)}>
			<label
				htmlFor={name}
				className="text-[11px] font-mono font-medium uppercase tracking-wider text-on-surface-variant"
			>
				{label}
				{required && <span className="ml-0.5 text-error">*</span>}
			</label>
			<textarea
				id={name}
				name={name}
				value={value}
				placeholder={placeholder}
				disabled={disabled}
				rows={rows}
				onChange={handleChange}
				onBlur={handleBlur}
				className={clsx(
					"w-full rounded-lg border px-3.5 py-2.5 text-sm text-on-surface placeholder-outline transition-all duration-200 resize-vertical outline-none",
					"bg-surface-container-lowest",
					hasError
						? "border-error focus:ring-3 focus:ring-error/20"
						: "border-outline-variant focus:border-primary focus:ring-3 focus:ring-primary/20",
					disabled && "opacity-50 cursor-not-allowed bg-surface-container-low",
				)}
			/>
			{hasError && (
				<p className="text-[10px] font-bold text-error mt-0.5 uppercase tracking-wider">
					{error}
				</p>
			)}
		</div>
	);
}
