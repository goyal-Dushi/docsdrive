import { FileIcon, ImgIcon } from "@/assets";

interface DisplayFileIconProps {
	name: string;
}

const DisplayFileIcon: React.FC<DisplayFileIconProps> = (props) => {
	const { name } = props;
	const ext = name.split(".").pop()?.toLowerCase() ?? "";
	if (ext === "pdf") {
		return (
			<div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center shrink-0 border border-primary/30 text-primary">
				<FileIcon />
			</div>
		);
	}
	if (["jpg", "jpeg", "png", "webp", "gif"].includes(ext)) {
		return (
			<div className="w-11 h-11 rounded-xl bg-tertiary/15 flex items-center justify-center shrink-0 border border-tertiary/30 text-tertiary">
				<ImgIcon />
			</div>
		);
	}
	return null;
};

export default DisplayFileIcon;
