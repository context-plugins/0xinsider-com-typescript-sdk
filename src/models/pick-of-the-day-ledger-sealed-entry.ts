import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commitmentVersionSchema, type CommitmentVersion } from "./commitment-version.js";

/**
 * An unresolved published pick. Carries only date, rank, hash, algorithm, seal instant and
 * permalink. Kickoff and game identity are withheld; seal time remains public commitment
 * provenance.
 */
export type PickOfTheDayLedgerSealedEntry = {
  /** @default "sealed" */
  state?: "sealed";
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

const pickOfTheDayLedgerSealedEntryProperties: s.Shape<PickOfTheDayLedgerSealedEntry> = {
  state: s.defaulted(s.literal("sealed"), "sealed"),
  pickDate: s.dateOnly(),
  pickRank: s.int(),
  commitmentHash: s.string(),
  commitmentAlgo: s.defaulted(
    s.literal("sha256(canonical_json(payload)||nonce)"),
    "sha256(canonical_json(payload)||nonce)",
  ),
  sealedAt: s.dateTime(),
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
    commitmentAlgo: "commitment_algo",
    sealedAt: "sealed_at",
    pickId: "pick_id",
    publicationOrder: "publication_order",
    isFreeSelection: "is_free_selection",
    supersedesPickId: "supersedes_pick_id",
    commitmentVersion: "commitment_version",
  },
};

export const pickOfTheDayLedgerSealedEntryInternalSchema: Schema<PickOfTheDayLedgerSealedEntry> =
  s.object<PickOfTheDayLedgerSealedEntry>(pickOfTheDayLedgerSealedEntryProperties, {
    additionalProperties: s.json(),
  });

export const pickOfTheDayLedgerSealedEntrySchema: Schema<PickOfTheDayLedgerSealedEntry> = s.lazySchema(() =>
  s.object<PickOfTheDayLedgerSealedEntry>(
    {
      ...pickOfTheDayLedgerSealedEntryProperties,
      permalink: s.string().check(s.url()),
      pickId: s.string().check(s.pattern("^[1-9][0-9]*$")),
      supersedesPickId: s.nullable(s.string().check(s.pattern("^[1-9][0-9]*$"))),
    },
    { additionalProperties: s.json() },
  ),
);
