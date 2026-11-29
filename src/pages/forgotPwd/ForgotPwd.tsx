import { useState } from "react";
import { useLocation } from "wouter";
import { EmailForm } from "./EmailForm";
import { useConfirmNewPwd, useSendEmail } from "./hooks";
import { ResetPasswordForm } from "./ResetPasswordForm";

interface ForgotPwdPageProps {
	onSwitchToLogin?: () => void;
}

export default function ForgotPwdPage({
	onSwitchToLogin,
}: ForgotPwdPageProps = {}) {
	const [, navigate] = useLocation();
	const { sendEmail } = useSendEmail();
	const { confirmNewPwd } = useConfirmNewPwd();

	const [isPending, setIsPending] = useState(false);
	const [step, setStep] = useState<1 | 2>(1);
	const [email, setEmail] = useState("");

	const handleRequestCode = async (userEmail: string) => {
		setIsPending(true);
		await sendEmail(userEmail);
		setIsPending(false);
		setEmail(userEmail);
		setStep(2);
	};

	const handleResetPassword = async (code: string, newPass: string) => {
		setIsPending(true);
		await confirmNewPwd(email, code, newPass);
		setIsPending(false);
		if (onSwitchToLogin) {
			onSwitchToLogin();
		} else {
			navigate("/");
		}
	};

	return (
		<div className="text-center">
			<h1 className="text-2xl font-bold text-on-surface mb-1">
				{step === 1 ? "Forgot Password" : "Reset Password"}
			</h1>
			<p className="text-sm text-on-surface-variant mb-6">
				{step === 1
					? "Enter your email to receive a reset code"
					: "Enter the code sent to your email and your new password"}
			</p>

			{step === 1 ? (
				<EmailForm onSubmit={handleRequestCode} isPending={isPending} />
			) : (
				<ResetPasswordForm
					email={email}
					onSubmit={handleResetPassword}
					isPending={isPending}
					onResubmitEmail={() => setStep(1)}
				/>
			)}

			<div className="mt-6 border-t border-outline-variant/50 pt-6">
				<p className="text-sm text-on-surface-variant">
					Remembered your password?{" "}
					<button
						type="button"
						onClick={() => (onSwitchToLogin ? onSwitchToLogin() : navigate("/"))}
						className="text-primary font-medium hover:underline cursor-pointer"
					>
						Back to Sign in
					</button>
				</p>
			</div>
		</div>
	);
}
