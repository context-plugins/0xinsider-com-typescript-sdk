import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { completenessSchema, type Completeness } from "./completeness.js";
import { replayInternalSchema, replaySchema, type Replay } from "./replay.js";
import { retentionInternalSchema, retentionSchema, type Retention } from "./retention.js";

export type EventReplayMeta = {
  /**
   * Unique request ID (req_ prefix). The same value as the X-Request-Id response header, the
   * request's usage accounting row and its log lines.
   */
  requestId: string;
  cached: boolean;
  cacheAgeS?: number;
  /**
   * Advisory request weight (relative compute cost). 1 for simple reads; higher for heavier
   * endpoints. Not a credit/price.
   */
  cost: number;
  replay: Replay;
  retention: Retention;
  completeness: Completeness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventReplayMetaProperties: s.Shape<EventReplayMeta> = {
  requestId: s.string(),
  cached: s.boolean(),
  cacheAgeS: s.optional(s.int()),
  cost: s.int(),
  replay: replayInternalSchema,
  retention: retentionInternalSchema,
  completeness: completenessSchema,
  _keysMap: {
    requestId: "request_id",
    cacheAgeS: "cache_age_s",
  },
};

export const eventReplayMetaInternalSchema: Schema<EventReplayMeta> = s.object<EventReplayMeta>(
  eventReplayMetaProperties,
  { additionalProperties: s.json() },
);

export const eventReplayMetaSchema: Schema<EventReplayMeta> = s.lazySchema(() =>
  s.object<EventReplayMeta>(
    {
      ...eventReplayMetaProperties,
      replay: replaySchema,
      retention: retentionSchema,
    },
    { additionalProperties: s.json() },
  ),
);
