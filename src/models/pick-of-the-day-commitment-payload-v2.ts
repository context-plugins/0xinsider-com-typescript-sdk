import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pickOutcomeIndexSchema, type PickOutcomeIndex } from "./pick-outcome-index.js";

/**
 * Version 2 rank-free canonical payload: sorted nine keys, unchanged string escaping, exact decimal
 * text and whole-second UTC kickoff. pick_id is decimal text; version is JSON integer 2.
 */
export type PickOfTheDayCommitmentPayloadV2 = {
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
  /** Provider platform. Always polymarket. @default "polymarket" */
  platform?: "polymarket";
  /** Stable pick row identity as decimal text. Never use a quality rank as identity. */
  pickId: string;
  /** @default 2 */
  version?: 2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pickOfTheDayCommitmentPayloadV2Properties: s.Shape<PickOfTheDayCommitmentPayloadV2> = {
  backedPrice: s.string(),
  conditionId: s.string(),
  kickoff: s.dateTime(),
  pickDate: s.dateOnly(),
  pickOutcomeIndex: pickOutcomeIndexSchema,
  pickOutcomeLabel: s.string(),
  platform: s.defaulted(s.literal("polymarket"), "polymarket"),
  pickId: s.string(),
  version: s.defaulted(s.literal(2), 2),
  _keysMap: {
    backedPrice: "backed_price",
    conditionId: "condition_id",
    pickDate: "pick_date",
    pickOutcomeIndex: "pick_outcome_index",
    pickOutcomeLabel: "pick_outcome_label",
    pickId: "pick_id",
  },
};

export const pickOfTheDayCommitmentPayloadV2InternalSchema: Schema<PickOfTheDayCommitmentPayloadV2> =
  s.object<PickOfTheDayCommitmentPayloadV2>(pickOfTheDayCommitmentPayloadV2Properties, {
    additionalProperties: s.json(),
  });

export const pickOfTheDayCommitmentPayloadV2Schema: Schema<PickOfTheDayCommitmentPayloadV2> = s.lazySchema(
  () =>
    s.object<PickOfTheDayCommitmentPayloadV2>(
      {
        ...pickOfTheDayCommitmentPayloadV2Properties,
        pickId: s.string().check(s.pattern("^[1-9][0-9]*$")),
      },
      { additionalProperties: s.json() },
    ),
);
