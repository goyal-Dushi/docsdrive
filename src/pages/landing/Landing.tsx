import { fetchAuthSession } from "aws-amplify/auth";
import {
	ArrowRight,
	Clock,
	FolderHeart,
	History,
	MessageSquare,
	ShieldCheck,
	Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Dialog } from "@/components/dialog";
import ForgotPwdPage from "@/pages/forgotPwd/ForgotPwd";
import LoginPage from "@/pages/login/Login";
import ConfirmSignupPage from "@/pages/signup/ConfirmSignup";
import SignupPage from "@/pages/signup/Signup";

type AuthView =
	| "login"
	| "signup"
	| "confirm-signup"
	| "forgot-password"
	| null;

interface ConfirmContext {
	email: string;
	username: string;
}

const FEATURES = [
	{
		title: "Chronological Timeline",
		description:
			"Auto-indexed chronological history of every purchase, receipt, and contract—no folder sorting required.",
		icon: History,
		iconClass: "text-primary",
	},
	{
		title: "Living Product Knowledge",
		description:
			"Instantly parses model serials, coverage periods, and manufacturer claim terms when hardware fails.",
		icon: Sparkles,
		iconClass: "text-tertiary",
	},
	{
		title: "Conversational RAG",
		description:
			"Query your entire archive in natural English to verify coverage terms, deadlines, and repair paths.",
		icon: MessageSquare,
		iconClass: "text-secondary",
	},
	{
		title: "Client-Boundary Privacy",
		description:
			"Encrypted at client boundary with zero-retention and zero model training guarantees on all documents.",
		icon: ShieldCheck,
		iconClass: "text-primary",
	},
];

export default function LandingPage() {
	const [, navigate] = useLocation();
	const [authView, setAuthView] = useState<AuthView>(null);
	const [confirmContext, setConfirmContext] = useState<ConfirmContext>({
		email: "",
		username: "",
	});

	useEffect(() => {
		let cancelled = false;
		(async () => {
			try {
				const session = await fetchAuthSession();
				if (!cancelled && session.tokens?.idToken) {
					navigate("/dashboard", { replace: true });
				}
			} catch {
				// Stay on landing page when unauthenticated
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [navigate]);

	const openLogin = () => setAuthView("login");
	const openSignup = () => setAuthView("signup");
	const closeDialog = () => setAuthView(null);

	return (
		<div className="min-h-screen bg-surface text-on-surface flex flex-col">
			{/* Fixed Frosted Header */}
			<header className="fixed top-0 left-0 w-full z-40 bg-surface/85 backdrop-blur-xl border-b border-outline-variant/40">
				<div className="w-full h-16 px-4 sm:px-8 flex items-center justify-between max-w-7xl mx-auto">
					<div className="flex items-center gap-2.5">
						<span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
							<FolderHeart size={18} />
						</span>
						<span className="text-base font-semibold tracking-tight text-on-surface">
							Docs Drive{" "}
							<span className="text-primary font-normal text-xs ml-1 font-mono">
								by dgwebdex
							</span>
						</span>
					</div>

					<div className="flex items-center gap-2 sm:gap-3">
						<button
							type="button"
							onClick={openLogin}
							className="px-3.5 py-2 rounded-lg text-sm font-semibold text-on-surface hover:text-primary transition-colors cursor-pointer"
						>
							Log In
						</button>
						<button
							type="button"
							onClick={openSignup}
							className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary-container text-on-primary-fixed hover:bg-primary transition-all shadow-glow-primary cursor-pointer"
						>
							Sign Up &amp; Explore
						</button>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="w-full pt-16 flex-1">
				<div className="flex flex-col w-full relative overflow-hidden">
					{/* Ambient Radial Glow */}
					<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[480px] bg-gradient-to-b from-primary/10 via-primary-container/5 to-transparent blur-3xl pointer-events-none rounded-full" />

					{/* Hero Section */}
					<section className="relative px-4 sm:px-8 pt-12 pb-10 max-w-4xl mx-auto w-full flex flex-col items-center text-center">
						<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/50 mb-5">
							<Clock size={14} className="text-primary" />
							<span className="text-[11px] font-mono text-primary uppercase tracking-wider font-medium">
								Chronological Document Intelligence
							</span>
						</div>

						<h1 className="text-3xl sm:text-5xl font-bold text-on-surface tracking-tight leading-tight">
							Turn Paper Receipts, Invoices &amp; Warranties into{" "}
							<span className="bg-gradient-to-r from-primary via-primary-fixed-dim to-tertiary bg-clip-text text-transparent">
								Living Knowledge
							</span>
						</h1>

						<p className="text-base sm:text-lg text-on-surface-variant mt-5 leading-relaxed max-w-2xl">
							Docs Drive gives your everyday receipts, purchase bills, and
							appliance documentation an intuitive chronological home. No manual
							categorization, no buried warranties, and no lost recourse when
							hardware fails.
						</p>

						<div className="flex flex-wrap items-center justify-center gap-4 mt-8">
							<button
								type="button"
								onClick={openSignup}
								className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm sm:text-base font-bold bg-primary-container text-on-primary-fixed shadow-glow-primary-lg hover:bg-primary transition-all cursor-pointer"
							>
								<span>Sign Up &amp; Explore</span>
								<ArrowRight size={17} />
							</button>
							<button
								type="button"
								onClick={openLogin}
								className="inline-flex items-center px-6 py-3 rounded-lg text-sm sm:text-base font-semibold bg-surface-container-high text-on-surface border border-outline-variant/60 hover:bg-surface-container-highest transition-all cursor-pointer"
							>
								Log In
							</button>
						</div>
					</section>

					{/* Core Architecture */}
					<section
						id="benefits"
						className="px-4 sm:px-8 py-12 max-w-5xl mx-auto w-full border-t border-outline-variant/40"
					>
						<div className="text-center max-w-2xl mx-auto mb-8">
							<span className="text-[11px] font-mono text-primary uppercase tracking-widest font-semibold">
								Core Architecture
							</span>
							<h2 className="text-2xl sm:text-3xl font-semibold text-on-surface mt-1 tracking-tight">
								Engineered for Document Clarity
							</h2>
							<p className="text-sm text-on-surface-variant mt-2 max-w-xl mx-auto">
								Four streamlined pillars ensuring immediate recourse, longevity,
								and intelligence.
							</p>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							{FEATURES.map((feature) => {
								const Icon = feature.icon;
								return (
									<div
										key={feature.title}
										className="p-6 rounded-lg glass-card flex flex-col gap-2 hover:border-primary/40 transition-colors"
									>
										<div className="flex items-center gap-3">
											<Icon size={20} className={feature.iconClass} />
											<h3 className="text-base font-semibold text-on-surface">
												{feature.title}
											</h3>
										</div>
										<p className="text-sm text-on-surface-variant leading-relaxed">
											{feature.description}
										</p>
									</div>
								);
							})}
						</div>
					</section>

					{/* The Problem We Solve */}
					<section
						id="problem"
						className="px-4 sm:px-8 py-12 max-w-5xl mx-auto w-full border-t border-outline-variant/40"
					>
						<div className="p-8 sm:p-10 rounded-xl bg-surface-container-low border border-outline-variant/40 shadow-lg">
							<div className="max-w-3xl">
								<span className="text-[11px] font-mono text-error uppercase tracking-widest font-semibold">
									The Problem We Solve
								</span>
								<h2 className="text-2xl sm:text-3xl font-semibold text-on-surface mt-2 tracking-tight">
									The Multi-Billion Dollar Silent Loss
								</h2>
								<p className="text-base text-on-surface-variant mt-4 leading-relaxed">
									Billions of dollars are forfeited each year in valid warranty
									claims simply because consumer receipts fade away on thermal
									paper, PDF invoices vanish inside buried inbox folders, and
									expiration dates pass unnoticed.
								</p>
								<p className="text-sm text-on-surface-variant mt-3 leading-relaxed">
									Docs Drive eliminates this silent tax. By turning unstructured
									documents into active chronologically indexed assets, you
									never pay out of pocket for repairs or replacements that were
									rightfully covered.
								</p>
							</div>
						</div>
					</section>

					{/* Bottom CTA */}
					<section
						id="security"
						className="px-4 sm:px-8 py-12 max-w-4xl mx-auto w-full text-center"
					>
						<div className="rounded-xl bg-gradient-to-b from-surface-container-high via-surface-container to-surface-container-low border border-outline-variant/50 p-8 sm:p-12 shadow-2xl">
							<h2 className="text-2xl sm:text-4xl font-bold text-on-surface tracking-tight">
								Ready for Chronological Document Clarity?
							</h2>
							<p className="text-base text-on-surface-variant mt-3 max-w-xl mx-auto">
								Take command of your receipts, warranty terms, and purchase
								records with Docs Drive today.
							</p>
							<div className="flex flex-wrap items-center justify-center gap-4 mt-7">
								<button
									type="button"
									onClick={openSignup}
									className="px-6 py-3 rounded-lg bg-primary-container hover:bg-primary text-on-primary-fixed font-bold text-sm sm:text-base transition-all shadow-glow-primary cursor-pointer"
								>
									Sign Up &amp; Explore
								</button>
								<button
									type="button"
									onClick={openLogin}
									className="px-6 py-3 rounded-lg bg-surface-container-highest hover:bg-surface-bright text-on-surface border border-outline-variant/60 font-semibold text-sm sm:text-base transition-all cursor-pointer"
								>
									Log In
								</button>
							</div>
						</div>
					</section>
				</div>
			</main>

			{/* Footer */}
			<footer className="w-full bg-surface-container-lowest border-t border-outline-variant/30 mt-8">
				<div className="w-full px-4 sm:px-8 py-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-on-surface-variant">
					<div className="flex items-center gap-2">
						<span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
							<FolderHeart size={16} />
						</span>
						<span className="text-sm font-semibold tracking-tight text-on-surface">
							Docs Drive
						</span>
					</div>
					<p className="text-[11px] font-mono text-center md:text-left">
						© 2026{" "}
						<a
							href="https://dushyantgoyal.dgwebdex.com"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-primary transition-colors underline underline-offset-2"
						>
							dgwebdex
						</a>
						. All rights reserved.
					</p>
				</div>
			</footer>

			{/* Unified Auth Dialog (backdrop click disabled; Esc + close button dismiss) */}
			<Dialog
				open={authView !== null}
				onClose={closeDialog}
				ariaLabel="Authentication"
			>
				{authView === "login" && (
					<LoginPage
						onSwitchToSignup={() => setAuthView("signup")}
						onSwitchToForgotPwd={() => setAuthView("forgot-password")}
						onSuccess={closeDialog}
					/>
				)}
				{authView === "signup" && (
					<SignupPage
						onSwitchToLogin={() => setAuthView("login")}
						onConfirmRequired={(email, username) => {
							setConfirmContext({ email, username });
							setAuthView("confirm-signup");
						}}
					/>
				)}
				{authView === "confirm-signup" && (
					<ConfirmSignupPage
						email={confirmContext.email}
						username={confirmContext.username}
						onSuccess={() => setAuthView("login")}
						onSwitchToLogin={() => setAuthView("login")}
					/>
				)}
				{authView === "forgot-password" && (
					<ForgotPwdPage onSwitchToLogin={() => setAuthView("login")} />
				)}
			</Dialog>
		</div>
	);
}
