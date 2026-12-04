import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The monthly request quota (#16111): where the account stands against the requests the current Pro
 * or Max plan includes per UTC calendar month. Reading it here spends nothing. null only when the
 * month's count could not be read for this response.
 */
export type MonthlyQuota = {
  /** Admitted requests so far this UTC calendar month. */
  used: number;
  /**
   * Requests the account's plan includes per UTC calendar month: 500,000 for Pro, 2,000,000 for
   * Max.
   */
  limit: number;
  remaining: number;
  /** Unix seconds: the first instant of the next UTC calendar month. */
  resetAt: number;
  /** Unix seconds: from when request limit + 1 is refused for an account the quota binds. */
  enforcedFrom: number;
  /**
   * Whether requests over this account's ceiling are refused right now: false before enforced_from
   * and for an admin account.
   */
  binding: boolean;
  /**
   * Pay as you go is on: requests over the quota keep answering and bill on a monthly invoice, up
   * to ceiling.
   */
  payAsYouGo: boolean;
  /**
   * The most requests this account is admitted in a UTC calendar month once enforcement has begun:
   * limit, or four times limit with pay as you go on (2,000,000 for Pro). null for an admin
   * account, which no number stops. Additive since 2026-09-22.
   */
  ceiling: number | null;
  /**
   * Why pay as you go is unavailable, or null. usage_price_reconciliation_required: the account's
   * usage subscription carries a historical price whose included requests differ from its plan's,
   * so pay as you go stays off (pay_as_you_go false) until billing reconciles it. Always sent since
   * 2026-10-17.
   *
   * @default "usage_price_reconciliation_required"
   */
  unavailableReason?: "usage_price_reconciliation_required";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monthlyQuotaSchema: Schema<MonthlyQuota> = s.object<MonthlyQuota>(
  {
    used: s.int(),
    limit: s.int(),
    remaining: s.int(),
    resetAt: s.int(),
    enforcedFrom: s.int(),
    binding: s.boolean(),
    payAsYouGo: s.boolean(),
    ceiling: s.nullable(s.int()),
    unavailableReason: s.defaulted(
      s.literal("usage_price_reconciliation_required"),
      "usage_price_reconciliation_required",
    ),
    _keysMap: {
      resetAt: "reset_at",
      enforcedFrom: "enforced_from",
      payAsYouGo: "pay_as_you_go",
      unavailableReason: "unavailable_reason",
    },
  },
  { additionalProperties: s.json() },
);
