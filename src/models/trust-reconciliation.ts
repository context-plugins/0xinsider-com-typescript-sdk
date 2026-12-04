import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusTrustReconciliationSchema,
  type StatusTrustReconciliation,
} from "./status-trust-reconciliation.js";

/** How provider-owned facts were reconciled with stored/read-model values. */
export type TrustReconciliation = {
  status: StatusTrustReconciliation;
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustReconciliationSchema: Schema<TrustReconciliation> = s.object<TrustReconciliation>(
  {
    status: statusTrustReconciliationSchema,
    detail: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
