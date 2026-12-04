import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kind0XinsiderComMarketsApiSchema,
  type Kind0XinsiderComMarketsApi,
} from "./kind0-xinsider-com-markets-api.js";

/**
 * Source metadata for a trust-critical value. Providers and DB/read models own business truth;
 * clients should not infer missing provider facts from titles, slugs, zeros, or empty arrays.
 */
export type TrustSource = {
  kind: Kind0XinsiderComMarketsApi;
  /** Provider, table/read-model, cache, or service that owns the value. */
  owner: string;
  /** Provider field, DB column, or computed field name when applicable. */
  field?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustSourceSchema: Schema<TrustSource> = s.object<TrustSource>(
  {
    kind: kind0XinsiderComMarketsApiSchema,
    owner: s.string(),
    field: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
