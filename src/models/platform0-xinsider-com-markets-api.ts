import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Platform0XinsiderComMarketsApi = {
  Polymarket: "polymarket",
} as const;
export type Platform0XinsiderComMarketsApi =
  | (typeof Platform0XinsiderComMarketsApi)[keyof typeof Platform0XinsiderComMarketsApi]
  | (string & {});

export const platform0XinsiderComMarketsApiSchema: EnumSchema<Platform0XinsiderComMarketsApi> =
  s.enumOf<Platform0XinsiderComMarketsApi>(Platform0XinsiderComMarketsApi);
