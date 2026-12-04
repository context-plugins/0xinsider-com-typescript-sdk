import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * queued/running are pending consent. verified means the same endpoint revision answered 2xx and
 * activated atomically. failed/cancelled/expired are terminal and do not restart on polling or
 * replay.
 */
export const State0XinsiderComWebhooksApi = {
  Queued: "queued",
  Running: "running",
  Verified: "verified",
  Failed: "failed",
  Cancelled: "cancelled",
  Expired: "expired",
} as const;
export type State0XinsiderComWebhooksApi =
  | (typeof State0XinsiderComWebhooksApi)[keyof typeof State0XinsiderComWebhooksApi]
  | (string & {});

export const state0XinsiderComWebhooksApiSchema: EnumSchema<State0XinsiderComWebhooksApi> =
  s.enumOf<State0XinsiderComWebhooksApi>(State0XinsiderComWebhooksApi);
