import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * One PUBLISHED same-day pick whose holder proof is not readable yet: its stable slot rank, the
 * release and kickoff instants, and the instant before which a retry cannot succeed. Every item in
 * `picks` carries its full required shape, so a pick that cannot meet it is listed here instead of
 * being served with missing fields or a synthetic zero.
 */
export type ProofPendingPickSlot = {
  /**
   * Deprecated compatibility daily release slot; use pick_id for identity and publication_order for
   * scheduling.
   *
   * @deprecated
   */
  pickRank: number;
  /** The pick's stored release instant. */
  releaseAt: Date;
  /** The backed game's frozen kickoff instant; absent for a legacy row without one. */
  kickoff?: Date;
  /**
   * Recommended next read: 30 seconds ahead while pre-game proof is warming, one hour ahead for a
   * post-kickoff pending legacy row that only settlement can make readable. Schedule against it
   * instead of polling.
   */
  retryAt: Date;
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

const proofPendingPickSlotProperties: s.Shape<ProofPendingPickSlot> = {
  pickRank: s.int(),
  releaseAt: s.dateTime(),
  kickoff: s.optional(s.dateTime()),
  retryAt: s.dateTime(),
  pickId: s.string(),
  publicationOrder: s.int(),
  isFreeSelection: s.boolean(),
  supersedesPickId: s.nullable(s.string()),
  _keysMap: {
    pickRank: "pick_rank",
    releaseAt: "release_at",
    retryAt: "retry_at",
    pickId: "pick_id",
    publicationOrder: "publication_order",
    isFreeSelection: "is_free_selection",
    supersedesPickId: "supersedes_pick_id",
  },
};

export const proofPendingPickSlotInternalSchema: Schema<ProofPendingPickSlot> =
  s.object<ProofPendingPickSlot>(proofPendingPickSlotProperties, { additionalProperties: s.json() });

export const proofPendingPickSlotSchema: Schema<ProofPendingPickSlot> = s.lazySchema(() =>
  s.object<ProofPendingPickSlot>(
    {
      ...proofPendingPickSlotProperties,
      pickRank: s.int().check(s.gte(1), s.lte(30)),
      pickId: s.string().check(s.pattern("^[1-9][0-9]*$")),
      supersedesPickId: s.nullable(s.string().check(s.pattern("^[1-9][0-9]*$"))),
    },
    { additionalProperties: s.json() },
  ),
);
