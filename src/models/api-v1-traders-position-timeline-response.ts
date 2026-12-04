import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionTimelineEventSchema, type PositionTimelineEvent } from "./position-timeline-event.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1TradersPositionTimelineResponse = {
  /** @default "list" */
  object?: "list";
  data: PositionTimelineEvent[];
  hasMore: boolean;
  nextCursor?: string;
  /**
   * Total matching rows when the read model exposes a count; the key is absent when it does not.
   */
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1TradersPositionTimelineResponseProperties: s.Shape<ApiV1TradersPositionTimelineResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => positionTimelineEventSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1TradersPositionTimelineResponseInternalSchema: Schema<ApiV1TradersPositionTimelineResponse> =
  s.object<ApiV1TradersPositionTimelineResponse>(apiV1TradersPositionTimelineResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1TradersPositionTimelineResponseSchema: Schema<ApiV1TradersPositionTimelineResponse> =
  s.lazySchema(() =>
    s.object<ApiV1TradersPositionTimelineResponse>(
      {
        ...apiV1TradersPositionTimelineResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
