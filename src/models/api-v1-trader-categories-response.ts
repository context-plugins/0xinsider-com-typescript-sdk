import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { traderCategoryRecordsSchema, type TraderCategoryRecords } from "./trader-category-records.js";

export type ApiV1TraderCategoriesResponse = {
  /** @default "trader_category_records" */
  object?: "trader_category_records";
  data: TraderCategoryRecords;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1TraderCategoriesResponseProperties: s.Shape<ApiV1TraderCategoriesResponse> = {
  object: s.defaulted(s.literal("trader_category_records"), "trader_category_records"),
  data: traderCategoryRecordsSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1TraderCategoriesResponseInternalSchema: Schema<ApiV1TraderCategoriesResponse> =
  s.object<ApiV1TraderCategoriesResponse>(apiV1TraderCategoriesResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1TraderCategoriesResponseSchema: Schema<ApiV1TraderCategoriesResponse> = s.lazySchema(() =>
  s.object<ApiV1TraderCategoriesResponse>(
    {
      ...apiV1TraderCategoriesResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
