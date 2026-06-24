import type { FlowerType } from "./type-flower-type";

export const TITLES: Record<FlowerType, { fa: string; en: string }> = {
	pot: { fa: "گل آپارتمانی", en: "POTTED" },
	box: { fa: "باکس گل", en: "FLOWER BOX" },
	daste: { fa: "سبد گل", en: "BASKET" },
	jam: { fa: "جام گل", en: "JAR" },
};
