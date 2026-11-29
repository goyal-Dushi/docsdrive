import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/button";
import { TextInput } from "@/components/form";
import SIGNUP_FIELDS, { type FieldConfig } from "./FieldsConfig";
import { useSignup } from "./hooks";

interface SignupPageProps {
	onSwitchToLogin?: () => void;
	onConfirmRequired?: (email: string, username: string) => void;
}

export default function SignupPage({
	onSwitchToLogin,
	onConfirmRequired,
}: SignupPageProps = {}) {
	const [, navigate] = useLocation();
	const { handleSignup } = useSignup();

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [form, setForm] = useState<Record<string, string>>({
		preferred_username: "",
		email: "",
		password: "",
	});

	const initialFormValidity = SIGNUP_FIELDS.reduce(
		(acc, f) => {
			acc[f.name] = false;
			return acc;
		},
		{} as Record<string, boolean>,
	);

	const [fieldValidity, setFieldValidity] =
		useState<Record<string, boolean>>(initialFormValidity);

	const isFormValid = Object.values(fieldValidity).every(Boolean);

	const handleSignupSubmit = async (e: React.SyntheticEvent) => {
		e.preventDefault();

		if (!isFormValid) {
			return;
		}

		setIsSubmitting(true);
		await handleSignup(form, onConfirmRequired);
		setIsSubmitting(false);
	};

	const renderFields = (
		fields: FieldConfig[],
		onValidationChange: (name: string, valid: boolean) => void,
	) =>
		fields.map((field) => (
			<TextInput
				key={field.name}
				name={field.name}
				label={field.label}
				type={field.type}
				placeholder={field.placeholder}
				value={form[field.name] ?? ""}
				onChange={(v) => setForm((p) => ({ ...p, [field.name]: v }))}
				onValidationChange={onValidationChange}
				required
				validations={field.validations}
			/>
		));

	return (
		<div>
			<h1 className="text-2xl font-bold text-on-surface mb-1">
				Create an account
			</h1>
			<p className="text-sm text-on-surface-variant mb-6">
				Start managing your home appliances today
			</p>

			<form onSubmit={handleSignupSubmit} className="flex flex-col gap-4">
				{renderFields(SIGNUP_FIELDS, (name, valid) =>
					setFieldValidity((p) => ({ ...p, [name]: valid })),
				)}
				<Button
					label={isSubmitting ? "Creating account…" : "Create Account"}
					type="submit"
					variant="primary"
					fullWidth
					disabled={!isFormValid || isSubmitting}
				/>
			</form>

			<p className="mt-6 text-center text-sm text-on-surface-variant">
				Already have an account?{" "}
				<button
					type="button"
					onClick={() => (onSwitchToLogin ? onSwitchToLogin() : navigate("/"))}
					className="text-primary font-medium hover:underline cursor-pointer"
				>
					Sign in
				</button>
			</p>
		</div>
	);
}
