import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { basisSchema, type Basis } from "./basis.js";

export type EdgeHunterPrice = {
  /** Provider probability as a decimal string. Keep its precision until display. */
  price: string;
  basis: Basis;
  /** Source observation clock in epoch milliseconds, represented as a string. */
  ts: string;
  /**
   * Backend validation clock in epoch milliseconds. Omitted when no current-source validation is
   * available.
   */
  validatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const edgeHunterPriceSchema: Schema<EdgeHunterPrice> = s.object<EdgeHunterPrice>(
  {
    price: s.string(),
    basis: basisSchema,
    ts: s.string(),
    validatedAt: s.optional(s.string()),
    _keysMap: {
      validatedAt: "validated_at",
    },
  },
  { additionalProperties: s.json() },
);
