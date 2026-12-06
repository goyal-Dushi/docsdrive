import clsx from "clsx";
import type { ImgHTMLAttributes } from "react";

const HomeSvg: React.FC<ImgHTMLAttributes<HTMLImageElement>> = ({
	className,
	alt = "DocsDrive",
	...props
}) => {
	return (
		<img
			src="/docsdrive.svg"
			alt={alt}
			className={clsx("object-contain shrink-0", className ?? "w-6 h-6")}
			{...props}
		/>
	);
};

export default HomeSvg;
