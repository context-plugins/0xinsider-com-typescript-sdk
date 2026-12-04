import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Why the market has no card: its terminal in this selection's funnel in the snapshot it left, and
 * while that terminal reports a read that did not finish (holder_deadline_unavailable,
 * provider_unavailable, holder_computation_unavailable, internal_unclassified), the terminal of
 * each later snapshot until one answers; an answered reason stays, except as view=signals starts or
 * stops listing the market. primary_slate_candidate: view=signals lists the market. While the entry
 * stays, a later snapshot that read view=signals and no longer excludes the market replaces it with
 * that snapshot's terminal, one that excludes the market replaces any other reason with it, and one
 * with signals_as_of null leaves it as it is. capacity_limited: it lost its evaluation place
 * without another outcome. missing_stored_market: the market was no longer in the stored market
 * universe. Any other value means what it means in the funnel, for example split_holder_pile,
 * no_current_graded_holder or resolved.
 */
export const EdgeHunterObservationTerminalReasonEdgeHunterObservationDeparture = {
  OutsideHorizon: "outside_horizon",
  Resolved: "resolved",
  ProviderClosed: "provider_closed",
  ProviderExcluded: "provider_excluded",
  InvalidMarket: "invalid_market",
  MissingToken: "missing_token",
  MissingStoredMarket: "missing_stored_market",
  NotProviderLive: "not_provider_live",
  BoardSourceUnavailable: "board_source_unavailable",
  BoardDeadlineUnavailable: "board_deadline_unavailable",
  PrimarySlateCandidate: "primary_slate_candidate",
  ZeroIndexedHolderResearch: "zero_indexed_holder_research",
  CapacityLimited: "capacity_limited",
  ProviderUnavailable: "provider_unavailable",
  HolderDeadlineUnavailable: "holder_deadline_unavailable",
  HolderComputationUnavailable: "holder_computation_unavailable",
  HolderScanIncomplete: "holder_scan_incomplete",
  NoCurrentGradedHolder: "no_current_graded_holder",
  SplitHolderPile: "split_holder_pile",
  PriceUnavailable: "price_unavailable",
  WiderHolderEmitted: "wider_holder_emitted",
  InPlayEmitted: "in_play_emitted",
  InPlayStaleObserved: "in_play_stale_observed",
  InPlayDirectionalUnavailable: "in_play_directional_unavailable",
  InternalUnclassified: "internal_unclassified",
} as const;
export type EdgeHunterObservationTerminalReasonEdgeHunterObservationDeparture =
  | (typeof EdgeHunterObservationTerminalReasonEdgeHunterObservationDeparture)[keyof typeof EdgeHunterObservationTerminalReasonEdgeHunterObservationDeparture]
  | (string & {});

export const edgeHunterObservationTerminalReasonEdgeHunterObservationDepartureSchema: EnumSchema<EdgeHunterObservationTerminalReasonEdgeHunterObservationDeparture> =
  s.enumOf<EdgeHunterObservationTerminalReasonEdgeHunterObservationDeparture>(
    EdgeHunterObservationTerminalReasonEdgeHunterObservationDeparture,
  );
