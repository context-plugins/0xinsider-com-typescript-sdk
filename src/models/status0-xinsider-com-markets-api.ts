import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status0XinsiderComMarketsApi = {
  Complete: "complete",
  Partial: "partial",
  NotComputed: "not_computed",
  NotApplicable: "not_applicable",
  Unavailable: "unavailable",
} as const;
export type Status0XinsiderComMarketsApi =
  | (typeof Status0XinsiderComMarketsApi)[keyof typeof Status0XinsiderComMarketsApi]
  | (string & {});

export const status0XinsiderComMarketsApiSchema: EnumSchema<Status0XinsiderComMarketsApi> =
  s.enumOf<Status0XinsiderComMarketsApi>(Status0XinsiderComMarketsApi);
