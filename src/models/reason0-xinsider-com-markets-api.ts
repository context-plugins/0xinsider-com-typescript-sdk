import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Recorded producer cause. holder_scan_incomplete is retired and no longer emitted: the one-page
 * holder read is an intentional bound, disclosed by each row's holder_scan_complete and by
 * coverage.incomplete_holder_markets, and it does not degrade a generation. directional_unavailable
 * can accompany an emitted wider_holder row; live_source_stale means provider live evidence
 * exceeded its freshness bound. Other values identify reconciliation, applicable board-source or
 * terminal failure evidence.
 */
export const Reason0XinsiderComMarketsApi = {
  HolderScanIncomplete: "holder_scan_incomplete",
  LiveSourceStale: "live_source_stale",
  DirectionalUnavailable: "directional_unavailable",
  FunnelUnreconciled: "funnel_unreconciled",
  BoardLiveUnavailable: "board_live_unavailable",
  BoardUpcomingUnavailable: "board_upcoming_unavailable",
  ProviderUnavailable: "provider_unavailable",
  HolderDeadlineUnavailable: "holder_deadline_unavailable",
  HolderComputationUnavailable: "holder_computation_unavailable",
  MissingStoredMarket: "missing_stored_market",
  PriceUnavailable: "price_unavailable",
  InPlayStaleObserved: "in_play_stale_observed",
  InPlayDirectionalUnavailable: "in_play_directional_unavailable",
  InternalUnclassified: "internal_unclassified",
  BoardSourceUnavailable: "board_source_unavailable",
  BoardDeadlineUnavailable: "board_deadline_unavailable",
} as const;
export type Reason0XinsiderComMarketsApi =
  | (typeof Reason0XinsiderComMarketsApi)[keyof typeof Reason0XinsiderComMarketsApi]
  | (string & {});

export const reason0XinsiderComMarketsApiSchema: EnumSchema<Reason0XinsiderComMarketsApi> =
  s.enumOf<Reason0XinsiderComMarketsApi>(Reason0XinsiderComMarketsApi);
