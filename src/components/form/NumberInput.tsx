import clsx from "clsx";
import { useCallback, useState } from "react";
import type { FormFieldBaseProps } from "@/types";
import { runValidations } from "./validationUtils";

interface NumberInputProps extends Omit<FormFieldBaseProps, "value"> {
	value: string;
	min?: number;
	max?: number;
	step?: number;
}

export function NumberInput({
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
	min,
	max,
	step,
}: NumberInputProps) {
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

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const val = e.target.value;
		onChange(val);
		if (touched) validate(val);
	};

	const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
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
			<input
				id={name}
				name={name}
				type="number"
				value={value}
				placeholder={placeholder}
				disabled={disabled}
				min={min}
				max={max}
				step={step}
				onChange={handleChange}
				onBlur={handleBlur}
				className={clsx(
					"w-full rounded-lg border px-3.5 py-2.5 text-sm font-mono text-on-surface placeholder-outline transition-all duration-200 outline-none",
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
