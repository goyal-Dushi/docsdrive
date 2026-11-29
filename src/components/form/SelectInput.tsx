import clsx from "clsx";
import { useCallback, useState } from "react";
import type { FormFieldBaseProps } from "@/types";
import { runValidations } from "./validationUtils";

interface SelectInputProps extends FormFieldBaseProps {
    options?: string[];
    placeholder?: string;
}

export function SelectInput({
    name,
    label,
    placeholder = "Select Option",
    value,
    onChange,
    onValidationChange,
    validations = [],
    required = false,
    disabled = false,
    className,
    options = [],
}: SelectInputProps) {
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

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        onChange(val);
        if (touched) validate(val);
    };

    const handleBlur = (e: React.FocusEvent<HTMLSelectElement>) => {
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
                <select
                    id={name}
                    name={name}
                    value={value}
                    disabled={disabled}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={clsx(
                        "w-full rounded-lg border px-3.5 py-2.5 text-sm text-on-surface transition-all duration-200 outline-none appearance-none cursor-pointer",
                        "bg-surface-container-lowest",
                        !value && "text-outline",
                        hasError
                            ? "border-error focus:ring-3 focus:ring-error/20"
                            : "border-outline-variant focus:border-primary focus:ring-3 focus:ring-primary/20",
                        disabled &&
                        "opacity-50 cursor-not-allowed bg-surface-container-low border-outline-variant",
                    )}
                >
                    <option value="" disabled>
                        {placeholder}
                    </option>
                    {options.map((opt) => (
                        <option key={opt} value={opt}>
                            {opt}
                        </option>
                    ))}
                </select>
                <svg
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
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