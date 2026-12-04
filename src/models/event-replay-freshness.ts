import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventReplayFreshness = {
  /** @default "observed" */
  status?: "observed";
  observedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventReplayFreshnessSchema: Schema<EventReplayFreshness> = s.object<EventReplayFreshness>(
  {
    status: s.defaulted(s.literal("observed"), "observed"),
    observedAt: s.dateTime(),
    _keysMap: {
      observedAt: "observed_at",
    },
  },
  { additionalProperties: s.json() },
);
