import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PlatformCapabilities = {
  /**
   * Every capability the API serves reports supported. The field names a per-capability status so a
   * client can branch on coverage; no other value is emitted.
   *
   * @default "supported"
   */
  grade?: "supported";
  /**
   * Every capability the API serves reports supported. The field names a per-capability status so a
   * client can branch on coverage; no other value is emitted.
   *
   * @default "supported"
   */
  pnl?: "supported";
  /**
   * Every capability the API serves reports supported. The field names a per-capability status so a
   * client can branch on coverage; no other value is emitted.
   *
   * @default "supported"
   */
  strategy?: "supported";
  /**
   * Every capability the API serves reports supported. The field names a per-capability status so a
   * client can branch on coverage; no other value is emitted.
   *
   * @default "supported"
   */
  timeline?: "supported";
  /**
   * The large-trade feed. Canonical key since #16304; whale_signal is its deprecated spelling,
   * emitted beside it with the same value until its sunset on 2027-02-01 (#29352).
   *
   * @default "supported"
   */
  largeTrades?: "supported";
  /**
   * Deprecated spelling of large_trades, emitted beside it with the same value. Sunset 2027-02-01
   * (#29352): removed from V1 on that date; read large_trades.
   *
   * @default "supported"
   */
  whaleSignal?: "supported";
  /**
   * Every capability the API serves reports supported. The field names a per-capability status so a
   * client can branch on coverage; no other value is emitted.
   *
   * @default "supported"
   */
  suspiciousTrades?: "supported";
  /**
   * Deprecated spelling of suspicious_trades, emitted beside it with the same value. Sunset
   * 2027-02-01 (#29352): removed from V1 on that date; read suspicious_trades.
   *
   * @default "supported"
   */
  insiderRadar?: "supported";
  /**
   * Every capability the API serves reports supported. The field names a per-capability status so a
   * client can branch on coverage; no other value is emitted.
   *
   * @default "supported"
   */
  marketSnapshot?: "supported";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const platformCapabilitiesSchema: Schema<PlatformCapabilities> = s.object<PlatformCapabilities>(
  {
    grade: s.defaulted(s.literal("supported"), "supported"),
    pnl: s.defaulted(s.literal("supported"), "supported"),
    strategy: s.defaulted(s.literal("supported"), "supported"),
    timeline: s.defaulted(s.literal("supported"), "supported"),
    largeTrades: s.defaulted(s.literal("supported"), "supported"),
    whaleSignal: s.defaulted(s.literal("supported"), "supported"),
    suspiciousTrades: s.defaulted(s.literal("supported"), "supported"),
    insiderRadar: s.defaulted(s.literal("supported"), "supported"),
    marketSnapshot: s.defaulted(s.literal("supported"), "supported"),
    _keysMap: {
      largeTrades: "large_trades",
      whaleSignal: "whale_signal",
      suspiciousTrades: "suspicious_trades",
      insiderRadar: "insider_radar",
      marketSnapshot: "market_snapshot",
    },
  },
  { additionalProperties: s.json() },
);
