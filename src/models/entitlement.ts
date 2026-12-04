import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paidDataAccessSchema, type PaidDataAccess } from "./paid-data-access.js";

export type Entitlement = {
  paidDataAccess: PaidDataAccess;
  /**
   * When paid data access is lapsed, the caller should renew the subscription; otherwise null.
   *
   * @default "renew_subscription"
   */
  recoveryAction?: "renew_subscription";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entitlementSchema: Schema<Entitlement> = s.object<Entitlement>(
  {
    paidDataAccess: paidDataAccessSchema,
    recoveryAction: s.defaulted(s.literal("renew_subscription"), "renew_subscription"),
    _keysMap: {
      paidDataAccess: "paid_data_access",
      recoveryAction: "recovery_action",
    },
  },
  { additionalProperties: s.json() },
);
