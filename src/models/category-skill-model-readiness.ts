import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusLiveSchema, type StatusLive } from "./status-live.js";

/**
 * Model-wide readiness, read in the same database snapshot as category_records. Individual category
 * rows retain their own status.
 */
export type CategorySkillModelReadiness = {
  status: StatusLive;
  modelVersion: string;
  taxonomyVersion: string;
  observationStartedAt: Date;
  asOf: Date;
  sourceLastSuccessAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categorySkillModelReadinessSchema: Schema<CategorySkillModelReadiness> =
  s.object<CategorySkillModelReadiness>(
    {
      status: statusLiveSchema,
      modelVersion: s.string(),
      taxonomyVersion: s.string(),
      observationStartedAt: s.dateTime(),
      asOf: s.dateTime(),
      sourceLastSuccessAt: s.nullable(s.dateTime()),
      _keysMap: {
        modelVersion: "model_version",
        taxonomyVersion: "taxonomy_version",
        observationStartedAt: "observation_started_at",
        asOf: "as_of",
        sourceLastSuccessAt: "source_last_success_at",
      },
    },
    { additionalProperties: s.json() },
  );
