import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Outcome side the flagged fill took. */
export const SideSuspiciousTradeFlaggedData = {
  Yes: "yes",
  No: "no",
} as const;
export type SideSuspiciousTradeFlaggedData =
  | (typeof SideSuspiciousTradeFlaggedData)[keyof typeof SideSuspiciousTradeFlaggedData]
  | (string & {});

export const sideSuspiciousTradeFlaggedDataSchema: EnumSchema<SideSuspiciousTradeFlaggedData> =
  s.enumOf<SideSuspiciousTradeFlaggedData>(SideSuspiciousTradeFlaggedData);
