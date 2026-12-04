import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * `trader_synced` data: a tracked wallet finished a sync pass and has a fresh grade. The deprecated
 * spelling `whale_trader_synced` delivers the same object until its sunset on 2027-02-01 (#29352).
 */
export type TraderSyncedData = {
  /** 0xinsider's numeric id for the wallet. */
  traderId: number;
  /** Proxy wallet address. */
  wallet: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderSyncedDataSchema: Schema<TraderSyncedData> = s.object<TraderSyncedData>(
  {
    traderId: s.int(),
    wallet: s.string(),
    _keysMap: {
      traderId: "trader_id",
    },
  },
  { additionalProperties: s.json() },
);
