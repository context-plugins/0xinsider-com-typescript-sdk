import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The kind of credential that made the request: api_key is a full-access developer key, oauth_grant
 * an OAuth access token, integration_key a named integration key with fixed scopes created on
 * https://0xinsider.com/developers. Before integration_key was added, these keys reported
 * oauth_grant.
 */
export const CredentialKind = {
  ApiKey: "api_key",
  OauthGrant: "oauth_grant",
  IntegrationKey: "integration_key",
} as const;
export type CredentialKind = (typeof CredentialKind)[keyof typeof CredentialKind] | (string & {});

export const credentialKindSchema: EnumSchema<CredentialKind> = s.enumOf<CredentialKind>(CredentialKind);
