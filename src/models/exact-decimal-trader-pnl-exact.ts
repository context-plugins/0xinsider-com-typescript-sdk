import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Native Polymarket realized P&L plus credited maker and taker rebates, with fees included, from
 * the trusted matching `trader_trading_pnl.net_realized_pnl` snapshot.
 */
export type ExactDecimalTraderPnlExact = {
  /**
   * Plain decimal text at full source precision, including a minus sign for negative values and
   * trailing zeros when the source scale carries them. Parse as an arbitrary-precision decimal.
   */
  value: string;
  /** Unit of the value, such as `USD`, `USD/share`, or `shares`. */
  unit: string;
  /** Number of digits after the decimal point in `value`'s source atom. */
  scale: number;
  /** Backend-owned source or derivation basis. Treat it as provenance, not as a display label. */
  basis: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const exactDecimalTraderPnlExactProperties: s.Shape<ExactDecimalTraderPnlExact> = {
  value: s.string(),
  unit: s.string(),
  scale: s.int(),
  basis: s.string(),
};

export const exactDecimalTraderPnlExactInternalSchema: Schema<ExactDecimalTraderPnlExact> =
  s.object<ExactDecimalTraderPnlExact>(exactDecimalTraderPnlExactProperties, {
    additionalProperties: s.json(),
  });

export const exactDecimalTraderPnlExactSchema: Schema<ExactDecimalTraderPnlExact> = s.lazySchema(() =>
  s.object<ExactDecimalTraderPnlExact>(
    {
      ...exactDecimalTraderPnlExactProperties,
      value: s.string().check(s.pattern("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?$")),
      scale: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
