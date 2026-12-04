import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventReplayEventInternalSchema,
  eventReplayEventSchema,
  type EventReplayEvent,
} from "./event-replay-event.js";
import {
  eventReplayMetaInternalSchema,
  eventReplayMetaSchema,
  type EventReplayMeta,
} from "./event-replay-meta.js";

export type ApiV1EventsFeedSinceResponse = {
  /** @default "event_replay" */
  object?: "event_replay";
  data: EventReplayEvent[];
  hasMore: boolean;
  nextCursor: string;
  meta: EventReplayMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1EventsFeedSinceResponseProperties: s.Shape<ApiV1EventsFeedSinceResponse> = {
  object: s.defaulted(s.literal("event_replay"), "event_replay"),
  data: s.array(s.lazy(() => eventReplayEventInternalSchema)),
  hasMore: s.boolean(),
  nextCursor: s.string(),
  meta: eventReplayMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1EventsFeedSinceResponseInternalSchema: Schema<ApiV1EventsFeedSinceResponse> =
  s.object<ApiV1EventsFeedSinceResponse>(apiV1EventsFeedSinceResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1EventsFeedSinceResponseSchema: Schema<ApiV1EventsFeedSinceResponse> = s.lazySchema(() =>
  s.object<ApiV1EventsFeedSinceResponse>(
    {
      ...apiV1EventsFeedSinceResponseProperties,
      data: s.array(s.lazy(() => eventReplayEventSchema)),
      meta: eventReplayMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
