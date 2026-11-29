import { Analytics } from "@vercel/analytics/react";
import { Route, Switch, useLocation } from "wouter";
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
		<>
			<Analytics />
			{!isPublicRoute && <AppHeader />}
			<Switch>
				<Route path="/" component={LandingPage} />
				<ProtectedRoute>
					<Route path="/bills/:id" component={BillDetailsPage} />
					<Route path="/chat/:billNo" component={ChatPage} />
					<Route path="/upload" component={UploadPage} />
					<Route path="/dashboard" component={DashboardPage} />
				</ProtectedRoute>
			</Switch>
		</>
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
