import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The serving player in live_score.scores display order. Omitted when API-Tennis does not identify
 * the server.
 */
export const ServingSide = {
  First: "first",
  Second: "second",
} as const;
export type ServingSide = (typeof ServingSide)[keyof typeof ServingSide] | (string & {});

export const servingSideSchema: EnumSchema<ServingSide> = s.enumOf<ServingSide>(ServingSide);
