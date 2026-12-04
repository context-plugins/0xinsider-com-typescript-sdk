import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Closed 25-value terminal-reason vocabulary for the accountable Edge Hunter observation funnel.
 * capacity_limited is intentional bounded provider-work admission and does not itself set the
 * snapshot degraded. board_source_unavailable is a completed board-source failure;
 * board_deadline_unavailable means live-board work missed either an internal configured-scope
 * deadline or the outer fair-wave deadline; both classify only already-started rows, so for the
 * upcoming source read funnel.sports[].board_upcoming_status instead; provider_unavailable is
 * reserved for a holder read sent to the provider that failed, with no reusable holder page;
 * holder_deadline_unavailable is holder cache/provider absolute-deadline exhaustion or a holder
 * read local capacity never sent, with no reusable holder page.
 */
export const EdgeHunterObservationTerminalReason = {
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
export type EdgeHunterObservationTerminalReason =
  | (typeof EdgeHunterObservationTerminalReason)[keyof typeof EdgeHunterObservationTerminalReason]
  | (string & {});

export const edgeHunterObservationTerminalReasonSchema: EnumSchema<EdgeHunterObservationTerminalReason> =
  s.enumOf<EdgeHunterObservationTerminalReason>(EdgeHunterObservationTerminalReason);
