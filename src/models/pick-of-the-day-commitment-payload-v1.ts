import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pickOutcomeIndexSchema, type PickOutcomeIndex } from "./pick-outcome-index.js";

/**
 * The frozen identity of the pick, exactly as the hash was taken over it. Served byte for byte as
 * it was hashed -- keys sorted by UTF-8 byte value, no insignificant whitespace -- so a verifier
 * concatenates and hashes with nothing to reconstruct. Property order below is the wire order. The
 * outcome is deliberately NOT part of it: surviving a corrected outcome unchanged is the case the
 * commitment exists for. Worked example:
 * {"backed_price":"0.545000","condition_id":"0xabc","kickoff":"2026-09-20T23:05:00Z","pick_date":"2026-09-20","pick_outcome_index":1,"pick_outcome_label":"Lakers","pick_rank":1,"platform":"polymarket"}
 * with the nonce 000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f hashes to
 * 44d18fa5e2aa3a2bf3c971dcc9317c8ccbdfd5480a4773b6d8ffd5fbeeea84dc.
 */
export type PickOfTheDayCommitmentPayloadV1 = {
  /**
   * Frozen pre-game price of the backed side, 0..1, as the plain decimal text of the stored NUMERIC
   * at full stored precision, trailing zeros included. A string, never a number: a float round-trip
   * would change the bytes and break the hash. Deliberately not normalized -- 0.545000 stays
   * "0.545000".
   */
  backedPrice: string;
  /** Provider condition id of the backed market. */
  conditionId: string;
  /**
   * Frozen provider kickoff, whole seconds, UTC, literal Z. Fixed precision, never a
   * shortest-lossless rendering.
   */
  kickoff: Date;
  /** ET product day (YYYY-MM-DD). */
  pickDate: string;
  /** Index of the backed outcome within the market. */
  pickOutcomeIndex: PickOutcomeIndex;
  /** Frozen display label of the backed outcome. */
  pickOutcomeLabel: string;
  /** 1-based daily slot. */
  pickRank: number;
  /** Provider platform. Always polymarket. @default "polymarket" */
  platform?: "polymarket";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pickOfTheDayCommitmentPayloadV1Schema: Schema<PickOfTheDayCommitmentPayloadV1> =
  s.object<PickOfTheDayCommitmentPayloadV1>(
    {
      backedPrice: s.string(),
      conditionId: s.string(),
      kickoff: s.dateTime(),
      pickDate: s.dateOnly(),
      pickOutcomeIndex: pickOutcomeIndexSchema,
      pickOutcomeLabel: s.string(),
      pickRank: s.int(),
      platform: s.defaulted(s.literal("polymarket"), "polymarket"),
      _keysMap: {
        backedPrice: "backed_price",
        conditionId: "condition_id",
        pickDate: "pick_date",
        pickOutcomeIndex: "pick_outcome_index",
        pickOutcomeLabel: "pick_outcome_label",
        pickRank: "pick_rank",
      },
    },
    { additionalProperties: s.json() },
  );
