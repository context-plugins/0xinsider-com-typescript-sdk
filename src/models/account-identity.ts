import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSchema, type Data } from "./data.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type AccountIdentity = {
  /** @default "account" */
  object?: "account";
  data: Data;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const accountIdentityProperties: s.Shape<AccountIdentity> = {
  object: s.defaulted(s.literal("account"), "account"),
  data: dataSchema,
  meta: responseMetaInternalSchema,
};

export const accountIdentityInternalSchema: Schema<AccountIdentity> = s.object<AccountIdentity>(
  accountIdentityProperties,
  { additionalProperties: s.json() },
);

export const accountIdentitySchema: Schema<AccountIdentity> = s.lazySchema(() =>
  s.object<AccountIdentity>(
    {
      ...accountIdentityProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
