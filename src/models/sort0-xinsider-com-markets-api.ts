import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Sort0XinsiderComMarketsApi = {
  Trending: "trending",
  Hot: "hot",
  Expiring: "expiring",
  LargeTrades: "large_trades",
  Whales: "whales",
  Volume: "volume",
  Newest: "newest",
} as const;
export type Sort0XinsiderComMarketsApi =
  | (typeof Sort0XinsiderComMarketsApi)[keyof typeof Sort0XinsiderComMarketsApi]
  | (string & {});

export const sort0XinsiderComMarketsApiSchema: EnumSchema<Sort0XinsiderComMarketsApi> =
  s.enumOf<Sort0XinsiderComMarketsApi>(Sort0XinsiderComMarketsApi);
