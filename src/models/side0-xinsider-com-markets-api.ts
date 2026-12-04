import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Side0XinsiderComMarketsApi = {
  Yes: "YES",
  No: "NO",
} as const;
export type Side0XinsiderComMarketsApi =
  | (typeof Side0XinsiderComMarketsApi)[keyof typeof Side0XinsiderComMarketsApi]
  | (string & {});

export const side0XinsiderComMarketsApiSchema: EnumSchema<Side0XinsiderComMarketsApi> =
  s.enumOf<Side0XinsiderComMarketsApi>(Side0XinsiderComMarketsApi);
