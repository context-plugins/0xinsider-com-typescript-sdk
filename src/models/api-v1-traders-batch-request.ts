import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expandVariantKiupkcSchema, type ExpandVariantKiupkc } from "./expand-variant-kiupkc.js";

export type ApiV1TradersBatchRequest = {
  /** Trader identities to resolve in input order. */
  traders: string[];
  /** Shared expand flags applied to every trader item. */
  expand?: ExpandVariantKiupkc[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1TradersBatchRequestProperties: s.Shape<ApiV1TradersBatchRequest> = {
  traders: s.array(s.string()),
  expand: s.optional(s.array(s.lazy(() => expandVariantKiupkcSchema))),
};

export const apiV1TradersBatchRequestInternalSchema: Schema<ApiV1TradersBatchRequest> =
  s.object<ApiV1TradersBatchRequest>(apiV1TradersBatchRequestProperties, { additionalProperties: s.json() });

export const apiV1TradersBatchRequestSchema: Schema<ApiV1TradersBatchRequest> = s.lazySchema(() =>
  s.object<ApiV1TradersBatchRequest>(
    {
      ...apiV1TradersBatchRequestProperties,
      traders: s.array(s.string()).check(s.minLength(1), s.maxLength(25)),
    },
    { additionalProperties: s.json() },
  ),
);
