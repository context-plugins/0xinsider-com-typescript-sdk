import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OutcomeGetMarketHolders = {
  Yes: "yes",
  No: "no",
  All: "all",
} as const;
export type OutcomeGetMarketHolders =
  | (typeof OutcomeGetMarketHolders)[keyof typeof OutcomeGetMarketHolders]
  | (string & {});

export const outcomeGetMarketHoldersSchema: EnumSchema<OutcomeGetMarketHolders> =
  s.enumOf<OutcomeGetMarketHolders>(OutcomeGetMarketHolders);
