import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ApiV1DatasetsWhaleTradesRequest = {
  from: Date;
  to: Date;
  /** Raw provider condition id or mkt_-prefixed id. */
  conditionId?: string;
  /** USD minimum, normalized to cents like replay. */
  minSize?: number;
};

const apiV1DatasetsWhaleTradesRequestProperties: s.Shape<ApiV1DatasetsWhaleTradesRequest> = {
  from: s.dateTime(),
  to: s.dateTime(),
  conditionId: s.optional(s.string()),
  minSize: s.optional(s.float64()),
  _keysMap: {
    conditionId: "condition_id",
    minSize: "min_size",
  },
};

export const apiV1DatasetsWhaleTradesRequestInternalSchema: Schema<ApiV1DatasetsWhaleTradesRequest> =
  s.object<ApiV1DatasetsWhaleTradesRequest>(apiV1DatasetsWhaleTradesRequestProperties);

export const apiV1DatasetsWhaleTradesRequestSchema: Schema<ApiV1DatasetsWhaleTradesRequest> = s.lazySchema(
  () =>
    s.object<ApiV1DatasetsWhaleTradesRequest>({
      ...apiV1DatasetsWhaleTradesRequestProperties,
      minSize: s.optional(s.float64().check(s.gte(0), s.lte(1000000000000000))),
    }),
);
