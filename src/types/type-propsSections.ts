import type { FlowerItem } from "./type-floewerItem";
import type { FlowerType } from "./type-flower-type";

export type PropsSections = {
	items: FlowerItem[];
	onSeeAll?: (type: FlowerType) => void;
	onAddToCart?: (item: FlowerItem) => void;
};
