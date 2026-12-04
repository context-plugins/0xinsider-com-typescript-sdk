import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Changed = {
  Scores: "scores",
  Status: "status",
  Period: "period",
  Live: "live",
  Ended: "ended",
} as const;
export type Changed = (typeof Changed)[keyof typeof Changed] | (string & {});

export const changedSchema: EnumSchema<Changed> = s.enumOf<Changed>(Changed);
