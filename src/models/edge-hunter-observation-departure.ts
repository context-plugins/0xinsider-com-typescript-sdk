import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  admittedByEdgeHunterObservationDepartureSchema,
  type AdmittedByEdgeHunterObservationDeparture,
} from "./admitted-by-edge-hunter-observation-departure.js";
import {
  categoryEdgeHunterObservationDepartureSchema,
  type CategoryEdgeHunterObservationDeparture,
} from "./category-edge-hunter-observation-departure.js";
import {
  edgeHunterObservationTerminalReasonEdgeHunterObservationDepartureSchema,
  type EdgeHunterObservationTerminalReasonEdgeHunterObservationDeparture,
} from "./edge-hunter-observation-terminal-reason-edge-hunter-observation-departure.js";

/** A market whose wider_holder card left this selection before kickoff, with why it left. */
export type EdgeHunterObservationDeparture = {
  /** Raw Polymarket condition id. */
  conditionId: string;
  eventSlug: string | null;
  /** Canonical sport bucket the departed card carried. */
  category: CategoryEdgeHunterObservationDeparture;
  /** The departed card's admitted_by: most_held_48h on an admission=most_held_48h response. */
  admittedBy: AdmittedByEdgeHunterObservationDeparture;
  /** Kickoff the departed card carried, in UTC. The entry leaves the list once it passes. */
  gameStartTime: Date;
  /** The departed card's observed_at: when its last evaluation finished. */
  lastObservedAt: Date;
  /** snapshot_as_of of the first snapshot of this selection without the card. */
  departedAt: Date;
  /**
   * Why the market has no card: its terminal in this selection's funnel in the snapshot it left,
   * and while that terminal reports a read that did not finish (holder_deadline_unavailable,
   * provider_unavailable, holder_computation_unavailable, internal_unclassified), the terminal of
   * each later snapshot until one answers; an answered reason stays, except as view=signals starts
   * or stops listing the market. primary_slate_candidate: view=signals lists the market. While the
   * entry stays, a later snapshot that read view=signals and no longer excludes the market replaces
   * it with that snapshot's terminal, one that excludes the market replaces any other reason with
   * it, and one with signals_as_of null leaves it as it is. capacity_limited: it lost its
   * evaluation place without another outcome. missing_stored_market: the market was no longer in
   * the stored market universe. Any other value means what it means in the funnel, for example
   * split_holder_pile, no_current_graded_holder or resolved.
   */
  reason: EdgeHunterObservationTerminalReasonEdgeHunterObservationDeparture;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const edgeHunterObservationDepartureSchema: Schema<EdgeHunterObservationDeparture> =
  s.object<EdgeHunterObservationDeparture>(
    {
      conditionId: s.string(),
      eventSlug: s.nullable(s.string()),
      category: categoryEdgeHunterObservationDepartureSchema,
      admittedBy: admittedByEdgeHunterObservationDepartureSchema,
      gameStartTime: s.dateTime(),
      lastObservedAt: s.dateTime(),
      departedAt: s.dateTime(),
      reason: edgeHunterObservationTerminalReasonEdgeHunterObservationDepartureSchema,
      _keysMap: {
        conditionId: "condition_id",
        eventSlug: "event_slug",
        admittedBy: "admitted_by",
        gameStartTime: "game_start_time",
        lastObservedAt: "last_observed_at",
        departedAt: "departed_at",
      },
    },
    { additionalProperties: s.json() },
  );
