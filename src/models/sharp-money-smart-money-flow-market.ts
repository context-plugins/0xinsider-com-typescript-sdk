import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";

/**
 * Sharp-money flow aggregate for the market (canonical; smart_money is a deprecated byte-identical
 * alias).
 */
export type SharpMoneySmartMoneyFlowMarket = {
  netFlowUsd: number;
  direction: Direction;
  /**
   * The Polymarket CLOB token id (ERC1155 asset id, decimal string) for the net-flow direction
   * outcome; null when unavailable (e.g. unsynced markets).
   */
  tokenId: string | null;
  /**
   * Canonical key since #16304 (Polymarket's noun is large trade); whale_trade_count is its
   * deprecated spelling, emitted beside it with the same value until its sunset on 2027-02-01
   * (#29352).
   */
  largeTradeCount: number;
  /**
   * Deprecated spelling of large_trade_count, emitted beside it with the same value. Sunset
   * 2027-02-01 (#29352): removed from V1 on that date; read large_trade_count.
   *
   * @deprecated
   */
  whaleTradeCount: number;
  buyVolumeUsd: number;
  sellVolumeUsd: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sharpMoneySmartMoneyFlowMarketSchema: Schema<SharpMoneySmartMoneyFlowMarket> =
  s.object<SharpMoneySmartMoneyFlowMarket>(
    {
      netFlowUsd: s.float64(),
      direction: directionSchema,
      tokenId: s.nullable(s.string()),
      largeTradeCount: s.int(),
      whaleTradeCount: s.int(),
      buyVolumeUsd: s.float64(),
      sellVolumeUsd: s.float64(),
      _keysMap: {
        netFlowUsd: "net_flow_usd",
        tokenId: "token_id",
        largeTradeCount: "large_trade_count",
        whaleTradeCount: "whale_trade_count",
        buyVolumeUsd: "buy_volume_usd",
        sellVolumeUsd: "sell_volume_usd",
      },
    },
    { additionalProperties: s.json() },
  );
