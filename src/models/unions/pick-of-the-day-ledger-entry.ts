import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  pickOfTheDayLedgerOpenedEntryInternalSchema,
  pickOfTheDayLedgerOpenedEntrySchema,
  type PickOfTheDayLedgerOpenedEntry,
} from "../pick-of-the-day-ledger-opened-entry.js";
import {
  pickOfTheDayLedgerSealedEntryInternalSchema,
  pickOfTheDayLedgerSealedEntrySchema,
  type PickOfTheDayLedgerSealedEntry,
} from "../pick-of-the-day-ledger-sealed-entry.js";
import {
  pickOfTheDayLedgerUncommittedEntryInternalSchema,
  pickOfTheDayLedgerUncommittedEntrySchema,
  type PickOfTheDayLedgerUncommittedEntry,
} from "../pick-of-the-day-ledger-uncommitted-entry.js";

/** One ledger entry. Read `state` to know which shape you have; the three are disjoint. */
export type PickOfTheDayLedgerEntry =
  | (PickOfTheDayLedgerSealedEntry & { state: "sealed" })
  | (PickOfTheDayLedgerOpenedEntry & { state: "opened" })
  | (PickOfTheDayLedgerUncommittedEntry & { state: "uncommitted" });

export const pickOfTheDayLedgerEntryInternalSchema: Schema<PickOfTheDayLedgerEntry> =
  s.discriminatedUnion<PickOfTheDayLedgerEntry>("state", {
    sealed: pickOfTheDayLedgerSealedEntryInternalSchema,
    opened: pickOfTheDayLedgerOpenedEntryInternalSchema,
    uncommitted: pickOfTheDayLedgerUncommittedEntryInternalSchema,
  });

export const pickOfTheDayLedgerEntrySchema: Schema<PickOfTheDayLedgerEntry> = s.lazySchema(() =>
  s.discriminatedUnion<PickOfTheDayLedgerEntry>("state", {
    sealed: pickOfTheDayLedgerSealedEntrySchema,
    opened: pickOfTheDayLedgerOpenedEntrySchema,
    uncommitted: pickOfTheDayLedgerUncommittedEntrySchema,
  }),
);
