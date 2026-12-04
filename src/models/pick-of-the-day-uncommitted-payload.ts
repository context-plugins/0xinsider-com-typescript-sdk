import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pickOutcomeIndexSchema, type PickOutcomeIndex } from "./pick-outcome-index.js";

/**
 * A settled uncommitted pick's market, side and price. The same eight fields as
 * PickOfTheDayCommitmentPayload, in the same key order, so a settled pick's side and price sit
 * under payload whatever the entry's state. It is NOT a commitment: no hash was taken over it
 * before the game, and it proves nothing about when the pick was made.
 */
export type PickOfTheDayUncommittedPayload = {
  /**
   * Frozen pre-game price of the backed side, 0..1, as the plain decimal text of the stored NUMERIC
   * at full stored precision, trailing zeros included -- rendered exactly as the commitment payload
   * renders it.
   */
  backedPrice: string;
  /** Provider condition id of the backed market. */
  conditionId: string;
  /**
   * Frozen provider kickoff, UTC, literal Z; null when no kickoff was frozen. Whole seconds render
   * exactly as the commitment payload does; a sub-second instant keeps its fraction rather than
   * being truncated, since nothing here is hashed.
   */
  kickoff: Date | null;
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

export const pickOfTheDayUncommittedPayloadSchema: Schema<PickOfTheDayUncommittedPayload> =
  s.object<PickOfTheDayUncommittedPayload>(
    {
      backedPrice: s.string(),
      conditionId: s.string(),
      kickoff: s.nullable(s.dateTime()),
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
