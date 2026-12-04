import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { largeTradesInsertedDataSchema, type LargeTradesInsertedData } from "./large-trades-inserted-data.js";

export type WhaleTradesInsertedRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "whale_trades_inserted" */
  type?: "whale_trades_inserted";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /**
   * `large_trades_inserted` data (Pro and Max): new large trades were ingested. It carries a count
   * and no trade; subscribe to `large_trade_inserted_v2` for the trade itself. The deprecated
   * spelling `whale_trades_inserted` delivers the same object until its sunset on 2027-02-01
   * (#29352).
   */
  data: LargeTradesInsertedData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const whaleTradesInsertedRequestSchema: Schema<WhaleTradesInsertedRequest> =
  s.object<WhaleTradesInsertedRequest>(
    {
      id: s.string(),
      type: s.defaulted(s.literal("whale_trades_inserted"), "whale_trades_inserted"),
      createdAt: s.dateTime(),
      data: largeTradesInsertedDataSchema,
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
