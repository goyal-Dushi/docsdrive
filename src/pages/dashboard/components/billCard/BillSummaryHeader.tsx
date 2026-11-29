import type { FC } from "react";
import { formatDate } from "@/utils";
import type { BillProduct } from "./types";
import { ChevronDown } from "lucide-react";

interface BillSummaryHeaderProps {
	primaryProduct: BillProduct;
	isExpanded: boolean;
	onToggle: () => void;
}

const isWarrantyExpired = (date: string) => {
	return new Date(date) < new Date();
};

const BillSummaryHeader: FC<BillSummaryHeaderProps> = ({
	primaryProduct,
	isExpanded,
	onToggle,
}) => {
	const expired = primaryProduct.warrantyEnd ? isWarrantyExpired(primaryProduct.warrantyEnd) : false;

	return (
		<div
			className="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer hover:bg-surface-container-high/50 transition-colors"
			onClick={onToggle}
		>
			<div className="flex items-center gap-2 min-w-0 flex-1">
				<h3 className="font-semibold text-sm text-on-surface truncate flex-1">
					{primaryProduct.productName || "Unnamed Product"}
				</h3>

				{primaryProduct.warrantyEnd && (
					<div
						className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium whitespace-nowrap border ${
							expired
								? "bg-error-bg text-error border-error/30"
								: "bg-success-bg text-success border-tertiary/30"
						}`}
					>
						Warranty: {formatDate(primaryProduct.warrantyEnd)}
					</div>
				)}
			</div>

			<div
				className={`text-on-surface-variant transition-transform duration-300 ${
					isExpanded ? "rotate-180" : ""
				}`}
			>
				<span className="inline-block">
					<ChevronDown size={16} />
				</span>
			</div>
		</div>
	);
};

export default BillSummaryHeader;
