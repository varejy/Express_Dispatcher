export const tariffs = [
	{ name: "basic", id: 0 },
	{ name: "business", id: 1 },
] as const;

export type Tariff = (typeof tariffs)[number];
