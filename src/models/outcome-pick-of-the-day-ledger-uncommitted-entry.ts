import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How the pick settled, or pending. */
export const OutcomePickOfTheDayLedgerUncommittedEntry = {
  Pending: "pending",
  Win: "win",
  Loss: "loss",
  Void: "void",
} as const;
export type OutcomePickOfTheDayLedgerUncommittedEntry =
  | (typeof OutcomePickOfTheDayLedgerUncommittedEntry)[keyof typeof OutcomePickOfTheDayLedgerUncommittedEntry]
  | (string & {});

export const outcomePickOfTheDayLedgerUncommittedEntrySchema: EnumSchema<OutcomePickOfTheDayLedgerUncommittedEntry> =
  s.enumOf<OutcomePickOfTheDayLedgerUncommittedEntry>(OutcomePickOfTheDayLedgerUncommittedEntry);
