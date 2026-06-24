export const NavBtn = ({
	dir,
	className,
}: {
	dir: "prev" | "next";
	className: string;
}) => {
	const isNext = dir === "next";
	return (
		<div
			className={[
				className,
				"absolute top-1/2 z-20 -translate-y-1/2",
				"hidden lg:grid", 
				"h-14 w-14 place-items-center",
				"rounded-[18px] bg-white",
				// "shadow-[0_16px_35px_rgba(16,24,40,0.14)]",
				"ring-1 ring-black/5 text-neutral-500",
				isNext ? "right-3" : "left-3",
			].join(" ")}
		>
			<svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
				<path
					d={isNext ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"}
					stroke="currentColor"
					strokeWidth="2.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</div>
	);
};