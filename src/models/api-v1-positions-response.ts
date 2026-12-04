import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataQualityApiV1PositionsResponseSchema,
  type DataQualityApiV1PositionsResponse,
} from "./data-quality-api-v1-positions-response.js";
import { positionInternalSchema, positionSchema, type Position } from "./position.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { snapshotSchema, type Snapshot } from "./snapshot.js";

export type ApiV1PositionsResponse = {
  /** @default "list" */
  object?: "list";
  data: Position[];
  /**
   * Writer-backed age and coverage for this page; it is part of the representation and the ETag,
   * while transport cache facts remain in meta.
   */
  dataQuality: DataQualityApiV1PositionsResponse;
  hasMore: boolean;
  nextCursor?: string;
  /**
   * Total matching rows when the read model exposes a count; the key is absent when it does not.
   */
  total?: number;
  /**
   * Present only with consistency=snapshot. Dates the frozen response rows, not the provider's
   * underlying observations.
   */
  snapshot?: Snapshot;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1PositionsResponseProperties: s.Shape<ApiV1PositionsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => positionInternalSchema)),
  dataQuality: dataQualityApiV1PositionsResponseSchema,
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  snapshot: s.optional(s.lazy(() => snapshotSchema)),
  meta: responseMetaInternalSchema,
  _keysMap: {
    dataQuality: "data_quality",
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1PositionsResponseInternalSchema: Schema<ApiV1PositionsResponse> =
  s.object<ApiV1PositionsResponse>(apiV1PositionsResponseProperties, { additionalProperties: s.json() });

export const apiV1PositionsResponseSchema: Schema<ApiV1PositionsResponse> = s.lazySchema(() =>
  s.object<ApiV1PositionsResponse>(
    {
      ...apiV1PositionsResponseProperties,
      data: s.array(s.lazy(() => positionSchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
