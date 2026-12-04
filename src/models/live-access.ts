import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * What live data needs, and where each credential comes from. Both need a person: an account with
 * an active Pro subscription.
 */
export type LiveAccess = {
  /** The production V1 base URL. */
  apiBaseUrl: string;
  /** What a live credential needs, in one sentence. */
  requirement: string;
  /** Where a signed-in Pro user creates a live key (oxi_sk_live_). */
  apiKeysUrl: string;
  /** RFC 8414 authorization server metadata, for an OAuth 2.1 grant the user approves. */
  oauthAuthorizationServerMetadataUrl: string;
  /** RFC 7591 dynamic client registration for public OAuth clients. */
  oauthRegistrationEndpoint: string;
  /** The Pro plan. */
  pricingUrl: string;
  /** The authentication walkthrough for agents. */
  authGuideUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const liveAccessProperties: s.Shape<LiveAccess> = {
  apiBaseUrl: s.string(),
  requirement: s.string(),
  apiKeysUrl: s.string(),
  oauthAuthorizationServerMetadataUrl: s.string(),
  oauthRegistrationEndpoint: s.string(),
  pricingUrl: s.string(),
  authGuideUrl: s.string(),
  _keysMap: {
    apiBaseUrl: "api_base_url",
    apiKeysUrl: "api_keys_url",
    oauthAuthorizationServerMetadataUrl: "oauth_authorization_server_metadata_url",
    oauthRegistrationEndpoint: "oauth_registration_endpoint",
    pricingUrl: "pricing_url",
    authGuideUrl: "auth_guide_url",
  },
};

export const liveAccessInternalSchema: Schema<LiveAccess> = s.object<LiveAccess>(liveAccessProperties, {
  additionalProperties: s.json(),
});

export const liveAccessSchema: Schema<LiveAccess> = s.lazySchema(() =>
  s.object<LiveAccess>(
    {
      ...liveAccessProperties,
      apiBaseUrl: s.string().check(s.url()),
      apiKeysUrl: s.string().check(s.url()),
      oauthAuthorizationServerMetadataUrl: s.string().check(s.url()),
      oauthRegistrationEndpoint: s.string().check(s.url()),
      pricingUrl: s.string().check(s.url()),
      authGuideUrl: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
