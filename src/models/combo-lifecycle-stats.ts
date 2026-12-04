import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComboLifecycleStats = {
  splits: number;
  merges: number;
  redeems: number;
  compresses: number;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  splitUsdc: string;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  mergeUsdc: string;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  redeemedShares: string;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  redeemedUsdc: string;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  compressedUsdc: string;
  lastEventAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const comboLifecycleStatsSchema: Schema<ComboLifecycleStats> = s.object<ComboLifecycleStats>(
  {
    splits: s.int(),
    merges: s.int(),
    redeems: s.int(),
    compresses: s.int(),
    splitUsdc: s.string(),
    mergeUsdc: s.string(),
    redeemedShares: s.string(),
    redeemedUsdc: s.string(),
    compressedUsdc: s.string(),
    lastEventAt: s.dateTime(),
    _keysMap: {
      splitUsdc: "split_usdc",
      mergeUsdc: "merge_usdc",
      redeemedShares: "redeemed_shares",
      redeemedUsdc: "redeemed_usdc",
      compressedUsdc: "compressed_usdc",
      lastEventAt: "last_event_at",
    },
  },
  { additionalProperties: s.json() },
);
