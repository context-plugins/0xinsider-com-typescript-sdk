import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";
import { topPositionSchema, type TopPosition } from "./top-position.js";

/**
 * Deprecated alias of sharp_money; byte-identical. Sunset 2027-02-01 (#29352): removed from V1 on
 * that date; read sharp_money.
 */
export type SmartMoney = {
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
  topPositions: TopPosition[];
  /**
   * Age of the oldest stored position snapshot behind top_positions: the minimum wallet sync clock
   * over the positions this body publishes. The roster is a stored read rather than a live one, and
   * graded wallets sit on different sync tiers, so this names how current the whole roster is; the
   * response is no fresher than this timestamp. Null when the roster is empty or no published
   * position carries a sync clock. It does not date net_flow_usd, the volumes or the trade counts,
   * which come from large-trade event times.
   */
  oldestSnapshotAsOf: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smartMoneySchema: Schema<SmartMoney> = s.object<SmartMoney>(
  {
    netFlowUsd: s.float64(),
    direction: directionSchema,
    tokenId: s.nullable(s.string()),
    largeTradeCount: s.int(),
    whaleTradeCount: s.int(),
    buyVolumeUsd: s.float64(),
    sellVolumeUsd: s.float64(),
    topPositions: s.array(s.lazy(() => topPositionSchema)),
    oldestSnapshotAsOf: s.nullable(s.dateTime()),
    _keysMap: {
      netFlowUsd: "net_flow_usd",
      tokenId: "token_id",
      largeTradeCount: "large_trade_count",
      whaleTradeCount: "whale_trade_count",
      buyVolumeUsd: "buy_volume_usd",
      sellVolumeUsd: "sell_volume_usd",
      topPositions: "top_positions",
      oldestSnapshotAsOf: "oldest_snapshot_as_of",
    },
  },
  { additionalProperties: s.json() },
);
