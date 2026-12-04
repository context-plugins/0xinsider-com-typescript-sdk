import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Scores0XinsiderComInsiderRadarApi = {
  /** Null because the live scorer does not record this component. */
  timing: number | null;
  /** Null because the live scorer does not record this component. */
  edge: number | null;
  /** Numeric evidence.size when recorded; otherwise null. */
  size: number | null;
  /** Numeric evidence.fresh when recorded; otherwise null. */
  freshWallet: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scores0XinsiderComInsiderRadarApiSchema: Schema<Scores0XinsiderComInsiderRadarApi> =
  s.object<Scores0XinsiderComInsiderRadarApi>(
    {
      timing: s.nullable(s.float64()),
      edge: s.nullable(s.float64()),
      size: s.nullable(s.float64()),
      freshWallet: s.nullable(s.float64()),
      _keysMap: {
        freshWallet: "fresh_wallet",
      },
    },
    { additionalProperties: s.json() },
  );
