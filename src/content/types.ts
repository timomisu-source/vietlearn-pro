/** Shared vocabulary of the app. Kept free of Zod so the first page stays small. */
export const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export const TONES = ['ngang', 'huyen', 'sac', 'hoi', 'nga', 'nang'] as const;
export const DIALECTS = ['north', 'south'] as const;

export type Level = (typeof LEVELS)[number];
export type Tone = (typeof TONES)[number];
export type Dialect = (typeof DIALECTS)[number];
