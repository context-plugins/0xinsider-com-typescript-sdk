import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusTrustReconciliation = {
  ProviderBacked: "provider_backed",
  DbMirror: "db_mirror",
  Computed: "computed",
  Partial: "partial",
  NotApplicable: "not_applicable",
  Unavailable: "unavailable",
} as const;
export type StatusTrustReconciliation =
  | (typeof StatusTrustReconciliation)[keyof typeof StatusTrustReconciliation]
  | (string & {});

export const statusTrustReconciliationSchema: EnumSchema<StatusTrustReconciliation> =
  s.enumOf<StatusTrustReconciliation>(StatusTrustReconciliation);
