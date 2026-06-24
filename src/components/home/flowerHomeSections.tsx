import { TITLES } from "../../types/titels.ts";
import type { PropsSections } from "../../types/type-propsSections.ts";
import FlowerSectionTypeFirst from "../shared/card/flowerSectionTypeFirst";

export default function FlowerHomeSections({
	items,
	onSeeAll,
	onAddToCart,
}: PropsSections) {
	const pot = items.filter((x) => x.type === "pot");
	const box = items.filter((x) => x.type === "box");
	const daste = items.filter((x) => x.type === "daste");
	const jam = items.filter((x) => x.type === "jam");

	return (
		<section className="w-full lg:px-20">
			<div
				className={[
					"mx-auto w-full",
					"max-w-350",
					"px-3 sm:px-6 lg:px-10",
					"py-6 sm:py-10",
					"space-y-6 sm:space-y-10 lg:space-y-12",
				].join(" ")}
			>
				{/* 1) گل آپارتمانی */}
				<FlowerSectionTypeFirst
					titleFa={TITLES.pot.fa}
					titleEn={TITLES.pot.en}
					items={pot}
					onSeeAll={() => onSeeAll?.("pot")}
					onAddToCart={onAddToCart}
				/>

				{/* 2) باکس گل (ریورس) */}
				<FlowerSectionTypeFirst
					reverse
					titleFa={TITLES.box.fa}
					titleEn={TITLES.box.en}
					items={box}
					onSeeAll={() => onSeeAll?.("box")}
					onAddToCart={onAddToCart}
				/>

				{/* 3) سبد گل */}
				<FlowerSectionTypeFirst
					titleFa={TITLES.daste.fa}
					titleEn={TITLES.daste.en}
					items={daste}
					onSeeAll={() => onSeeAll?.("daste")}
					onAddToCart={onAddToCart}
				/>

				{/* 4) جام گل (ریورس) */}
				<FlowerSectionTypeFirst
					reverse
					titleFa={TITLES.jam.fa}
					titleEn={TITLES.jam.en}
					items={jam}
					onSeeAll={() => onSeeAll?.("jam")}
					onAddToCart={onAddToCart}
				/>
			</div>
		</section>
	);
}
