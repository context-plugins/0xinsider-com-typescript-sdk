import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  grade0XinsiderComWebhooksApiSchema,
  type Grade0XinsiderComWebhooksApi,
} from "./grade0-xinsider-com-webhooks-api.js";
import { sideSchema, type Side } from "./side.js";

/**
 * `large_trade_inserted_v2` data (Pro and Max): one large trade, with the trade itself. The three
 * amounts are decimal strings that keep the stored precision: parse them with a decimal library
 * when the exact value matters. The endpoint's `trade_filters` decide which trades it receives.
 */
export type LargeTradeInsertedV2Data = {
  /**
   * Stable identity of this trade's event. It equals the envelope `id`, and the `id` of the same
   * event on `GET /api/v1/events/feed/since`.
   */
  eventId: string;
  /** Numeric id of the trade. `GET /api/v1/large-trades/{id}` accepts it. */
  whaleAlertId: number;
  /** Polymarket condition id of the market. */
  conditionId: string;
  /** 0xinsider's numeric id for the wallet. */
  traderId: number;
  /** Address of the wallet that made the trade. */
  wallet: string;
  /** The wallet's grade when the event was published; `null` when it has none. */
  grade: Grade0XinsiderComWebhooksApi | null;
  /** USD notional of the trade; decimal string. */
  sizeUsd: string;
  /** Shares traded; decimal string. */
  shares: string;
  /** Price paid per share; decimal string. */
  price: string;
  side: Side;
  /** Polymarket's index of the outcome traded. */
  outcomeIndex: number;
  /** When the trade filled on Polymarket. The envelope's `created_at` is this instant. */
  tradedAt: Date;
  /** @default "polymarket" */
  platform?: "polymarket";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const largeTradeInsertedV2DataSchema: Schema<LargeTradeInsertedV2Data> =
  s.object<LargeTradeInsertedV2Data>(
    {
      eventId: s.string(),
      whaleAlertId: s.int(),
      conditionId: s.string(),
      traderId: s.int(),
      wallet: s.string(),
      grade: s.nullable(s.lazy(() => grade0XinsiderComWebhooksApiSchema)),
      sizeUsd: s.string(),
      shares: s.string(),
      price: s.string(),
      side: sideSchema,
      outcomeIndex: s.int(),
      tradedAt: s.dateTime(),
      platform: s.defaulted(s.literal("polymarket"), "polymarket"),
      _keysMap: {
        eventId: "event_id",
        whaleAlertId: "whale_alert_id",
        conditionId: "condition_id",
        traderId: "trader_id",
        sizeUsd: "size_usd",
        outcomeIndex: "outcome_index",
        tradedAt: "traded_at",
      },
    },
    { additionalProperties: s.json() },
  );
