import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type ComboLegMarket = {
  /** Source of the leg facts. */
  source: Source;
  /** Full binary CTF condition ID for this leg. */
  conditionId: string;
  title: string | null;
  slug: string | null;
  eventSlug: string | null;
  /** Provider-resolved URL including the referral tag. */
  polymarketUrl?: string;
  outcomeLabel: string | null;
  image: string | null;
  category: string | null;
  /** Provider outcome index; negative sentinels describe void or unresolved states. */
  winningOutcome: number | null;
  resolvedAt: Date | null;
  /** A closed market may still have no terminal outcome. */
  marketClosed: boolean | null;
  /** Stored daily price for this leg outcome token; not a live quote. */
  pickPriceDaily: number | null;
  /** Observation time of the stored daily price. */
  pickPriceAsOf: Date | null;
  /** Whole days since the stored daily bucket. */
  pickPriceAgeDays: number | null;
  /** Unmodified provider leg status when available. */
  providerLegStatus: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const comboLegMarketProperties: s.Shape<ComboLegMarket> = {
  source: sourceSchema,
  conditionId: s.string(),
  title: s.nullable(s.string()),
  slug: s.nullable(s.string()),
  eventSlug: s.nullable(s.string()),
  polymarketUrl: s.optional(s.string()),
  outcomeLabel: s.nullable(s.string()),
  image: s.nullable(s.string()),
  category: s.nullable(s.string()),
  winningOutcome: s.nullable(s.int()),
  resolvedAt: s.nullable(s.dateTime()),
  marketClosed: s.nullable(s.boolean()),
  pickPriceDaily: s.nullable(s.float64()),
  pickPriceAsOf: s.nullable(s.dateTime()),
  pickPriceAgeDays: s.nullable(s.int()),
  providerLegStatus: s.nullable(s.string()),
  _keysMap: {
    conditionId: "condition_id",
    eventSlug: "event_slug",
    polymarketUrl: "polymarket_url",
    outcomeLabel: "outcome_label",
    winningOutcome: "winning_outcome",
    resolvedAt: "resolved_at",
    marketClosed: "market_closed",
    pickPriceDaily: "pick_price_daily",
    pickPriceAsOf: "pick_price_as_of",
    pickPriceAgeDays: "pick_price_age_days",
    providerLegStatus: "provider_leg_status",
  },
};

export const comboLegMarketInternalSchema: Schema<ComboLegMarket> = s.object<ComboLegMarket>(
  comboLegMarketProperties,
  { additionalProperties: s.json() },
);

export const comboLegMarketSchema: Schema<ComboLegMarket> = s.lazySchema(() =>
  s.object<ComboLegMarket>(
    {
      ...comboLegMarketProperties,
      polymarketUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
