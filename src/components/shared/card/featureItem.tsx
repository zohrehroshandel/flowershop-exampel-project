export function FeatureItem({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<div className="flex flex-col items-center justify-center gap-2 sm:gap-3">
			<div className="text-[#c7ab62]">{children}</div>
			<p className="text-xs sm:text-sm md:text-base font-semibold text-[#111827]/70">
				{title}
			</p>
		</div>
	);
}