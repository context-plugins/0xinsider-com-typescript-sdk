import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TopLargeTrade = {
  /** Provider outcome label for the traded side. */
  outcome: string | null;
  /** Trade direction (BUY or SELL), not the outcome side. */
  side: string | null;
  /** Market title. */
  title: string | null;
  /** Trade size in USD. */
  size: number | null;
  /** Trade price in provider [0, 1] units. */
  price: number | null;
  /**
   * The Polymarket CLOB token id (ERC1155 asset id, decimal string) for the traded outcome; null
   * when unavailable (e.g. unsynced markets).
   */
  tokenId: string | null;
  /** Whale trade id. */
  id: number | null;
  /** Trade timestamp (UTC). */
  tradeTime: Date | null;
  /** Provider market category. */
  marketCategory: string | null;
  /** Always polymarket, or null when the row carries no stored value. @default "polymarket" */
  platform?: "polymarket";
  /** Trader display name, when known. */
  name: string | null;
  /** Trader pseudonym, when no display name is known. */
  pseudonym: string | null;
  /** Trader grade (S-F) at snapshot time. */
  traderGrade: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topLargeTradeSchema: Schema<TopLargeTrade> = s.object<TopLargeTrade>(
  {
    outcome: s.nullable(s.string()),
    side: s.nullable(s.string()),
    title: s.nullable(s.string()),
    size: s.nullable(s.float64()),
    price: s.nullable(s.float64()),
    tokenId: s.nullable(s.string()),
    id: s.nullable(s.int()),
    tradeTime: s.nullable(s.dateTime()),
    marketCategory: s.nullable(s.string()),
    platform: s.defaulted(s.literal("polymarket"), "polymarket"),
    name: s.nullable(s.string()),
    pseudonym: s.nullable(s.string()),
    traderGrade: s.nullable(s.string()),
    _keysMap: {
      tokenId: "token_id",
      tradeTime: "trade_time",
      marketCategory: "market_category",
      traderGrade: "trader_grade",
    },
  },
  { additionalProperties: s.json() },
);
