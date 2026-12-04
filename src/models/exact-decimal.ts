import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
 * decimal string and must be parsed with a decimal library; it is never a display string and must
 * not be converted through a binary float. `scale` is the source decimal scale. The field is
 * omitted when its source is unavailable.
 */
export type ExactDecimal = {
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

const exactDecimalProperties: s.Shape<ExactDecimal> = {
  value: s.string(),
  unit: s.string(),
  scale: s.int(),
  basis: s.string(),
};

export const exactDecimalInternalSchema: Schema<ExactDecimal> = s.object<ExactDecimal>(
  exactDecimalProperties,
  { additionalProperties: s.json() },
);

export const exactDecimalSchema: Schema<ExactDecimal> = s.lazySchema(() =>
  s.object<ExactDecimal>(
    {
      ...exactDecimalProperties,
      value: s.string().check(s.pattern("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?$")),
      scale: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
