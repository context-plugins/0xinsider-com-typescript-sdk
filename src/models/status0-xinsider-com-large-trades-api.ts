import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * fresh when every group is fresh, unavailable when every group is unavailable, and partial in
 * every other case.
 */
export const Status0XinsiderComLargeTradesApi = {
  Fresh: "fresh",
  Partial: "partial",
  Unknown: "unknown",
  Untracked: "untracked",
  Unavailable: "unavailable",
} as const;
export type Status0XinsiderComLargeTradesApi =
  | (typeof Status0XinsiderComLargeTradesApi)[keyof typeof Status0XinsiderComLargeTradesApi]
  | (string & {});

export const status0XinsiderComLargeTradesApiSchema: EnumSchema<Status0XinsiderComLargeTradesApi> =
  s.enumOf<Status0XinsiderComLargeTradesApi>(Status0XinsiderComLargeTradesApi);
