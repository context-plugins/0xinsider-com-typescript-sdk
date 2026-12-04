import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `cached`: the shared holder snapshot, at most 180 s old at compute time. `live`: the provider
 * answered a fresh complete walk for this compute.
 */
export const Source0XinsiderComMarketsApi = {
  Cached: "cached",
  Live: "live",
} as const;
export type Source0XinsiderComMarketsApi =
  | (typeof Source0XinsiderComMarketsApi)[keyof typeof Source0XinsiderComMarketsApi]
  | (string & {});

export const source0XinsiderComMarketsApiSchema: EnumSchema<Source0XinsiderComMarketsApi> =
  s.enumOf<Source0XinsiderComMarketsApi>(Source0XinsiderComMarketsApi);
