import { confirmSignUp, resendSignUpCode } from "aws-amplify/auth";
import { useState } from "react";
import { useLocation, useSearch } from "wouter";
import { Button } from "@/components/button";
import { TextInput } from "@/components/form";
import { useToast } from "@/components/toast";
import type { ValidationRule } from "@/types";

interface FieldConfig {
	name: string;
	label: string;
	type: "text" | "email" | "password";
	placeholder: string;
	validations: ValidationRule[];
}

const CONFIRM_FIELDS: FieldConfig[] = [
	{
		name: "code",
		label: "Confirmation Code",
		type: "text",
		placeholder: "Enter 6-digit code",
		validations: [
			{ type: "required", message: "Confirmation code is required" },
			{
				type: "pattern",
				value: /^\d{6}$/,
				message: "Code must be exactly 6 digits",
			},
		],
	},
];

interface ConfirmSignupPageProps {
	email?: string;
	username?: string;
	onSuccess?: () => void;
	onSwitchToLogin?: () => void;
}

export default function ConfirmSignupPage({
	email: propEmail,
	username: propUsername,
	onSuccess,
	onSwitchToLogin,
}: ConfirmSignupPageProps = {}) {
	const [, navigate] = useLocation();
	const search = useSearch();
	const params = new URLSearchParams(search);
	const email = propEmail ?? params.get("email") ?? "";
	const username = propUsername ?? params.get("username") ?? "";

	const { showToast } = useToast();
	const [code, setCode] = useState("");
	const [isValid, setIsValid] = useState(false);
	const [isprocessing, setIsProcessing] = useState(false);
	const [isResending, setIsResending] = useState(false);

	const handleSubmit = async (e: React.SyntheticEvent) => {
		e.preventDefault();
		try {
			setIsProcessing(true);
			const { isSignUpComplete } = await confirmSignUp({
				username: email,
				confirmationCode: code,
			});
			if (isSignUpComplete) {
				showToast("success", "Account verified! Please sign in.");
				if (onSuccess) {
					onSuccess();
				} else {
					navigate("/");
				}
			}
		} catch (err) {
			console.error("Error while validating code: ", err);
		} finally {
			setIsProcessing(false);
		}
	};

	const handleResendCode = async () => {
		try {
			setIsResending(true);
			await resendSignUpCode({
				username: email,
			});
			showToast("success", "Confirmation code resent to your email.");
		} catch (err) {
			console.error("Error resending code: ", err);
			showToast("error", "Failed to resend code. Please try again.");
		} finally {
			setIsResending(false);
		}
	};

	return (
		<div>
			<div className="mb-6">
				<h1 className="text-xl font-bold text-on-surface">Check your email</h1>
				<p className="text-sm text-on-surface-variant mt-1">
					We sent a code to{" "}
					{username ? (
						<strong className="text-on-surface font-mono">
							{username} ({email})
						</strong>
					) : (
						<strong className="text-on-surface font-mono">{email}</strong>
					)}
				</p>
			</div>

			<form onSubmit={handleSubmit} className="flex flex-col gap-4">
				<TextInput
					name="code"
					label="Confirmation Code"
					type="text"
					placeholder="Enter 6-digit code"
					value={code}
					onChange={setCode}
					onValidationChange={(_, valid) => setIsValid(valid)}
					required
					validations={CONFIRM_FIELDS[0].validations}
				/>
				<Button
					label={isprocessing ? "Verifying…" : "Verify Account"}
					type="submit"
					variant="primary"
					fullWidth
					disabled={!isValid || isprocessing || isResending}
				/>
				<button
					type="button"
					onClick={handleResendCode}
					disabled={isprocessing}
					className="text-sm text-primary hover:underline text-center cursor-pointer disabled:opacity-50"
				>
					{isResending ? "Resending..." : "Resend code"}
				</button>
			</form>

			{onSwitchToLogin && (
				<p className="mt-6 text-center text-sm text-on-surface-variant">
					Already verified?{" "}
					<button
						type="button"
						onClick={onSwitchToLogin}
						className="text-primary font-medium hover:underline cursor-pointer"
					>
						Back to Sign in
					</button>
				</p>
			)}
		</div>
	);
}
