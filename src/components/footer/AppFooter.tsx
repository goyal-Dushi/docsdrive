import { HomeIcon } from "@/assets";

export function AppFooter() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="w-full bg-surface-container-lowest border-t border-outline-variant/30 mt-auto">
			<div className="w-full px-4 sm:px-8 py-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-on-surface-variant">
				<div className="flex items-center gap-2">
					<HomeIcon className="w-5 h-5" />
					<span className="text-sm font-semibold tracking-tight text-on-surface">
						Docs Drive
					</span>
				</div>
				<p className="text-[11px] font-mono text-center md:text-left">
					© {currentYear}{" "}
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
	);
}
