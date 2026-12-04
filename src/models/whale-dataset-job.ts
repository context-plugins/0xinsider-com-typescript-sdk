import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataWhaleDatasetJobInternalSchema,
  dataWhaleDatasetJobSchema,
  type DataWhaleDatasetJob,
} from "./data-whale-dataset-job.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type WhaleDatasetJob = {
  /** @default "whale_dataset_job" */
  object?: "whale_dataset_job";
  data: DataWhaleDatasetJob;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whaleDatasetJobProperties: s.Shape<WhaleDatasetJob> = {
  object: s.defaulted(s.literal("whale_dataset_job"), "whale_dataset_job"),
  data: dataWhaleDatasetJobInternalSchema,
  meta: responseMetaInternalSchema,
};

export const whaleDatasetJobInternalSchema: Schema<WhaleDatasetJob> = s.object<WhaleDatasetJob>(
  whaleDatasetJobProperties,
  { additionalProperties: s.json() },
);

export const whaleDatasetJobSchema: Schema<WhaleDatasetJob> = s.lazySchema(() =>
  s.object<WhaleDatasetJob>(
    {
      ...whaleDatasetJobProperties,
      data: dataWhaleDatasetJobSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
