import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reason0XinsiderComMarketsApiSchema,
  type Reason0XinsiderComMarketsApi,
} from "./reason0-xinsider-com-markets-api.js";

/**
 * One observed cause of operational degradation in the canonical all-sports observation generation.
 * Reasons are independent of the one-terminal-per-input funnel and remain unchanged through
 * category, cohort and selector projection. Intentional capacity limits and an unconfigured
 * upcoming source are not degradation reasons.
 */
export type EdgeHunterObservationDegradationReason = {
  /**
   * Recorded producer cause. holder_scan_incomplete is retired and no longer emitted: the one-page
   * holder read is an intentional bound, disclosed by each row's holder_scan_complete and by
   * coverage.incomplete_holder_markets, and it does not degrade a generation.
   * directional_unavailable can accompany an emitted wider_holder row; live_source_stale means
   * provider live evidence exceeded its freshness bound. Other values identify reconciliation,
   * applicable board-source or terminal failure evidence.
   */
  reason: Reason0XinsiderComMarketsApi;
  /**
   * Canonical sport for the recorded cause; null only for generation-wide evidence without a sport
   * attribution.
   */
  sport: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const edgeHunterObservationDegradationReasonSchema: Schema<EdgeHunterObservationDegradationReason> =
  s.object<EdgeHunterObservationDegradationReason>(
    {
      reason: reason0XinsiderComMarketsApiSchema,
      sport: s.nullable(s.string()),
    },
    { additionalProperties: s.json() },
  );
