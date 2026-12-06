import { useEffect } from "react";

interface DocumentSeoOptions {
	title: string;
	description?: string;
	robots?: "index, follow" | "noindex, nofollow";
}

const DEFAULT_DESCRIPTION =
	"Turn paper receipts, invoices, and hardware warranties into living chronological knowledge. Automated OCR extraction, warranty tracking, and conversational AI Q&A by dgwebdex.";

/**
 * Updates document.title, meta[name="description"], and meta[name="robots"]
 * for the active SPA route.
 */
export function useDocumentSeo({
	title,
	description = DEFAULT_DESCRIPTION,
	robots = "noindex, nofollow",
}: DocumentSeoOptions) {
	useEffect(() => {
		document.title = title;

		const metaRobots = document.querySelector('meta[name="robots"]');
		if (metaRobots) {
			metaRobots.setAttribute("content", robots);
		}

		const metaDescription = document.querySelector('meta[name="description"]');
		if (metaDescription) {
			metaDescription.setAttribute("content", description);
		}
	}, [title, description, robots]);
}
