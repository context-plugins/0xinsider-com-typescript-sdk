import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionSummarySchema, type PositionSummary } from "./position-summary.js";
import {
  trader0XinsiderComTradersApiInternalSchema,
  trader0XinsiderComTradersApiSchema,
  type Trader0XinsiderComTradersApi,
} from "./trader0-xinsider-com-traders-api.js";

export type TraderContext = {
  trader: Trader0XinsiderComTradersApi;
  /**
   * Aggregate position and P&L coverage for the trader, over its synced markets. Since 2026-10-27
   * (#29366) a wallet that holds a sports or esports market has only sports and esports markets
   * synced, so markets_synced, markets_resolved, markets_open, unrealized_mtm, cost_basis_locked
   * and the resolved win figures cover those markets; before, they covered every Polymarket market.
   * A wallet with no sports or esports market can still carry older markets of other categories
   * until they are deleted. markets_total, total_realized_pnl and synced_realized_pnl still cover
   * every Polymarket market of the wallet. Omitted entirely (key absent, never null) when the
   * trader is not in the local database or native net economics is unavailable. Realized fields
   * remain numbers when present, including a genuine zero.
   */
  positionSummary?: PositionSummary;
  /**
   * RFC3339 freshness of the OPEN-position-level data: when a position_summary is present this
   * mirrors its as_of byte-for-byte (latest /positions snapshot, else last completed sync) -- the
   * open-position freshness clock, since the snapshot advances only open positions; otherwise the
   * trader's last completed sync, even if an unserved position snapshot exists. Null when the
   * selected clock is unavailable; a missing breakdown does not establish position or accounting
   * freshness.
   */
  dataAsOf: Date | null;
  /**
   * Human-readable statement of the point-in-time snapshot semantics (data_as_of is the
   * open-position clock -- the latest /positions snapshot, else the last completed sync; the
   * snapshot advances only open positions, so resolved counts and win rate can include settled
   * markets recorded after the last full sync; native realized P&L follows its accounting snapshot
   * -- not a live feed; re-fetch for fresher data).
   */
  freshnessNote: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderContextProperties: s.Shape<TraderContext> = {
  trader: trader0XinsiderComTradersApiInternalSchema,
  positionSummary: s.optional(s.lazy(() => positionSummarySchema)),
  dataAsOf: s.nullable(s.dateTime()),
  freshnessNote: s.string(),
  _keysMap: {
    positionSummary: "position_summary",
    dataAsOf: "data_as_of",
    freshnessNote: "freshness_note",
  },
};

export const traderContextInternalSchema: Schema<TraderContext> = s.object<TraderContext>(
  traderContextProperties,
  { additionalProperties: s.json() },
);

export const traderContextSchema: Schema<TraderContext> = s.lazySchema(() =>
  s.object<TraderContext>(
    {
      ...traderContextProperties,
      trader: trader0XinsiderComTradersApiSchema,
    },
    { additionalProperties: s.json() },
  ),
);
