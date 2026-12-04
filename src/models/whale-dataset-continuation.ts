import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WhaleDatasetContinuation = {
  /** @default "/api/v1/events/feed/since" */
  path?: "/api/v1/events/feed/since";
  /** Opaque commit-safe replay cursor; replay the same condition_id and min_size. */
  cursor: string;
  /**
   * Writer floor included by the replay cursor. It can precede the snapshot horizon to include
   * arrivals after the finite window end.
   */
  fromCommitXid: string;
  conditionId: string | null;
  /** Normalized USD threshold; pass it to the replay query. */
  minSize: string | null;
  deduplicationIdentity: string;
  /** @default false */
  timeWindowAppliesToDeltas?: false;
  delivery: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const whaleDatasetContinuationSchema: Schema<WhaleDatasetContinuation> =
  s.object<WhaleDatasetContinuation>(
    {
      path: s.defaulted(s.literal("/api/v1/events/feed/since"), "/api/v1/events/feed/since"),
      cursor: s.string(),
      fromCommitXid: s.string(),
      conditionId: s.nullable(s.string()),
      minSize: s.nullable(s.string()),
      deduplicationIdentity: s.string(),
      timeWindowAppliesToDeltas: s.defaulted(s.literal(false), false),
      delivery: s.string(),
      _keysMap: {
        fromCommitXid: "from_commit_xid",
        conditionId: "condition_id",
        minSize: "min_size",
        deduplicationIdentity: "deduplication_identity",
        timeWindowAppliesToDeltas: "time_window_applies_to_deltas",
      },
    },
    { additionalProperties: s.json() },
  );
