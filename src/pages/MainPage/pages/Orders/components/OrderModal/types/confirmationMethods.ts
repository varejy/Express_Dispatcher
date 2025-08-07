export const confirmationMethods = ["by_code"] as const;

export type ConfirmationMethod = (typeof confirmationMethods)[number];
