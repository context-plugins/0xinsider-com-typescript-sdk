import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The wallet's grade when the event was published; `null` when it has none. */
export const Grade0XinsiderComWebhooksApi = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type Grade0XinsiderComWebhooksApi =
  | (typeof Grade0XinsiderComWebhooksApi)[keyof typeof Grade0XinsiderComWebhooksApi]
  | (string & {});

export const grade0XinsiderComWebhooksApiSchema: EnumSchema<Grade0XinsiderComWebhooksApi> =
  s.enumOf<Grade0XinsiderComWebhooksApi>(Grade0XinsiderComWebhooksApi);
