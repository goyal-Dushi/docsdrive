import clsx from "clsx";
import { Eye, EyeOff } from "lucide-react";
import { useCallback, useState } from "react";
import type { FormFieldBaseProps } from "@/types";
import { runValidations } from "./validationUtils";

interface TextInputProps extends FormFieldBaseProps {
	type?: "text" | "email" | "password" | "tel" | "url";
}

export function TextInput({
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
	type = "text",
}: TextInputProps) {
	const [error, setError] = useState<string | null>(null);
	const [touched, setTouched] = useState(false);
	const [showPassword, setShowPassword] = useState(false);

	const isPassword = type === "password";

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
			<div className="relative group">
				<input
					id={name}
					name={name}
					type={isPassword ? (showPassword ? "text" : "password") : type}
					value={value}
					placeholder={placeholder}
					disabled={disabled}
					onChange={handleChange}
					onBlur={handleBlur}
					className={clsx(
						"w-full rounded-lg border px-3.5 py-2.5 text-sm text-on-surface placeholder-outline transition-all duration-200 outline-none",
						"bg-surface-container-lowest",
						isPassword && "pr-11",
						hasError
							? "border-error focus:ring-3 focus:ring-error/20"
							: "border-outline-variant focus:border-primary focus:ring-3 focus:ring-primary/20",
						disabled &&
							"opacity-50 cursor-not-allowed bg-surface-container-low border-outline-variant",
					)}
				/>
				{isPassword && (
					<button
						type="button"
						onClick={() => setShowPassword(!showPassword)}
						disabled={disabled}
						className={clsx(
							"absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary/10 transition-colors duration-200 cursor-pointer",
							disabled && "hidden",
						)}
						aria-label={showPassword ? "Hide password" : "Show password"}
					>
						{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
					</button>
				)}
			</div>
			{hasError && (
				<p className="text-[10px] font-bold text-error mt-1 uppercase tracking-wider flex items-center gap-1">
					<span className="w-1 h-1 rounded-full bg-error" />
					{error}
				</p>
			)}
		</div>
	);
}
