import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pickOfTheDayArchiveInternalSchema,
  pickOfTheDayArchiveSchema,
  type PickOfTheDayArchive,
} from "./pick-of-the-day-archive.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1PickOfTheDayArchiveResponse = {
  /** @default "pick_of_the_day_archive" */
  object?: "pick_of_the_day_archive";
  data: PickOfTheDayArchive;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1PickOfTheDayArchiveResponseProperties: s.Shape<ApiV1PickOfTheDayArchiveResponse> = {
  object: s.defaulted(s.literal("pick_of_the_day_archive"), "pick_of_the_day_archive"),
  data: pickOfTheDayArchiveInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1PickOfTheDayArchiveResponseInternalSchema: Schema<ApiV1PickOfTheDayArchiveResponse> =
  s.object<ApiV1PickOfTheDayArchiveResponse>(apiV1PickOfTheDayArchiveResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1PickOfTheDayArchiveResponseSchema: Schema<ApiV1PickOfTheDayArchiveResponse> = s.lazySchema(
  () =>
    s.object<ApiV1PickOfTheDayArchiveResponse>(
      {
        ...apiV1PickOfTheDayArchiveResponseProperties,
        data: pickOfTheDayArchiveSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
);
