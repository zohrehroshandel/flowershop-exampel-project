export function SocialCircle({ children }: { children: React.ReactNode }) {
	return (
		<button
			type="button"
			className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-linear-to-b from-white to-[#eef1f7] shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex items-center justify-center hover:scale-105 transition"
		>
			{children}
		</button>
	);
}
