import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Sort0XinsiderComLargeTradesApi = {
  Recent: "recent",
  MarketVolumeShare: "market_volume_share",
} as const;
export type Sort0XinsiderComLargeTradesApi =
  | (typeof Sort0XinsiderComLargeTradesApi)[keyof typeof Sort0XinsiderComLargeTradesApi]
  | (string & {});

export const sort0XinsiderComLargeTradesApiSchema: EnumSchema<Sort0XinsiderComLargeTradesApi> =
  s.enumOf<Sort0XinsiderComLargeTradesApi>(Sort0XinsiderComLargeTradesApi);
