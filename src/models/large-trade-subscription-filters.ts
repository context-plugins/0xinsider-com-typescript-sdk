import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  minGrade0XinsiderComWebhooksApiSchema,
  type MinGrade0XinsiderComWebhooksApi,
} from "./min-grade0-xinsider-com-webhooks-api.js";

/**
 * All present fields narrow large_trade_inserted_v2 delivery. Grade is observed at publication;
 * ungraded trades do not match min_grade. An empty object matches every large trade.
 */
export type LargeTradeSubscriptionFilters = {
  /** Raw provider condition ID or mkt_-prefixed market ID. */
  conditionId?: string;
  /** Polymarket wallet address; matching is case-insensitive. */
  wallet?: string;
  /** S is best; ungraded trades do not match. */
  minGrade?: MinGrade0XinsiderComWebhooksApi;
  /** Positive USD notional as an exact decimal string. */
  minSizeUsd?: string;
};

const largeTradeSubscriptionFiltersProperties: s.Shape<LargeTradeSubscriptionFilters> = {
  conditionId: s.optional(s.string()),
  wallet: s.optional(s.string()),
  minGrade: s.optional(s.lazy(() => minGrade0XinsiderComWebhooksApiSchema)),
  minSizeUsd: s.optional(s.string()),
  _keysMap: {
    conditionId: "condition_id",
    minGrade: "min_grade",
    minSizeUsd: "min_size_usd",
  },
};

export const largeTradeSubscriptionFiltersInternalSchema: Schema<LargeTradeSubscriptionFilters> =
  s.object<LargeTradeSubscriptionFilters>(largeTradeSubscriptionFiltersProperties);

export const largeTradeSubscriptionFiltersSchema: Schema<LargeTradeSubscriptionFilters> = s.lazySchema(() =>
  s.object<LargeTradeSubscriptionFilters>({
    ...largeTradeSubscriptionFiltersProperties,
    wallet: s.optional(s.string().check(s.pattern("^0x[a-fA-F0-9]{40}$"))),
    minSizeUsd: s.optional(s.string().check(s.pattern("^[0-9]+(\\.[0-9]{1,6})?$"))),
  }),
);
