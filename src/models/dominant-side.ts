import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `yes` when `net_flow_usd` is 0 or more, else `no`. */
export const DominantSide = {
  Yes: "yes",
  No: "no",
} as const;
export type DominantSide = (typeof DominantSide)[keyof typeof DominantSide] | (string & {});

export const dominantSideSchema: EnumSchema<DominantSide> = s.enumOf<DominantSide>(DominantSide);
