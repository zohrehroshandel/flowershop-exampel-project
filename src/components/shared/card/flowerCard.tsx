import type { FlowerItem } from "../../../types/type-floewerItem.ts";
import { CartIcon } from "../icons-component/icon.tsx";

const formatToman = (price: number) => price.toLocaleString("fa-IR");

export const FlowerCard = ({
	item,
	onAddToCart,
}: {
	item: FlowerItem;
	onAddToCart?: (item: FlowerItem) => void;
}) => {
	return (
		<div
			className={[
				"w-full overflow-hidden  pt-4",
				"rounded-[22px] sm:rounded-[28px] bg-white",
				"ring-1 ring-black/5",
			].join(" ")}
		>
			<div className="px-4 sm:px-5">
				<div className="relative aspect-square overflow-hidden rounded-[18px] sm:rounded-[22px] ">
					<img
						src={item.image}
						alt={item.name}
						className="h-full w-full object-cover"
						loading="lazy"
					/>
				</div>
			</div>

			<div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-4 sm:pt-5">
				<div className="text-center text-[14px] sm:text-[16px] font-medium leading-7 text-neutral-700 line-clamp-1">
					{item.name}
				</div>

				<div className="mt-5 sm:mt-6 flex items-center justify-between gap-3">
					<div className="text-[14px] sm:text-[16px] font-semibold text-neutral-700">
						{formatToman(item.price)} <span className="font-medium">تومان</span>
					</div>

					<button
						onClick={() => onAddToCart?.(item)}
						className={[
							"grid place-items-center shrink-0",
							"h-11 w-11 sm:h-13.5 sm:w-13.5",
							"rounded-2xl sm:rounded-[18px] bg-[#56D35C]",
							"shadow-[0_10px_18px_rgba(86,211,92,0.35)]",
							"text-white transition active:scale-[0.98]",
						].join(" ")}
						aria-label="افزودن به سبد خرید"
					>
						<CartIcon className="h-6 w-6 sm:h-7 sm:w-7" />
					</button>
				</div>
			</div>
		</div>
	);
};
