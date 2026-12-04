import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commitmentVersionSchema, type CommitmentVersion } from "./commitment-version.js";
import {
  outcomePickOfTheDayLedgerOpenedEntrySchema,
  type OutcomePickOfTheDayLedgerOpenedEntry,
} from "./outcome-pick-of-the-day-ledger-opened-entry.js";
import {
  pickOfTheDayCommitmentPayloadInternalSchema,
  pickOfTheDayCommitmentPayloadSchema,
  type PickOfTheDayCommitmentPayload,
} from "./unions/pick-of-the-day-commitment-payload.js";
import {
  withdrawalReasonPickOfTheDayLedgerOpenedEntrySchema,
  type WithdrawalReasonPickOfTheDayLedgerOpenedEntry,
} from "./withdrawal-reason-pick-of-the-day-ledger-opened-entry.js";

/**
 * A settled pick whose commitment is open: the nonce plus the exact payload the hash was taken
 * over. Concatenate the payload bytes as received with the decoded nonce and sha256 them to
 * reproduce commitment_hash.
 */
export type PickOfTheDayLedgerOpenedEntry = {
  /** @default "opened" */
  state?: "opened";
  /** ET product day the pick belongs to (YYYY-MM-DD). */
  pickDate: string;
  /**
   * Deprecated compatibility daily release slot; use pick_id for identity and publication_order for
   * scheduling.
   *
   * @deprecated
   */
  pickRank: number;
  /**
   * sha256(canonical_json(payload) || nonce), lowercase hex, no 0x prefix. Publishable the moment
   * the pick releases: without the nonce it is not invertible.
   */
  commitmentHash: string;
  /**
   * The 32-byte nonce the hash was taken over, lowercase hex, no 0x prefix. Secret while the pick
   * is live: a pick payload is low entropy, so a published nonce on a live pick would hand out the
   * backed side.
   */
  commitmentNonce: string;
  /**
   * The construction the hash was taken with, stated in the response so a verifier never has to
   * guess the serialization.
   *
   * @default "sha256(canonical_json(payload)||nonce)"
   */
  commitmentAlgo?: "sha256(canonical_json(payload)||nonce)";
  /**
   * When the hash was frozen. Always strictly before kickoff: a pick that reaches kickoff unsealed
   * stays unsealed forever, because a seal written after the game started would be a backdated
   * proof.
   */
  sealedAt: Date;
  /**
   * When outcome was LAST written to a settled value, or null when that instant is unknown. It
   * moves with a corrected market re-mapping an already-settled pick, while commitment_hash stays
   * untouched -- which is how a mirror that keeps history sees a correction.
   */
  resolvedAt: Date | null;
  /**
   * The frozen provider kickoff in the canonical payload form: whole seconds, UTC, literal Z. This
   * exact string reappears inside payload.kickoff when the pick opens.
   */
  kickoff: Date;
  /**
   * Select using the entry commitment_version, never implicit payload shape. All historic v1 hashes
   * remain unchanged.
   */
  payload: PickOfTheDayCommitmentPayload;
  /** How the pick settled. Never pending: a pending pick is a sealed entry. */
  outcome: OutcomePickOfTheDayLedgerOpenedEntry;
  /**
   * Why the site withdrew this pick from its track record, or null when the pick counts.
   * provider_game_cancelled: Polymarket marked the game Cancelled while the pick was pending.
   * published_after_kickoff: the pick was published at or after its game started, including a
   * suspended match that resumed later, so it was never a pre-game pick; this can be set after the
   * pick settled. A withdrawn pick keeps its commitment and its real outcome here, but the site's
   * record leaves it out of every count and money figure. Not part of the hashed payload, so it
   * never moves commitment_hash.
   */
  withdrawalReason: WithdrawalReasonPickOfTheDayLedgerOpenedEntry | null;
  /** Frozen matchup, for a reader. */
  matchup: string;
  /**
   * Frozen canonical sport bucket (for example Basketball or MMA), not the exact public league
   * identity; the archive owns that.
   */
  category: string;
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
  /**
   * Explicit proof provenance: 1 retains historic eight-field canonical JSON; 2 binds stable
   * pick_id and version without pick_rank.
   */
  commitmentVersion: CommitmentVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pickOfTheDayLedgerOpenedEntryProperties: s.Shape<PickOfTheDayLedgerOpenedEntry> = {
  state: s.defaulted(s.literal("opened"), "opened"),
  pickDate: s.dateOnly(),
  pickRank: s.int(),
  commitmentHash: s.string(),
  commitmentNonce: s.string(),
  commitmentAlgo: s.defaulted(
    s.literal("sha256(canonical_json(payload)||nonce)"),
    "sha256(canonical_json(payload)||nonce)",
  ),
  sealedAt: s.dateTime(),
  resolvedAt: s.nullable(s.dateTime()),
  kickoff: s.dateTime(),
  payload: pickOfTheDayCommitmentPayloadInternalSchema,
  outcome: outcomePickOfTheDayLedgerOpenedEntrySchema,
  withdrawalReason: s.nullable(s.lazy(() => withdrawalReasonPickOfTheDayLedgerOpenedEntrySchema)),
  matchup: s.string(),
  category: s.string(),
  permalink: s.string(),
  pickId: s.string(),
  publicationOrder: s.int(),
  isFreeSelection: s.boolean(),
  supersedesPickId: s.nullable(s.string()),
  commitmentVersion: commitmentVersionSchema,
  _keysMap: {
    pickDate: "pick_date",
    pickRank: "pick_rank",
    commitmentHash: "commitment_hash",
    commitmentNonce: "commitment_nonce",
    commitmentAlgo: "commitment_algo",
    sealedAt: "sealed_at",
    resolvedAt: "resolved_at",
    withdrawalReason: "withdrawal_reason",
    pickId: "pick_id",
    publicationOrder: "publication_order",
    isFreeSelection: "is_free_selection",
    supersedesPickId: "supersedes_pick_id",
    commitmentVersion: "commitment_version",
  },
};

export const pickOfTheDayLedgerOpenedEntryInternalSchema: Schema<PickOfTheDayLedgerOpenedEntry> =
  s.object<PickOfTheDayLedgerOpenedEntry>(pickOfTheDayLedgerOpenedEntryProperties, {
    additionalProperties: s.json(),
  });

export const pickOfTheDayLedgerOpenedEntrySchema: Schema<PickOfTheDayLedgerOpenedEntry> = s.lazySchema(() =>
  s.object<PickOfTheDayLedgerOpenedEntry>(
    {
      ...pickOfTheDayLedgerOpenedEntryProperties,
      payload: pickOfTheDayCommitmentPayloadSchema,
      permalink: s.string().check(s.url()),
      pickId: s.string().check(s.pattern("^[1-9][0-9]*$")),
      supersedesPickId: s.nullable(s.string().check(s.pattern("^[1-9][0-9]*$"))),
    },
    { additionalProperties: s.json() },
  ),
);
