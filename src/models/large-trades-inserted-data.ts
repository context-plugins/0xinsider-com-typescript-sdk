import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * `large_trades_inserted` data (Pro and Max): new large trades were ingested. It carries a count
 * and no trade; subscribe to `large_trade_inserted_v2` for the trade itself. The deprecated
 * spelling `whale_trades_inserted` delivers the same object until its sunset on 2027-02-01
 * (#29352).
 */
export type LargeTradesInsertedData = {
  /** Large trades the producing batch admitted. */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const largeTradesInsertedDataSchema: Schema<LargeTradesInsertedData> =
  s.object<LargeTradesInsertedData>(
    {
      count: s.int(),
    },
    { additionalProperties: s.json() },
  );
