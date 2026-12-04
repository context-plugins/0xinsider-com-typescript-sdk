import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { traderPnlSchema, type TraderPnl } from "./trader-pnl.js";

export type ApiV1TraderPnlResponse = {
  /** @default "trader_pnl" */
  object?: "trader_pnl";
  /**
   * A trader's sports and esports daily P&L object. `id`, `freshness_at`, `series_status` and
   * `realized` are always present. The five sections -- `entries`, `stats`, `monthly`,
   * `year_totals`, `drawdown` -- are present unless the request's `sections` parameter excluded
   * them, so a request that sends no `sections` always carries all five. An excluded section is
   * absent from the object, never null and never an empty array. While `series_status` is `pending`
   * the sections are empty and never mean zero.
   */
  data: TraderPnl;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1TraderPnlResponseProperties: s.Shape<ApiV1TraderPnlResponse> = {
  object: s.defaulted(s.literal("trader_pnl"), "trader_pnl"),
  data: traderPnlSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1TraderPnlResponseInternalSchema: Schema<ApiV1TraderPnlResponse> =
  s.object<ApiV1TraderPnlResponse>(apiV1TraderPnlResponseProperties, { additionalProperties: s.json() });

export const apiV1TraderPnlResponseSchema: Schema<ApiV1TraderPnlResponse> = s.lazySchema(() =>
  s.object<ApiV1TraderPnlResponse>(
    {
      ...apiV1TraderPnlResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
