export const scaling = ["percent", "uah"] as const;

export type Scaling = (typeof scaling)[number];
