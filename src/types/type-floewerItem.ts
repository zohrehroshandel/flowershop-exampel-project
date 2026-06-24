export type FlowerItem = {
	id: number;
	name: string;
	type: "jam" | "daste" | "box" | "pot";
	categories: string[];
	price: number;
	image: string;
};