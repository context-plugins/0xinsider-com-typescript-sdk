import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * active: the event has a firing producer callsite. dormant: advertised and subscribable, but does
 * not yet enqueue any delivery.
 */
export const Status0XinsiderComWebhooksApi = {
  Active: "active",
  Dormant: "dormant",
} as const;
export type Status0XinsiderComWebhooksApi =
  | (typeof Status0XinsiderComWebhooksApi)[keyof typeof Status0XinsiderComWebhooksApi]
  | (string & {});

export const status0XinsiderComWebhooksApiSchema: EnumSchema<Status0XinsiderComWebhooksApi> =
  s.enumOf<Status0XinsiderComWebhooksApi>(Status0XinsiderComWebhooksApi);
