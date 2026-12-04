import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchTypeSchema, type MatchType } from "./match-type.js";

export type CounterpartyMatchBreakdown = {
  matchType: MatchType;
  makerFillCount: number;
  /** Exact decimal shares. */
  filledShares: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const counterpartyMatchBreakdownSchema: Schema<CounterpartyMatchBreakdown> =
  s.object<CounterpartyMatchBreakdown>(
    {
      matchType: matchTypeSchema,
      makerFillCount: s.int(),
      filledShares: s.string(),
      _keysMap: {
        matchType: "match_type",
        makerFillCount: "maker_fill_count",
        filledShares: "filled_shares",
      },
    },
    { additionalProperties: s.json() },
  );
