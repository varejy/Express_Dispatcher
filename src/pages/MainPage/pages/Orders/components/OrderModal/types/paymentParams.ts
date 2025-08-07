export const paymentParams = [{ name: "card_payment", id: 0 }] as const;

export type PaymentParam = (typeof paymentParams)[number];
