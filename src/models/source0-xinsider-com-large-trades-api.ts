import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Source0XinsiderComLargeTradesApi = {
  /** @default "local_replay" */
  kind?: "local_replay";
  /** @default "whale_alerts" */
  table?: "whale_alerts";
  /** @default false */
  providerFetchAtRequestTime?: false;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const source0XinsiderComLargeTradesApiSchema: Schema<Source0XinsiderComLargeTradesApi> =
  s.object<Source0XinsiderComLargeTradesApi>(
    {
      kind: s.defaulted(s.literal("local_replay"), "local_replay"),
      table: s.defaulted(s.literal("whale_alerts"), "whale_alerts"),
      providerFetchAtRequestTime: s.defaulted(s.literal(false), false),
      _keysMap: {
        providerFetchAtRequestTime: "provider_fetch_at_request_time",
      },
    },
    { additionalProperties: s.json() },
  );
