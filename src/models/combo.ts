import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comboLegInternalSchema, comboLegSchema, type ComboLeg } from "./combo-leg.js";
import { statusSchema, type Status } from "./status.js";
import { totalsSchema, type Totals } from "./unions/totals.js";
import { windowComboSchema, type WindowCombo } from "./unions/window-combo.js";

export type Combo = {
  /**
   * Combo identifier: 0x followed by 62 lowercase hex characters. This differs from a binary market
   * condition ID.
   */
  conditionId: string;
  legCount: number | null;
  preparedAt: Date | null;
  /** Whether the preparation event has been indexed. */
  legsKnown: boolean;
  legs: ComboLeg[];
  window: WindowCombo;
  totals: Totals;
  /** Result of the YES conjunction, independent of the wallet side or its P&L. */
  status: Status;
  /** Reason the conjunction result cannot be verified, when unknown. */
  statusReason: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const comboProperties: s.Shape<Combo> = {
  conditionId: s.string(),
  legCount: s.nullable(s.int()),
  preparedAt: s.nullable(s.dateTime()),
  legsKnown: s.boolean(),
  legs: s.array(s.lazy(() => comboLegInternalSchema)),
  window: windowComboSchema,
  totals: totalsSchema,
  status: statusSchema,
  statusReason: s.nullable(s.string()),
  _keysMap: {
    conditionId: "condition_id",
    legCount: "leg_count",
    preparedAt: "prepared_at",
    legsKnown: "legs_known",
    statusReason: "status_reason",
  },
};

export const comboInternalSchema: Schema<Combo> = s.object<Combo>(comboProperties, {
  additionalProperties: s.json(),
});

export const comboSchema: Schema<Combo> = s.lazySchema(() =>
  s.object<Combo>(
    {
      ...comboProperties,
      conditionId: s.string().check(s.pattern("^0x[0-9a-f]{62}$")),
      legs: s.array(s.lazy(() => comboLegSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
