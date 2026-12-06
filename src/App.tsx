import { Analytics } from "@vercel/analytics/react";
import { Route, Switch, useLocation } from "wouter";
import { AppFooter } from "@/components/footer";
import { AppHeader } from "@/components/header";
import { HeaderProvider } from "@/context/HeaderContext";
import { UserProvider } from "@/context/UserContext";
import {
	BillDetailsPage,
	ChatPage,
	DashboardPage,
	LandingPage,
	UploadPage,
} from "@/pages";
import ProtectedRoute from "./routes/ProtectedRoute";

const PUBLIC_ROUTES = ["/"];

function Layout() {
	const [location] = useLocation();
	const isPublicRoute = PUBLIC_ROUTES.includes(location);

	return (
		<div className="min-h-screen flex flex-col">
			<Analytics />
			{!isPublicRoute && <AppHeader />}
			<div className="flex-1">
				<Switch>
					<Route path="/" component={LandingPage} />
					<ProtectedRoute>
						<Route path="/bills/:id" component={BillDetailsPage} />
						<Route path="/chat/:billNo" component={ChatPage} />
						<Route path="/upload" component={UploadPage} />
						<Route path="/dashboard" component={DashboardPage} />
					</ProtectedRoute>
				</Switch>
			</div>
			{!isPublicRoute && <AppFooter />}
		</div>
	);
}

export default function App() {
	return (
		<UserProvider>
			<HeaderProvider>
				<Layout />
			</HeaderProvider>
		</UserProvider>
	);
}
