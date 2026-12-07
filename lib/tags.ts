export const TAGS = ["GTM", "Product", "Consulting", "Data", "AI"] as const;
export type Tag = (typeof TAGS)[number];
