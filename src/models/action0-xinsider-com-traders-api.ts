import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The wallet's own side of this fill: buy or sell. */
export const Action0XinsiderComTradersApi = {
  Buy: "buy",
  Sell: "sell",
} as const;
export type Action0XinsiderComTradersApi =
  | (typeof Action0XinsiderComTradersApi)[keyof typeof Action0XinsiderComTradersApi]
  | (string & {});

export const action0XinsiderComTradersApiSchema: EnumSchema<Action0XinsiderComTradersApi> =
  s.enumOf<Action0XinsiderComTradersApi>(Action0XinsiderComTradersApi);
