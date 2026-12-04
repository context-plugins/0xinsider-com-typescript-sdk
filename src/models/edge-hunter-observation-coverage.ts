import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Measured coverage of the frozen canonical observation generation and this requested page. For
 * sports and esports reads, the first four counts remain global through category, cohort and all
 * selectors; with admission=most_held_48h they count that selection's generation, where every
 * wider_holder candidate it did not take is capacity_limited. They are neither a census of all
 * provider markets nor a count of successfully evaluated holders. Selected and returned counts
 * describe the requested projection. An unmappable legacy category synthesizes a zero-work empty
 * generation with all six counts zero and no degradation reasons; it does not read the all-sports
 * cache.
 */
export type EdgeHunterObservationCoverage = {
  /**
   * Sum of canonical source-generation funnel input across all sports, before category, cohort or
   * selector projection.
   */
  inputMarkets: number;
  /**
   * Canonical source-generation input assigned capacity_limited. These markets were intentionally
   * outside the bounded holder-work admission and are not missing emitted rows. It includes the
   * admitted pregame wider_holder markets of any sport no request named in the last 30 minutes,
   * whose holders the generation did not read.
   */
  capacityLimitedMarkets: number;
  /**
   * All wider_holder and in_play observations emitted in the canonical source generation, before
   * cohort, category or selector projection. Emerging pile is an overlapping projection and does
   * not add source emissions.
   */
  emittedObservations: number;
  /**
   * Canonical source-generation markets whose attempted holder scan did not establish complete
   * coverage, including incomplete scans that did not emit an observation. Collection reads one
   * 100-row page per token, so a market with more holders on a token counts here by design; this
   * count does not by itself degrade the generation.
   */
  incompleteHolderMarkets: number;
  /**
   * Observations matching the requested cohort, category, selectors and applicable pinned
   * projection cutoff before pagination.
   */
  selectedObservations: number;
  /** Observation rows on this page; equals data.length. */
  returnedObservations: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterObservationCoverageProperties: s.Shape<EdgeHunterObservationCoverage> = {
  inputMarkets: s.int(),
  capacityLimitedMarkets: s.int(),
  emittedObservations: s.int(),
  incompleteHolderMarkets: s.int(),
  selectedObservations: s.int(),
  returnedObservations: s.int(),
  _keysMap: {
    inputMarkets: "input_markets",
    capacityLimitedMarkets: "capacity_limited_markets",
    emittedObservations: "emitted_observations",
    incompleteHolderMarkets: "incomplete_holder_markets",
    selectedObservations: "selected_observations",
    returnedObservations: "returned_observations",
  },
};

export const edgeHunterObservationCoverageInternalSchema: Schema<EdgeHunterObservationCoverage> =
  s.object<EdgeHunterObservationCoverage>(edgeHunterObservationCoverageProperties, {
    additionalProperties: s.json(),
  });

export const edgeHunterObservationCoverageSchema: Schema<EdgeHunterObservationCoverage> = s.lazySchema(() =>
  s.object<EdgeHunterObservationCoverage>(
    {
      ...edgeHunterObservationCoverageProperties,
      inputMarkets: s.int().check(s.gte(0)),
      capacityLimitedMarkets: s.int().check(s.gte(0)),
      emittedObservations: s.int().check(s.gte(0)),
      incompleteHolderMarkets: s.int().check(s.gte(0)),
      selectedObservations: s.int().check(s.gte(0)),
      returnedObservations: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
