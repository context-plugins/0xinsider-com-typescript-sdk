import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketSnapshotTopOfBookSchema,
  type MarketSnapshotTopOfBook,
} from "./market-snapshot-top-of-book.js";
import { sideOutcomeSchema, type SideOutcome } from "./side-outcome.js";

export type OutcomeMarketSnapshot = {
  side: SideOutcome;
  label: string;
  tokenId?: string;
  /**
   * The outcome's display price, the probability Polymarket shows for it: the midpoint of the
   * cached top of book when the spread is at most 0.10, otherwise the token's last trade price.
   * Omitted when neither is known, including a book wider than 0.10 with no last trade on record;
   * top_of_book still carries that book's best_bid and best_ask. expand=trust explains a missing
   * value in trust.current_price.
   */
  currentPrice?: number;
  topOfBook: MarketSnapshotTopOfBook;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const outcomeMarketSnapshotProperties: s.Shape<OutcomeMarketSnapshot> = {
  side: sideOutcomeSchema,
  label: s.string(),
  tokenId: s.optional(s.string()),
  currentPrice: s.optional(s.float64()),
  topOfBook: marketSnapshotTopOfBookSchema,
  _keysMap: {
    tokenId: "token_id",
    currentPrice: "current_price",
    topOfBook: "top_of_book",
  },
};

export const outcomeMarketSnapshotInternalSchema: Schema<OutcomeMarketSnapshot> =
  s.object<OutcomeMarketSnapshot>(outcomeMarketSnapshotProperties, { additionalProperties: s.json() });

export const outcomeMarketSnapshotSchema: Schema<OutcomeMarketSnapshot> = s.lazySchema(() =>
  s.object<OutcomeMarketSnapshot>(
    {
      ...outcomeMarketSnapshotProperties,
      currentPrice: s.optional(s.float64().check(s.gte(0), s.lte(1))),
    },
    { additionalProperties: s.json() },
  ),
);
