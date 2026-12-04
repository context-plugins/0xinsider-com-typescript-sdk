import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  market0XinsiderComMarketsApiSchema,
  type Market0XinsiderComMarketsApi,
} from "./market0-xinsider-com-markets-api.js";
import { sharpMoneySchema, type SharpMoney } from "./sharp-money.js";
import { smartMoneySchema, type SmartMoney } from "./smart-money.js";

export type MarketFlow = {
  market: Market0XinsiderComMarketsApi;
  /**
   * Outcome-aware flow from all tracked whale trades in the window, without a grade filter. BUY YES
   * and SELL NO add net exposure; BUY NO and SELL YES subtract it. Gross buy/sell volumes count
   * both outcomes. Top positions are separately graded. Direction uses unrounded net: negative is
   * NO, otherwise YES; the zero tie-break is not conviction. Canonical; smart_money is a deprecated
   * byte-identical alias.
   */
  sharpMoney: SharpMoney;
  /**
   * Deprecated alias of sharp_money; byte-identical. Sunset 2027-02-01 (#29352): removed from V1 on
   * that date; read sharp_money.
   *
   * @deprecated
   */
  smartMoney: SmartMoney;
  timeframe: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketFlowSchema: Schema<MarketFlow> = s.object<MarketFlow>(
  {
    market: market0XinsiderComMarketsApiSchema,
    sharpMoney: sharpMoneySchema,
    smartMoney: smartMoneySchema,
    timeframe: s.string(),
    _keysMap: {
      sharpMoney: "sharp_money",
      smartMoney: "smart_money",
    },
  },
  { additionalProperties: s.json() },
);
