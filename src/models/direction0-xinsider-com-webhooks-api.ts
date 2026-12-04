import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `upgrade` when `new_grade` is better than `old_grade`, else `downgrade`. */
export const Direction0XinsiderComWebhooksApi = {
  Upgrade: "upgrade",
  Downgrade: "downgrade",
} as const;
export type Direction0XinsiderComWebhooksApi =
  | (typeof Direction0XinsiderComWebhooksApi)[keyof typeof Direction0XinsiderComWebhooksApi]
  | (string & {});

export const direction0XinsiderComWebhooksApiSchema: EnumSchema<Direction0XinsiderComWebhooksApi> =
  s.enumOf<Direction0XinsiderComWebhooksApi>(Direction0XinsiderComWebhooksApi);
