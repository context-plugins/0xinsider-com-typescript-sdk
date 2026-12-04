import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How the pick settled. Never pending: a pending pick is a sealed entry. */
export const OutcomePickOfTheDayLedgerOpenedEntry = {
  Win: "win",
  Loss: "loss",
  Void: "void",
} as const;
export type OutcomePickOfTheDayLedgerOpenedEntry =
  | (typeof OutcomePickOfTheDayLedgerOpenedEntry)[keyof typeof OutcomePickOfTheDayLedgerOpenedEntry]
  | (string & {});

export const outcomePickOfTheDayLedgerOpenedEntrySchema: EnumSchema<OutcomePickOfTheDayLedgerOpenedEntry> =
  s.enumOf<OutcomePickOfTheDayLedgerOpenedEntry>(OutcomePickOfTheDayLedgerOpenedEntry);
