import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PlatformAll = {
  Polymarket: "polymarket",
  All: "all",
} as const;
export type PlatformAll = (typeof PlatformAll)[keyof typeof PlatformAll] | (string & {});

export const platformAllSchema: EnumSchema<PlatformAll> = s.enumOf<PlatformAll>(PlatformAll);
