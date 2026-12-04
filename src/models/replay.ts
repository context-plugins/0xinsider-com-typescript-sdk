import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expandSchema, type Expand } from "./expand.js";
import { filtersSchema, type Filters } from "./filters.js";

export type Replay = {
  /**
   * The request cursor in canonical form (an id-only cursor is re-encoded), or the zero position
   * when omitted.
   */
  fromCursor: string;
  /**
   * Identical to next_cursor. After a full page, the cursor of the last event; after a page that is
   * not full, the commit horizon itself, since every row below it, matching or not, has been
   * examined. An empty page therefore still advances.
   */
  toCursor: string;
  /** whale_alerts.id component of the request cursor (0 when omitted). */
  fromSequence: number;
  /**
   * whale_alerts.id of the last event on this page, or from_sequence when the page is empty. Can
   * sit below the position next_cursor encodes after a page that is not full.
   */
  toSequence: number;
  /**
   * Events are ordered by the position at which their write became visible
   * (whale_alerts.inserted_xid), then by whale_alerts.id, and a page is bounded by the oldest write
   * transaction still open when it was read. Before 2026-09-22 this read whale_alerts_id_asc; that
   * order could skip a late-committing lower id (#16180).
   *
   * @default "commit_visibility_then_id_asc"
   */
  ordering?: "commit_visibility_then_id_asc";
  /**
   * True when committed whale-trade rows newer than this page's commit-visibility horizon exist.
   * They are held until every older write transaction has finished and are served on a later
   * request, so a caught_up page with this true is not the end of the stream: poll again. A long
   * open write transaction on the database (a single-transaction backfill) is what keeps this true
   * for more than a few seconds.
   */
  pendingBeyondHorizon: boolean;
  /**
   * The effective filter set this page ran with and next_cursor is bound to. Absent on an
   * unfiltered walk.
   */
  filters?: Filters;
  /** The expansions applied to every event on this page; empty when none. */
  expand: Expand[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const replayProperties: s.Shape<Replay> = {
  fromCursor: s.string(),
  toCursor: s.string(),
  fromSequence: s.int(),
  toSequence: s.int(),
  ordering: s.defaulted(s.literal("commit_visibility_then_id_asc"), "commit_visibility_then_id_asc"),
  pendingBeyondHorizon: s.boolean(),
  filters: s.optional(s.lazy(() => filtersSchema)),
  expand: s.array(s.lazy(() => expandSchema)),
  _keysMap: {
    fromCursor: "from_cursor",
    toCursor: "to_cursor",
    fromSequence: "from_sequence",
    toSequence: "to_sequence",
    pendingBeyondHorizon: "pending_beyond_horizon",
  },
};

export const replayInternalSchema: Schema<Replay> = s.object<Replay>(replayProperties, {
  additionalProperties: s.json(),
});

export const replaySchema: Schema<Replay> = s.lazySchema(() =>
  s.object<Replay>(
    {
      ...replayProperties,
      fromSequence: s.int().check(s.gte(0)),
      toSequence: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
