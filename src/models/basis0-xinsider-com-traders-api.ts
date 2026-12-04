import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The rule behind realized_pnl, the same basis as pnl.in_scope.basis on GET
 * /api/v1/trader/{address}.
 */
export const Basis0XinsiderComTradersApi = {
  PolymarketSportsEsportsV1: "polymarket_sports_esports_v1",
  SportsEsportsSplitV1: "sports_esports_split_v1",
} as const;
export type Basis0XinsiderComTradersApi =
  | (typeof Basis0XinsiderComTradersApi)[keyof typeof Basis0XinsiderComTradersApi]
  | (string & {});

export const basis0XinsiderComTradersApiSchema: EnumSchema<Basis0XinsiderComTradersApi> =
  s.enumOf<Basis0XinsiderComTradersApi>(Basis0XinsiderComTradersApi);
