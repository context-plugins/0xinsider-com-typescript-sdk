import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Proof row when status is graded or ungraded. Null when history is unknown. */
export type Observation = {
  /** Immutable grade_forward_history observation id. */
  id: number;
  /**
   * Previous immutable observation id when retained. A later grade change supersedes that
   * observation but never erases it; this link does not assert why the grade changed.
   */
  previousObservationId: number | null;
  /** Lower bound: the grade writer had started the transition at this instant. */
  observedAt: Date;
  /**
   * Upper bound: a later snapshot confirmed the observation was committed. This is not an exact
   * commit timestamp.
   */
  publishedBy: Date;
  /** Writer-proven model family, such as grading. Null when unknown. */
  modelVersion: string | null;
  /** Exact writer build SHA when recorded. Null on old and non-model observations. */
  modelBuildSha: string | null;
  /**
   * Database-clock upper bound on when the grading pass read its cohort inputs. Not the event time
   * or source freshness of every input; null when unknown.
   */
  sourceObservedBy: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const observationSchema: Schema<Observation> = s.object<Observation>(
  {
    id: s.int(),
    previousObservationId: s.nullable(s.int()),
    observedAt: s.dateTime(),
    publishedBy: s.dateTime(),
    modelVersion: s.nullable(s.string()),
    modelBuildSha: s.nullable(s.string()),
    sourceObservedBy: s.nullable(s.dateTime()),
    _keysMap: {
      previousObservationId: "previous_observation_id",
      observedAt: "observed_at",
      publishedBy: "published_by",
      modelVersion: "model_version",
      modelBuildSha: "model_build_sha",
      sourceObservedBy: "source_observed_by",
    },
  },
  { additionalProperties: s.json() },
);
