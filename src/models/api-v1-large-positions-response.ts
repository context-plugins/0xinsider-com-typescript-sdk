import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { largePositionSchema, type LargePosition } from "./large-position.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1LargePositionsResponse = {
  /** @default "list" */
  object?: "list";
  data: LargePosition[];
  hasMore: boolean;
  /** Opaque cursor for the next page; absent on the last page. */
  nextCursor?: string;
  /** Total ranked rows when the read model exposes a count; may be absent. */
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1LargePositionsResponseProperties: s.Shape<ApiV1LargePositionsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => largePositionSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1LargePositionsResponseInternalSchema: Schema<ApiV1LargePositionsResponse> =
  s.object<ApiV1LargePositionsResponse>(apiV1LargePositionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1LargePositionsResponseSchema: Schema<ApiV1LargePositionsResponse> = s.lazySchema(() =>
  s.object<ApiV1LargePositionsResponse>(
    {
      ...apiV1LargePositionsResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
