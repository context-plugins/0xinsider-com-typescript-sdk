import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { counterpartyParticipantSchema, type CounterpartyParticipant } from "./counterparty-participant.js";
import { exchangeFamilySchema, type ExchangeFamily } from "./exchange-family.js";

export type CounterpartyExecution = {
  executionId: string;
  /**
   * Polymarket exchange contract that emitted the execution: `ctf_v2` the CTF Exchange v2,
   * `neg_risk_ctf_v2` the Neg Risk CTF Exchange v2, `exchange_v3` ExchangeV3, which settles
   * Polymarket Protocol V2 binary and neg-risk markets. Treat an unknown value as another exchange.
   */
  exchangeFamily: ExchangeFamily;
  transactionHash: string;
  ordersMatchedLogIndex: number;
  taker: CounterpartyParticipant;
  makers: CounterpartyParticipant[];
  /** Stable cursor after the last maker included in the bounded inline page. */
  makersNextCursor?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const counterpartyExecutionSchema: Schema<CounterpartyExecution> = s.object<CounterpartyExecution>(
  {
    executionId: s.string(),
    exchangeFamily: exchangeFamilySchema,
    transactionHash: s.string(),
    ordersMatchedLogIndex: s.int(),
    taker: counterpartyParticipantSchema,
    makers: s.array(s.lazy(() => counterpartyParticipantSchema)),
    makersNextCursor: s.optional(s.string()),
    _keysMap: {
      executionId: "execution_id",
      exchangeFamily: "exchange_family",
      transactionHash: "transaction_hash",
      ordersMatchedLogIndex: "orders_matched_log_index",
      makersNextCursor: "makers_next_cursor",
    },
  },
  { additionalProperties: s.json() },
);
