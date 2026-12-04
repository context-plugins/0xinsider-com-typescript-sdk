import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionTimelineEventSchema, type PositionTimelineEvent } from "./position-timeline-event.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1TraderPositionTimelineResponse = {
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

const apiV1TraderPositionTimelineResponseProperties: s.Shape<ApiV1TraderPositionTimelineResponse> = {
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

export const apiV1TraderPositionTimelineResponseInternalSchema: Schema<ApiV1TraderPositionTimelineResponse> =
  s.object<ApiV1TraderPositionTimelineResponse>(apiV1TraderPositionTimelineResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1TraderPositionTimelineResponseSchema: Schema<ApiV1TraderPositionTimelineResponse> =
  s.lazySchema(() =>
    s.object<ApiV1TraderPositionTimelineResponse>(
      {
        ...apiV1TraderPositionTimelineResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
