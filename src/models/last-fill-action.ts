import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LastFillAction = {
  Buy: "buy",
  Sell: "sell",
} as const;
export type LastFillAction = (typeof LastFillAction)[keyof typeof LastFillAction] | (string & {});

export const lastFillActionSchema: EnumSchema<LastFillAction> = s.enumOf<LastFillAction>(LastFillAction);
