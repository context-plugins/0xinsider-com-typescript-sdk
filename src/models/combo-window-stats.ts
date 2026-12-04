import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComboWindowStats = {
  fills: number;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  volumeUsdc: string;
  distinctTraders: number;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  largestFillUsdc: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const comboWindowStatsSchema: Schema<ComboWindowStats> = s.object<ComboWindowStats>(
  {
    fills: s.int(),
    volumeUsdc: s.string(),
    distinctTraders: s.int(),
    largestFillUsdc: s.string(),
    _keysMap: {
      volumeUsdc: "volume_usdc",
      distinctTraders: "distinct_traders",
      largestFillUsdc: "largest_fill_usdc",
    },
  },
  { additionalProperties: s.json() },
);
