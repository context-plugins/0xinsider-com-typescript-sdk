import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  largeTradeInsertedV2DataSchema,
  type LargeTradeInsertedV2Data,
} from "./large-trade-inserted-v2-data.js";

export type LargeTradeInsertedV2Request = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "large_trade_inserted_v2" */
  type?: "large_trade_inserted_v2";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /**
   * `large_trade_inserted_v2` data (Pro and Max): one large trade, with the trade itself. The three
   * amounts are decimal strings that keep the stored precision: parse them with a decimal library
   * when the exact value matters. The endpoint's `trade_filters` decide which trades it receives.
   */
  data: LargeTradeInsertedV2Data;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const largeTradeInsertedV2RequestSchema: Schema<LargeTradeInsertedV2Request> =
  s.object<LargeTradeInsertedV2Request>(
    {
      id: s.string(),
      type: s.defaulted(s.literal("large_trade_inserted_v2"), "large_trade_inserted_v2"),
      createdAt: s.dateTime(),
      data: largeTradeInsertedV2DataSchema,
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
