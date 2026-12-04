import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { comboLegInternalSchema, comboLegSchema, type ComboLeg } from "./combo-leg.js";
import { statusSchema, type Status } from "./status.js";
import { traderGradeSchema, type TraderGrade } from "./trader-grade.js";

export type ComboFill = {
  /** Stable fill identity. */
  id: string;
  blockNumber: number;
  logIndex: number;
  blockTimestamp: Date;
  txHash: string;
  /** Taker wallet address. */
  trader: string | null;
  traderName: string | null;
  traderGrade: TraderGrade | null;
  /** Recorded wallet-wide trade time. */
  lastTradedAt: Date | null;
  action: Action;
  /**
   * Combo identifier: 0x followed by 62 lowercase hex characters. This differs from a binary market
   * condition ID.
   */
  conditionId: string;
  /** 0 is YES, 1 is NO. */
  outcomeIndex: number;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  shares: string;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  collateralUsdc: string;
  /** Execution price for the traded outcome; null for a zero-share event. */
  price: string | null;
  /** Execution price normalized to YES. */
  priceYes: string | null;
  /** Exact decimal string from the stored chain or SQL value; preserve precision until display. */
  feeUsdc: string;
  legCount: number | null;
  /** Result of the YES conjunction, independent of the wallet side or its P&L. */
  status: Status;
  statusReason: string | null;
  wonLegs: number;
  /** Shares per dollar at execution; not a forecast or guaranteed return. */
  payoutMultiplier: string | null;
  legs: ComboLeg[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const comboFillProperties: s.Shape<ComboFill> = {
  id: s.string(),
  blockNumber: s.int(),
  logIndex: s.int(),
  blockTimestamp: s.dateTime(),
  txHash: s.string(),
  trader: s.nullable(s.string()),
  traderName: s.nullable(s.string()),
  traderGrade: s.nullable(s.lazy(() => traderGradeSchema)),
  lastTradedAt: s.nullable(s.dateTime()),
  action: actionSchema,
  conditionId: s.string(),
  outcomeIndex: s.int(),
  shares: s.string(),
  collateralUsdc: s.string(),
  price: s.nullable(s.string()),
  priceYes: s.nullable(s.string()),
  feeUsdc: s.string(),
  legCount: s.nullable(s.int()),
  status: statusSchema,
  statusReason: s.nullable(s.string()),
  wonLegs: s.int(),
  payoutMultiplier: s.nullable(s.string()),
  legs: s.array(s.lazy(() => comboLegInternalSchema)),
  _keysMap: {
    blockNumber: "block_number",
    logIndex: "log_index",
    blockTimestamp: "block_timestamp",
    txHash: "tx_hash",
    traderName: "trader_name",
    traderGrade: "trader_grade",
    lastTradedAt: "last_traded_at",
    conditionId: "condition_id",
    outcomeIndex: "outcome_index",
    collateralUsdc: "collateral_usdc",
    priceYes: "price_yes",
    feeUsdc: "fee_usdc",
    legCount: "leg_count",
    statusReason: "status_reason",
    wonLegs: "won_legs",
    payoutMultiplier: "payout_multiplier",
  },
};

export const comboFillInternalSchema: Schema<ComboFill> = s.object<ComboFill>(comboFillProperties, {
  additionalProperties: s.json(),
});

export const comboFillSchema: Schema<ComboFill> = s.lazySchema(() =>
  s.object<ComboFill>(
    {
      ...comboFillProperties,
      conditionId: s.string().check(s.pattern("^0x[0-9a-f]{62}$")),
      legs: s.array(s.lazy(() => comboLegSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
