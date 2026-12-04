import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { traderGradeAtSchema, type TraderGradeAt } from "./trader-grade-at.js";

export type ApiV1TraderGradeAtResponse = {
  /** @default "trader_grade_at" */
  object?: "trader_grade_at";
  data: TraderGradeAt;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1TraderGradeAtResponseProperties: s.Shape<ApiV1TraderGradeAtResponse> = {
  object: s.defaulted(s.literal("trader_grade_at"), "trader_grade_at"),
  data: traderGradeAtSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1TraderGradeAtResponseInternalSchema: Schema<ApiV1TraderGradeAtResponse> =
  s.object<ApiV1TraderGradeAtResponse>(apiV1TraderGradeAtResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1TraderGradeAtResponseSchema: Schema<ApiV1TraderGradeAtResponse> = s.lazySchema(() =>
  s.object<ApiV1TraderGradeAtResponse>(
    {
      ...apiV1TraderGradeAtResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
