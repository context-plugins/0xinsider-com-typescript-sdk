import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastFillActionSchema, type LastFillAction } from "./last-fill-action.js";

export type ComboTotals = {
  fills: number;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  volumeUsdc: string;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  largestFillUsdc: string;
  firstFillAt: Date;
  lastFillAt: Date;
  /** Last taker execution normalized to YES; not a current quote. */
  lastFillPriceYes: string | null;
  lastFillOutcomeIndex: number;
  lastFillAction: LastFillAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const comboTotalsSchema: Schema<ComboTotals> = s.object<ComboTotals>(
  {
    fills: s.int(),
    volumeUsdc: s.string(),
    largestFillUsdc: s.string(),
    firstFillAt: s.dateTime(),
    lastFillAt: s.dateTime(),
    lastFillPriceYes: s.nullable(s.string()),
    lastFillOutcomeIndex: s.int(),
    lastFillAction: lastFillActionSchema,
    _keysMap: {
      volumeUsdc: "volume_usdc",
      largestFillUsdc: "largest_fill_usdc",
      firstFillAt: "first_fill_at",
      lastFillAt: "last_fill_at",
      lastFillPriceYes: "last_fill_price_yes",
      lastFillOutcomeIndex: "last_fill_outcome_index",
      lastFillAction: "last_fill_action",
    },
  },
  { additionalProperties: s.json() },
);
