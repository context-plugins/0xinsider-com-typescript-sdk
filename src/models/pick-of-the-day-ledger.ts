import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pickOfTheDayLedgerEntryInternalSchema,
  pickOfTheDayLedgerEntrySchema,
  type PickOfTheDayLedgerEntry,
} from "./unions/pick-of-the-day-ledger-entry.js";

/**
 * The commitment ledger: every published pick, ascending, in the state its commitment is actually
 * in. The counts are derived from entries in the same pass that builds it.
 */
export type PickOfTheDayLedger = {
  /** One entry per published (pick_date, pick_rank), ascending by pick_date then pick_rank. */
  entries: PickOfTheDayLedgerEntry[];
  /** Number of entries, all states included. */
  entryCount: number;
  /** Entries committed to and not yet settled. */
  sealedCount: number;
  /** Entries committed to and verifiable now. */
  openedCount: number;
  /**
   * Entries carrying no commitment, so provable by nothing: the honest size of the unprovable part
   * of the record. It only stops growing; no pick is ever retro-sealed.
   */
  uncommittedCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pickOfTheDayLedgerProperties: s.Shape<PickOfTheDayLedger> = {
  entries: s.array(s.lazy(() => pickOfTheDayLedgerEntryInternalSchema)),
  entryCount: s.int(),
  sealedCount: s.int(),
  openedCount: s.int(),
  uncommittedCount: s.int(),
  _keysMap: {
    entryCount: "entry_count",
    sealedCount: "sealed_count",
    openedCount: "opened_count",
    uncommittedCount: "uncommitted_count",
  },
};

export const pickOfTheDayLedgerInternalSchema: Schema<PickOfTheDayLedger> = s.object<PickOfTheDayLedger>(
  pickOfTheDayLedgerProperties,
  { additionalProperties: s.json() },
);

export const pickOfTheDayLedgerSchema: Schema<PickOfTheDayLedger> = s.lazySchema(() =>
  s.object<PickOfTheDayLedger>(
    {
      ...pickOfTheDayLedgerProperties,
      entries: s.array(s.lazy(() => pickOfTheDayLedgerEntrySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
