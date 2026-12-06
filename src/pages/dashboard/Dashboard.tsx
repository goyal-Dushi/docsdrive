import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ExclamationIcon, PlusIcon } from "@/assets";
import { Button } from "@/components/button";
import { useUser } from "@/context/UserContext";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import { useHttp } from "@/hooks/useHttp";
import { type Bill, BillCard, BillCardSkeleton } from "./components";

interface BillResponse {
	data: Record<string, Bill[]>;
}

export default function DashboardPage() {
	useDocumentSeo({
		title: "Dashboard | DocsDrive",
		robots: "noindex, nofollow",
	});
	const [, navigate] = useLocation();
	const http = useHttp();
	const { user } = useUser();

	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["dashboard-data", user?.username],
		queryFn: async () => {
			const response = await http.get<{ data: BillResponse["data"] }>(
				"/getDashboardData",
			);
			return response.data;
		},
		retry: 2,
	});

	const items = data?.data || [];

	if (isError) {
		return (
			<div className="mb-10 p-6 rounded-2xl bg-error-bg border border-error text-error text-sm font-bold flex items-center gap-3 shadow-sm">
				<ExclamationIcon className="w-8 h-8" />
				{(error as { message?: string })?.message ??
					"Failed to load your bills. Please refresh to try again."}
			</div>
		);
	}

	if (isLoading) {
		return (
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				<BillCardSkeleton />
				<BillCardSkeleton />
				<BillCardSkeleton />
			</div>
		);
	}

	return (
		<>
			<div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
				<div>
					<h1 className="text-3xl sm:text-4xl font-black text-text-heading tracking-tight">
						Analyzed Bills Gallery
					</h1>
					<p className="text-base sm:text-lg text-text-muted mt-2 font-medium max-w-2xl">
						Review your extracted appliance data, manuals, and active warranties
						in one place.
					</p>
				</div>
				<Button
					label="Upload New Bill"
					variant="primary"
					icon={<PlusIcon className="w-4 h-4" />}
					iconPosition="start"
					onClick={() => navigate("/upload")}
					className="py-3.5 px-6"
				/>
			</div>

			{Object.entries(items).map(([date, bills]) => {
				return (
					<section key={date} className="space-y-6">
						<div className="flex my-4 items-center gap-4">
							<span className="font-mono text-xs text-on-surface-variant uppercase tracking-[0.35em]">
								{date}
							</span>
							<span className="flex-1 border-t border-dashed border-outline-variant/60" />
						</div>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
							{bills.map((bill) => (
								<BillCard
									key={bill.billNo}
									bill={bill}
									onChat={() => navigate(`/chat/${bill.billNo}`)}
									onView={() => navigate(`/bills/${bill.billNo}`)}
								/>
							))}
						</div>
					</section>
				);
			})}
		</>
	);
}
