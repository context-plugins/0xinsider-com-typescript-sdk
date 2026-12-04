import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketSmartMoneyFlowMarketSchema,
  type MarketSmartMoneyFlowMarket,
} from "./market-smart-money-flow-market.js";
import {
  sharpMoneySmartMoneyFlowMarketSchema,
  type SharpMoneySmartMoneyFlowMarket,
} from "./sharp-money-smart-money-flow-market.js";
import {
  smartMoneySmartMoneyFlowMarketSchema,
  type SmartMoneySmartMoneyFlowMarket,
} from "./smart-money-smart-money-flow-market.js";

export type SmartMoneyFlowMarket = {
  market: MarketSmartMoneyFlowMarket;
  /**
   * Sharp-money flow aggregate for the market (canonical; smart_money is a deprecated
   * byte-identical alias).
   */
  sharpMoney: SharpMoneySmartMoneyFlowMarket;
  /**
   * Deprecated alias of sharp_money; byte-identical. Sunset 2027-02-01 (#29352): removed from V1 on
   * that date; read sharp_money.
   *
   * @deprecated
   */
  smartMoney: SmartMoneySmartMoneyFlowMarket;
  timeframe: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smartMoneyFlowMarketSchema: Schema<SmartMoneyFlowMarket> = s.object<SmartMoneyFlowMarket>(
  {
    market: marketSmartMoneyFlowMarketSchema,
    sharpMoney: sharpMoneySmartMoneyFlowMarketSchema,
    smartMoney: smartMoneySmartMoneyFlowMarketSchema,
    timeframe: s.string(),
    _keysMap: {
      sharpMoney: "sharp_money",
      smartMoney: "smart_money",
    },
  },
  { additionalProperties: s.json() },
);
