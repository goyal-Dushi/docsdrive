import { signOut } from "aws-amplify/auth";
import { useLocation } from "wouter";
import { HomeIcon } from "@/assets";
import { Button } from "@/components/button";
import { useHeaderConfig } from "@/context/HeaderContext";
import { useUser } from "@/context/UserContext";

export function AppHeader() {
	const [, navigate] = useLocation();
	const { config } = useHeaderConfig();
	const { logout } = useUser();

	const handleLogout = async () => {
		try {
			await signOut({
				global: true,
			});
			logout();
			navigate("/");
		} catch (err) {
			console.error("Error logging out: ", err);
		}
	};

	return (
		<header className="sticky top-0 z-10 bg-surface-container-low/80 backdrop-blur-xl border-b border-outline-variant/60 px-4 sm:px-6 lg:px-8">
			<div className="max-w-7xl mx-auto h-14 flex items-center justify-between">
				{/* Logo + title */}
				<button
					type="button"
					onClick={() => navigate("/dashboard")}
					className="flex items-center gap-2.5 cursor-pointer"
				>
					<HomeIcon />
					<span className="font-bold text-on-surface hidden sm:block">
						{config.title ?? "DocsDrive"}
					</span>
				</button>

				{/* Right slot + logout */}
				<div className="flex items-center gap-4">
					<a
						href="http://dushyantgoyal.dgwebdex.com"
						target="_blank"
						rel="noopener noreferrer"
						className="text-xs font-mono font-medium text-on-surface-variant hover:text-primary transition-colors hidden sm:block"
					>
						dgwebdex
					</a>
					<Button
						label="Log Out"
						variant="secondary"
						icon={
							<svg
								width="15"
								height="15"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
								<polyline points="16 17 21 12 16 7" />
								<line x1="21" y1="12" x2="9" y2="12" />
							</svg>
						}
						iconPosition="start"
						onClick={handleLogout}
					/>
				</div>
			</div>
		</header>
	);
}
