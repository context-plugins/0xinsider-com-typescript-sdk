import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  status0XinsiderComMarketsApiSchema,
  type Status0XinsiderComMarketsApi,
} from "./status0-xinsider-com-markets-api.js";

/** Whether the described value or result set is complete for its stated contract. */
export type TrustCompleteness = {
  status: Status0XinsiderComMarketsApi;
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustCompletenessSchema: Schema<TrustCompleteness> = s.object<TrustCompleteness>(
  {
    status: status0XinsiderComMarketsApiSchema,
    detail: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
