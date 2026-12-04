import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSnapshotStateSchema, type StatusSnapshotState } from "./status-snapshot-state.js";
import { storageSchema, type Storage } from "./storage.js";

export type SnapshotState = {
  /**
   * Immutable content version for a durable report identity; 0 for an ephemeral explicit weekly
   * from/to range.
   */
  version: number;
  /**
   * durable for canonical daily, ISO-week, and monthly snapshot identities; ephemeral for explicit
   * weekly from/to ranges, which are recomputed within a bounded 31-day window and never persisted.
   */
  storage: Storage;
  /**
   * final only for a body whose source read started at or after final_after (the UTC close of the
   * range plus the whale-trade ingestion budget). rolling for a live range and for a closed range
   * still inside that budget: such a body refreshes every five minutes, is rebuilt once after
   * final_after, and is then frozen. Before 2026-09-22 a closed range read final from the calendar
   * alone, even for a body built before the range ended (#16225).
   */
  status: StatusSnapshotState;
  generatedAt: Date;
  /**
   * For a rolling body, the UTC date on which a final body can first be built (the date of
   * final_after); null once final.
   */
  mutableUntil: string | null;
  /**
   * Whether the source range has ended on the UTC calendar. Closing is not finality: a closed range
   * is rolling until final_after.
   */
  periodClosed: boolean;
  /**
   * The instant a source read must start at or after to produce a final body: the range's UTC close
   * plus 7,530 s, the whale-trade ingestion budget (p95 block lag gate plus the projection retry
   * budget).
   */
  finalAfter: Date;
  /**
   * When this body's source read started, the clock finality is judged on. null for a body stored
   * before that clock was recorded.
   */
  sourceReadStartedAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotStateSchema: Schema<SnapshotState> = s.object<SnapshotState>(
  {
    version: s.int(),
    storage: storageSchema,
    status: statusSnapshotStateSchema,
    generatedAt: s.dateTime(),
    mutableUntil: s.nullable(s.dateOnly()),
    periodClosed: s.boolean(),
    finalAfter: s.dateTime(),
    sourceReadStartedAt: s.nullable(s.dateTime()),
    _keysMap: {
      generatedAt: "generated_at",
      mutableUntil: "mutable_until",
      periodClosed: "period_closed",
      finalAfter: "final_after",
      sourceReadStartedAt: "source_read_started_at",
    },
  },
  { additionalProperties: s.json() },
);
