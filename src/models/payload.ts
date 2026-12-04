import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * What the event announces. Every field is present on every event; a field added later is additive,
 * so a client tolerates keys it does not know.
 */
export type Payload = {
  /**
   * Whale trades this event announces. One event is minted per stored whale trade, so this is 1.
   */
  count: number;
  /**
   * The raw whale_alerts.id of the trade, the same number as sequence. GET
   * /api/v1/whale-trades/{id} accepts it and returns the trade with its wallet, grade, size, price
   * and market.
   */
  whaleAlertId: number;
  /** The Polymarket condition id of the market the trade was in. */
  conditionId: string;
  /**
   * 0xinsider's numeric id for the wallet's trader row. It is not the trd_ id, which is derived
   * from the address; read the address and grade from the whale trade.
   */
  traderId: number;
  /** Provider discriminator. Polymarket only. @default "polymarket" */
  platform?: "polymarket";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payloadProperties: s.Shape<Payload> = {
  count: s.int(),
  whaleAlertId: s.int(),
  conditionId: s.string(),
  traderId: s.int(),
  platform: s.defaulted(s.literal("polymarket"), "polymarket"),
  _keysMap: {
    whaleAlertId: "whale_alert_id",
    conditionId: "condition_id",
    traderId: "trader_id",
  },
};

export const payloadInternalSchema: Schema<Payload> = s.object<Payload>(payloadProperties, {
  additionalProperties: s.json(),
});

export const payloadSchema: Schema<Payload> = s.lazySchema(() =>
  s.object<Payload>(
    {
      ...payloadProperties,
      count: s.int().check(s.gte(1)),
      whaleAlertId: s.int().check(s.gte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
