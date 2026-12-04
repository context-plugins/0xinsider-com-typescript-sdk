import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { admissionSchema, type Admission } from "./admission.js";
import {
  edgeHunterFunnelReportInternalSchema,
  edgeHunterFunnelReportSchema,
  type EdgeHunterFunnelReport,
} from "./edge-hunter-funnel-report.js";
import {
  edgeHunterObservationCoverageInternalSchema,
  edgeHunterObservationCoverageSchema,
  type EdgeHunterObservationCoverage,
} from "./edge-hunter-observation-coverage.js";
import {
  edgeHunterObservationDegradationReasonSchema,
  type EdgeHunterObservationDegradationReason,
} from "./edge-hunter-observation-degradation-reason.js";
import {
  edgeHunterObservationDepartureSchema,
  type EdgeHunterObservationDeparture,
} from "./edge-hunter-observation-departure.js";
import {
  edgeHunterObservationInternalSchema,
  edgeHunterObservationSchema,
  type EdgeHunterObservation,
} from "./edge-hunter-observation.js";
import {
  edgeHunterSelectionVariantKmgtjuInternalSchema,
  edgeHunterSelectionVariantKmgtjuSchema,
  type EdgeHunterSelectionVariantKmgtju,
} from "./edge-hunter-selection-variant-kmgtju.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/**
 * Full Edge Hunter observations list envelope. Required degradation_reasons explains the
 * source-generation verdict; required coverage distinguishes source input, intentional capacity
 * exclusions, source emissions, incomplete holder scans, selection and the returned page. The view
 * literal distinguishes advanced collections, including empty pages.
 */
export type EdgeHunterObservationsResponse = {
  /** @default "list" */
  object?: "list";
  /** @default "observations" */
  view?: "observations";
  data: EdgeHunterObservation[];
  hasMore: boolean;
  /** Pass as cursor for the next page. Always sent; null on the last page. */
  nextCursor: string | null;
  /** Completion time of the shared observation snapshot pinned by the cursor. */
  snapshotAsOf: Date;
  /**
   * True when an operational failure or unknown provider-board, holder, directional,
   * reconciliation, or internal completeness state made this snapshot partial. This is
   * snapshot-wide and can retain degradation that the funnel's one-terminal-per-input accounting
   * cannot represent. Inspect degradation_reasons for every recorded source-generation cause and
   * its nullable canonical sport attribution. Intentional bounds do not by themselves set this
   * field: capacity_limited rows remain fully accounted in the funnel, and a holder scan the
   * one-page read leaves incomplete counts in coverage.incomplete_holder_markets;
   * board_upcoming_status=not_configured is not a failure.
   */
  degraded: boolean;
  /**
   * Sorted, deduplicated causes from the canonical all-sports generation, unchanged by category,
   * cohort or selectors; with admission=most_held_48h, from that selection's generation. Empty
   * exactly when degraded is false. Capacity-limited input, the one-page holder bound
   * (holder_scan_complete=false) and board_upcoming_status=not_configured do not by themselves add
   * a reason.
   */
  degradationReasons: EdgeHunterObservationDegradationReason[];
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
  coverage: EdgeHunterObservationCoverage;
  /** Per-sport accountable funnel for the full observation snapshot, returned on every page. */
  funnel: EdgeHunterFunnelReport;
  meta: ResponseMeta;
  /**
   * Normalized axes requested with a selector or category; omitted on an unselected default read.
   */
  selection?: EdgeHunterSelectionVariantKmgtju;
  /**
   * Echoes the opt-in admission rule a request named; omitted on a default read. When present,
   * data, funnel, coverage, degraded and degradation_reasons describe that selection, not the
   * default one.
   */
  admission?: Admission;
  /**
   * cohort=wider_holder only, for the default selection and for admission=most_held_48h: markets
   * that had a wider_holder card in an earlier snapshot of the same selection, have none in this
   * one, and have not kicked off. Newest departed_at first. An entry stays until the
   * game_start_time it carries passes, and leaves as soon as the market has a card again; while it
   * stays, its reason changes only while it reports an unfinished read or when view=signals starts
   * or stops listing the market (see reason), and a later departure of the same market is a new
   * entry. Filtered by the same category and selectors as data, and identical on every page of one
   * snapshot. At most 336 entries; when more are open, the oldest departures leave first. An empty
   * array means no card of this selection is departed. Omitted on in_play and emerging_pile, and on
   * a snapshot that could not establish its departures, never reported as an empty array. Tracking
   * that restarts after its record is lost starts empty.
   */
  departures?: EdgeHunterObservationDeparture[];
  /**
   * The ranked_at of the view=signals snapshot whose listed markets this snapshot excluded from
   * wider_holder as primary_slate_candidate. The refresh that computed this snapshot read it as it
   * started, so it can be one refresh older than the view=signals snapshot a reader sees at the
   * same moment. null when no view=signals snapshot could be read: that refresh excluded no market,
   * and the funnel counts no primary_slate_candidate. Omitted on an unmappable legacy category,
   * which reads no generation.
   */
  signalsAsOf?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterObservationsResponseProperties: s.Shape<EdgeHunterObservationsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  view: s.defaulted(s.literal("observations"), "observations"),
  data: s.array(s.lazy(() => edgeHunterObservationInternalSchema)),
  hasMore: s.boolean(),
  nextCursor: s.nullable(s.string()),
  snapshotAsOf: s.dateTime(),
  degraded: s.boolean(),
  degradationReasons: s.array(s.lazy(() => edgeHunterObservationDegradationReasonSchema)),
  coverage: edgeHunterObservationCoverageInternalSchema,
  funnel: edgeHunterFunnelReportInternalSchema,
  meta: responseMetaInternalSchema,
  selection: s.optional(s.lazy(() => edgeHunterSelectionVariantKmgtjuInternalSchema)),
  admission: s.optional(s.lazy(() => admissionSchema)),
  departures: s.optional(s.array(s.lazy(() => edgeHunterObservationDepartureSchema))),
  signalsAsOf: s.optionalNullable(s.dateTime()),
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
    snapshotAsOf: "snapshot_as_of",
    degradationReasons: "degradation_reasons",
    signalsAsOf: "signals_as_of",
  },
};

export const edgeHunterObservationsResponseInternalSchema: Schema<EdgeHunterObservationsResponse> =
  s.object<EdgeHunterObservationsResponse>(edgeHunterObservationsResponseProperties, {
    additionalProperties: s.json(),
  });

export const edgeHunterObservationsResponseSchema: Schema<EdgeHunterObservationsResponse> = s.lazySchema(() =>
  s.object<EdgeHunterObservationsResponse>(
    {
      ...edgeHunterObservationsResponseProperties,
      data: s.array(s.lazy(() => edgeHunterObservationSchema)),
      degradationReasons: s
        .array(s.lazy(() => edgeHunterObservationDegradationReasonSchema))
        .check(s.uniqueItems()),
      coverage: edgeHunterObservationCoverageSchema,
      funnel: edgeHunterFunnelReportSchema,
      meta: responseMetaSchema,
      selection: s.optional(s.lazy(() => edgeHunterSelectionVariantKmgtjuSchema)),
      departures: s.optional(
        s.array(s.lazy(() => edgeHunterObservationDepartureSchema)).check(s.maxLength(336)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
