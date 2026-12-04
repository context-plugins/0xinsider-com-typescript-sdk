import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { drawdownSchema, type Drawdown } from "./drawdown.js";
import { entryModelSchema, type EntryModel } from "./entry-model.js";
import { monthlySchema, type Monthly } from "./monthly.js";
import { realizedSchema, type Realized } from "./realized.js";
import { seriesStatusSchema, type SeriesStatus } from "./series-status.js";
import { statsTraderPnlSchema, type StatsTraderPnl } from "./stats-trader-pnl.js";
import {
  view0XinsiderComTradersApiSchema,
  type View0XinsiderComTradersApi,
} from "./view0-xinsider-com-traders-api.js";
import { yearTotalSchema, type YearTotal } from "./year-total.js";

/**
 * A trader's sports and esports daily P&L object. `id`, `freshness_at`, `series_status` and
 * `realized` are always present. The five sections -- `entries`, `stats`, `monthly`, `year_totals`,
 * `drawdown` -- are present unless the request's `sections` parameter excluded them, so a request
 * that sends no `sections` always carries all five. An excluded section is absent from the object,
 * never null and never an empty array. While `series_status` is `pending` the sections are empty
 * and never mean zero.
 */
export type TraderPnl = {
  /** Prefixed trader ID (`trd_...`). */
  id: string;
  /**
   * Representation parameters applied to this body. Present only when the request sent `from`, `to`
   * or `sections`; omitted otherwise, which is what keeps a no-parameter response identical to the
   * one this route served before the parameters existed.
   */
  view?: View0XinsiderComTradersApi;
  /**
   * RFC3339 served-freshness clock: when the wallet's sports and esports record, which this series
   * is read from, was last computed, or, for a wallet that traded no sports or esports market
   * (#30589, #30657) or trades only combos (#30637) and so has no record, its last completed sync;
   * null while series_status is pending. Always present, so read it as a value that can be null
   * rather than a key that can be missing.
   */
  freshnessAt: Date | null;
  /**
   * `ready` when the series is served; an empty one is a wallet with no sports or esports day, or
   * one that traded no sports or esports market (#30589, #30657) or trades only combos (#30637).
   * `pending` when the wallet's sports and esports record does not carry the daily series yet:
   * every section is empty, realized is null, and the empty sections never mean zero. Retry later.
   */
  seriesStatus: SeriesStatus;
  /**
   * How the daily series adds up to the wallet's Sports P&L, full precision: dated_pnl +
   * undated_pnl = realized_pnl. null while series_status is pending, and for a wallet that traded
   * no sports or esports market or trades only combos, which has no record (#30589, #30657,
   * #30637).
   */
  realized: Realized | null;
  /**
   * Sports and esports daily P&L series (oldest-first): one point for each UTC day with realized
   * P&L or sports and esports volume. Present unless the request's `sections` excluded it, and
   * clipped to `from`/`to` when either is set. cumulative_profit and total_pnl are the running sum
   * of daily_change from the start of the history, so a clipped slice keeps the same economic
   * meaning; view.anchor carries the point before the window.
   */
  entries?: EntryModel[];
  /**
   * Pre-derived period stats. Present unless the request's `sections` excluded it. Always the
   * published all/90d/30d/7d windows over the full stored history; `from`/`to` never recompute them
   * over the request's range.
   */
  stats?: StatsTraderPnl;
  /**
   * Per-month P&L aggregation. Present unless the request's `sections` excluded it. Whole months
   * over the full stored history, never clipped to `from`/`to`, so a month is never a partial
   * month.
   */
  monthly?: Monthly[];
  /**
   * Per-year P&L totals (ascending by year). Present unless the request's `sections` excluded it.
   * Whole years over the full stored history, never clipped to `from`/`to`.
   */
  yearTotals?: YearTotal[];
  /**
   * Underwater (drawdown) series. Present unless the request's `sections` excluded it, and clipped
   * to `from`/`to` when either is set. The running peak behind each point is the full-history peak,
   * so a clipped slice is not rebased; view.anchor.drawdown carries the value at the point before
   * the window.
   */
  drawdown?: Drawdown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderPnlSchema: Schema<TraderPnl> = s.object<TraderPnl>(
  {
    id: s.string(),
    view: s.optional(s.lazy(() => view0XinsiderComTradersApiSchema)),
    freshnessAt: s.nullable(s.dateTime()),
    seriesStatus: seriesStatusSchema,
    realized: s.nullable(s.lazy(() => realizedSchema)),
    entries: s.optional(s.array(s.lazy(() => entryModelSchema))),
    stats: s.optional(s.lazy(() => statsTraderPnlSchema)),
    monthly: s.optional(s.array(s.lazy(() => monthlySchema))),
    yearTotals: s.optional(s.array(s.lazy(() => yearTotalSchema))),
    drawdown: s.optional(s.array(s.lazy(() => drawdownSchema))),
    _keysMap: {
      freshnessAt: "freshness_at",
      seriesStatus: "series_status",
      yearTotals: "year_totals",
    },
  },
  { additionalProperties: s.json() },
);
