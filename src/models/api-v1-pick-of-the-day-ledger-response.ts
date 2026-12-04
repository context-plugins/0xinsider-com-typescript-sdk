import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pickOfTheDayLedgerInternalSchema,
  pickOfTheDayLedgerSchema,
  type PickOfTheDayLedger,
} from "./pick-of-the-day-ledger.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1PickOfTheDayLedgerResponse = {
  /** @default "pick_of_the_day_ledger" */
  object?: "pick_of_the_day_ledger";
  /**
   * The commitment ledger: every published pick, ascending, in the state its commitment is actually
   * in. The counts are derived from entries in the same pass that builds it.
   */
  data: PickOfTheDayLedger;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1PickOfTheDayLedgerResponseProperties: s.Shape<ApiV1PickOfTheDayLedgerResponse> = {
  object: s.defaulted(s.literal("pick_of_the_day_ledger"), "pick_of_the_day_ledger"),
  data: pickOfTheDayLedgerInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1PickOfTheDayLedgerResponseInternalSchema: Schema<ApiV1PickOfTheDayLedgerResponse> =
  s.object<ApiV1PickOfTheDayLedgerResponse>(apiV1PickOfTheDayLedgerResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1PickOfTheDayLedgerResponseSchema: Schema<ApiV1PickOfTheDayLedgerResponse> = s.lazySchema(
  () =>
    s.object<ApiV1PickOfTheDayLedgerResponse>(
      {
        ...apiV1PickOfTheDayLedgerResponseProperties,
        data: pickOfTheDayLedgerSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
);
