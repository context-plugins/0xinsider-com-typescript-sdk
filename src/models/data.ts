import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialKindSchema, type CredentialKind } from "./credential-kind.js";
import { entitlementSchema, type Entitlement } from "./entitlement.js";

export type Data = {
  userId: number;
  credentialId: number;
  /**
   * The kind of credential that made the request: api_key is a full-access developer key,
   * oauth_grant an OAuth access token, integration_key a named integration key with fixed scopes
   * created on https://0xinsider.com/developers. Before integration_key was added, these keys
   * reported oauth_grant.
   */
  credentialKind: CredentialKind;
  /**
   * The credential is currently valid; revoked, expired or unknown credentials are rejected.
   *
   * @default "active"
   */
  credentialStatus?: "active";
  entitlement: Entitlement;
  /** The scopes an OAuth grant or integration key carries; null for full developer-key access. */
  scopes: string[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSchema: Schema<Data> = s.object<Data>(
  {
    userId: s.int(),
    credentialId: s.int(),
    credentialKind: credentialKindSchema,
    credentialStatus: s.defaulted(s.literal("active"), "active"),
    entitlement: entitlementSchema,
    scopes: s.nullable(s.array(s.string())),
    _keysMap: {
      userId: "user_id",
      credentialId: "credential_id",
      credentialKind: "credential_kind",
      credentialStatus: "credential_status",
    },
  },
  { additionalProperties: s.json() },
);
