import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventReplaySource = {
  /** @default "local_durable_replay" */
  kind?: "local_durable_replay";
  /** @default "whale_trades" */
  producerFamily?: "whale_trades";
  /** @default "whale_alerts" */
  owner?: "whale_alerts";
  /** @default false */
  providerFetchAtRequestTime?: false;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventReplaySourceSchema: Schema<EventReplaySource> = s.object<EventReplaySource>(
  {
    kind: s.defaulted(s.literal("local_durable_replay"), "local_durable_replay"),
    producerFamily: s.defaulted(s.literal("whale_trades"), "whale_trades"),
    owner: s.defaulted(s.literal("whale_alerts"), "whale_alerts"),
    providerFetchAtRequestTime: s.defaulted(s.literal(false), false),
    _keysMap: {
      producerFamily: "producer_family",
      providerFetchAtRequestTime: "provider_fetch_at_request_time",
    },
  },
  { additionalProperties: s.json() },
);
