export const bonuses = ["discount", "bonus"] as const;

export type Bonus = (typeof bonuses)[number];
