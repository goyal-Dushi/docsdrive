import { signOut } from "aws-amplify/auth";
import { LogOut } from "lucide-react";
import { useId, useState } from "react";
import { useLocation } from "wouter";
import { HomeIcon } from "@/assets";
import { Button } from "@/components/button";
import { Dialog } from "@/components/dialog";
import { useHeaderConfig } from "@/context/HeaderContext";
import { useUser } from "@/context/UserContext";

export function AppHeader() {
	const [, navigate] = useLocation();
	const { config } = useHeaderConfig();
	const { logout } = useUser();
	const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
	const [isLoggingOut, setIsLoggingOut] = useState(false);
	const dialogTitleId = useId();

	const handleLogout = async () => {
		try {
			setIsLoggingOut(true);
			await signOut({
				global: true,
			});
			logout();
			setIsLogoutDialogOpen(false);
			navigate("/");
		} catch (err) {
			console.error("Error logging out: ", err);
		} finally {
			setIsLoggingOut(false);
		}
	};

	return (
		<>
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
						<Button
							label="Log Out"
							variant="secondary"
							icon={<LogOut size={15} />}
							iconPosition="start"
							onClick={() => setIsLogoutDialogOpen(true)}
						/>
					</div>
				</div>
			</header>

			<Dialog
				open={isLogoutDialogOpen}
				onClose={() => {
					if (!isLoggingOut) setIsLogoutDialogOpen(false);
				}}
				ariaLabelledBy={dialogTitleId}
			>
				<div className="flex flex-col gap-5">
					<div className="flex items-start gap-4 pr-6">
						<span className="w-10 h-10 rounded-lg bg-error-bg border border-error/30 flex items-center justify-center text-error shrink-0">
							<LogOut size={18} />
						</span>
						<div>
							<h2
								id={dialogTitleId}
								className="text-lg font-bold text-on-surface"
							>
								Log out of {config.title ?? "DocsDrive"}?
							</h2>
							<p className="text-sm text-on-surface-variant mt-1">
								You will be signed out of your current session and returned to
								the home page.
							</p>
						</div>
					</div>

					<div className="flex items-center justify-end gap-3 pt-2 border-t border-outline-variant/50">
						<Button
							label="Cancel"
							variant="secondary"
							onClick={() => setIsLogoutDialogOpen(false)}
							disabled={isLoggingOut}
						/>
						<Button
							label={isLoggingOut ? "Logging out…" : "Log Out"}
							variant="primary"
							onClick={handleLogout}
							disabled={isLoggingOut}
						/>
					</div>
				</div>
			</Dialog>
		</>
	);
}
