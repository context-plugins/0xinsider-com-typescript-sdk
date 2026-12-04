import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Retention = {
  /** @default "durable_database" */
  status?: "durable_database";
  retainedEvents: number;
  /** @default false */
  cursorExpired?: false;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const retentionProperties: s.Shape<Retention> = {
  status: s.defaulted(s.literal("durable_database"), "durable_database"),
  retainedEvents: s.int(),
  cursorExpired: s.defaulted(s.literal(false), false),
  _keysMap: {
    retainedEvents: "retained_events",
    cursorExpired: "cursor_expired",
  },
};

export const retentionInternalSchema: Schema<Retention> = s.object<Retention>(retentionProperties, {
  additionalProperties: s.json(),
});

export const retentionSchema: Schema<Retention> = s.lazySchema(() =>
  s.object<Retention>(
    {
      ...retentionProperties,
      retainedEvents: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
