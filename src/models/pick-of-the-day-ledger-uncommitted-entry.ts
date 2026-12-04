import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  outcomePickOfTheDayLedgerUncommittedEntrySchema,
  type OutcomePickOfTheDayLedgerUncommittedEntry,
} from "./outcome-pick-of-the-day-ledger-uncommitted-entry.js";
import {
  pickOfTheDayUncommittedPayloadSchema,
  type PickOfTheDayUncommittedPayload,
} from "./pick-of-the-day-uncommitted-payload.js";
import { withdrawalReasonSchema, type WithdrawalReason } from "./withdrawal-reason.js";

/**
 * A pick without a commitment, retained so the record cannot omit unprovable entries. Unresolved
 * entries omit game identity; once resolved, matchup, category and payload become public. Existing
 * opened canonical payload bytes and hashes are unchanged.
 */
export type PickOfTheDayLedgerUncommittedEntry = {
  /** @default "uncommitted" */
  state?: "uncommitted";
  /** ET product day the pick belongs to (YYYY-MM-DD). */
  pickDate: string;
  /**
   * Deprecated compatibility daily release slot; use pick_id for identity and publication_order for
   * scheduling.
   *
   * @deprecated
   */
  pickRank: number;
  /** Always true: this pick has no commitment and never will. @default true */
  preCommitment?: true;
  /** How the pick settled, or pending. */
  outcome: OutcomePickOfTheDayLedgerUncommittedEntry;
  /**
   * Omitted while the pick is pending; once it settles, why the site withdrew it from its track
   * record, or null when the pick counts. provider_game_cancelled: Polymarket marked the game
   * Cancelled while the pick was pending. published_after_kickoff: the pick was published at or
   * after its game started, including a suspended match that resumed later, so it was never a
   * pre-game pick; this can be set after the pick settled. A withdrawn pick stays here with its
   * real outcome, but the site's record leaves it out of every count and money figure.
   */
  withdrawalReason?: WithdrawalReason | null;
  /** Frozen matchup, for a reader. */
  matchup?: string;
  /**
   * Frozen canonical sport bucket (for example Basketball or MMA), not the exact public league
   * identity; the archive owns that.
   */
  category?: string;
  /**
   * When outcome was LAST written to a settled value, or null when that instant is unknown. It
   * moves with a corrected market re-mapping an already-settled pick, while commitment_hash stays
   * untouched -- which is how a mirror that keeps history sees a correction.
   */
  resolvedAt: Date | null;
  /**
   * The pick's market, side and price once it has settled; null while it is pending, and null for a
   * settled pick whose stored row lacks one of these columns. Not hashed: nothing was committed
   * over these values, which is what pre_commitment: true says.
   */
  payload: PickOfTheDayUncommittedPayload | null;
  /** The pick's stable public page, `https://0xinsider.com/pick-of-the-day/picks/{pick_id}`. */
  permalink: string;
  /** Stable pick row identity as decimal text. Never use a quality rank as identity. */
  pickId: string;
  /** Compatibility release slot. No quality claim; historic scheduling order is retained. */
  publicationOrder: number;
  /**
   * Viewer-independent free selection designation. New rows store it explicitly; historic null
   * storage uses the original free slot.
   */
  isFreeSelection: boolean;
  /**
   * Deprecated (#24157): always null. No replacement lineage was ever recorded in this field; the
   * key stays so existing V1 clients keep parsing. Identify a pick by pick_id.
   *
   * @deprecated
   */
  supersedesPickId: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pickOfTheDayLedgerUncommittedEntryProperties: s.Shape<PickOfTheDayLedgerUncommittedEntry> = {
  state: s.defaulted(s.literal("uncommitted"), "uncommitted"),
  pickDate: s.dateOnly(),
  pickRank: s.int(),
  preCommitment: s.defaulted(s.literal(true), true),
  outcome: outcomePickOfTheDayLedgerUncommittedEntrySchema,
  withdrawalReason: s.optionalNullable(s.lazy(() => withdrawalReasonSchema)),
  matchup: s.optional(s.string()),
  category: s.optional(s.string()),
  resolvedAt: s.nullable(s.dateTime()),
  payload: s.nullable(s.lazy(() => pickOfTheDayUncommittedPayloadSchema)),
  permalink: s.string(),
  pickId: s.string(),
  publicationOrder: s.int(),
  isFreeSelection: s.boolean(),
  supersedesPickId: s.nullable(s.string()),
  _keysMap: {
    pickDate: "pick_date",
    pickRank: "pick_rank",
    preCommitment: "pre_commitment",
    withdrawalReason: "withdrawal_reason",
    resolvedAt: "resolved_at",
    pickId: "pick_id",
    publicationOrder: "publication_order",
    isFreeSelection: "is_free_selection",
    supersedesPickId: "supersedes_pick_id",
  },
};

export const pickOfTheDayLedgerUncommittedEntryInternalSchema: Schema<PickOfTheDayLedgerUncommittedEntry> =
  s.object<PickOfTheDayLedgerUncommittedEntry>(pickOfTheDayLedgerUncommittedEntryProperties, {
    additionalProperties: s.json(),
  });

export const pickOfTheDayLedgerUncommittedEntrySchema: Schema<PickOfTheDayLedgerUncommittedEntry> =
  s.lazySchema(() =>
    s.object<PickOfTheDayLedgerUncommittedEntry>(
      {
        ...pickOfTheDayLedgerUncommittedEntryProperties,
        permalink: s.string().check(s.url()),
        pickId: s.string().check(s.pattern("^[1-9][0-9]*$")),
        supersedesPickId: s.nullable(s.string().check(s.pattern("^[1-9][0-9]*$"))),
      },
      { additionalProperties: s.json() },
    ),
  );
