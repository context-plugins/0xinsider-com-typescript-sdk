import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Liquidity = {
  source: string;
  /**
   * Polymarket's traded-volume figure for the market, as last stored: cumulative taker volume in
   * shares, each counted at its $1 settlement value, not the cash that changed hands (100 shares
   * bought at $0.40 add 100, not 40). It can lag Polymarket's current figure. The name ends in _usd
   * because Polymarket prints this figure with a dollar sign; it is a share count. Null when
   * unavailable.
   */
  volumeUsd: number | null;
  liquidityUsd: number | null;
  /**
   * Polymarket's taker volume over the 24 hours before volume_24h_as_of, in shares, each counted at
   * its $1 settlement value, not the cash that changed hands (100 shares bought at $0.40 add 100,
   * not 40). The name ends in _usd because Polymarket prints volume with a dollar sign; it is a
   * share count. Null when Polymarket does not report one: it omits the figure on closed markets
   * and on open markets with no trades in the last 24 hours.
   */
  volume24HUsd: number | null;
  /**
   * When 0xinsider read volume_24h_usd from Polymarket; the figure covers the 24 hours before this
   * time. Null exactly when volume_24h_usd is null.
   */
  volume24HAsOf: Date | null;
  /** Always null. Polymarket snapshot prices come from outcome top-of-book midpoints. */
  lastPrice: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liquiditySchema: Schema<Liquidity> = s.object<Liquidity>(
  {
    source: s.string(),
    volumeUsd: s.nullable(s.float64()),
    liquidityUsd: s.nullable(s.float64()),
    volume24HUsd: s.nullable(s.float64()),
    volume24HAsOf: s.nullable(s.dateTime()),
    lastPrice: s.nullable(s.float64()),
    _keysMap: {
      volumeUsd: "volume_usd",
      liquidityUsd: "liquidity_usd",
      volume24HUsd: "volume_24h_usd",
      volume24HAsOf: "volume_24h_as_of",
      lastPrice: "last_price",
    },
  },
  { additionalProperties: s.json() },
);
