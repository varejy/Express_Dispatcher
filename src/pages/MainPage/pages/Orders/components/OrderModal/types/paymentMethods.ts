export const paymentMethods = [
	{ name: "cash", id: 0 },
	{ name: "noncash", id: 1 },
] as const;

export type PaymentMethod = (typeof paymentMethods)[number];
