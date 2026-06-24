import type { FlowerItem } from "./type-floewerItem";
export type PropsSlideds = {
	titleFa: string;
	titleEn: string;
	buttonText?: string;
	items: FlowerItem[];
	onSeeAll?: () => void;
	onAddToCart?: (item: FlowerItem) => void;

	reverse?: boolean; // ✅ فقط همین
};

