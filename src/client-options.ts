import type { OAuth2AuthorizationCodeCredentials, SecretProvider } from "./core/auth/credentials.js";
import type { OAuth2RefreshableTokenStrategy } from "./core/auth/oauth2-strategies.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Legacy default or named integration API key, or OAuth 2.1 access token, in the Authorization
   * header as `Bearer oxi_sk_live_...` or `Bearer oxi_at_...`. Default keys retain full access;
   * integration keys are limited to their approved read, webhooks, export and usage scopes and
   * expire within 90 days. All credentials share the owner's account limits. Data calls require an
   * active Pro subscription and return live data. A 401 carries WWW-Authenticate: Bearer
   * resource_metadata="https://api.0xinsider.com/.well-known/oauth-protected-resource" (RFC 6750
   * section 3, RFC 9728).
   *
   * @remarks
   * Unset, it is read from `XINSIDER_COM0_BEARER_AUTH`.
   */
  readonly bearerAuth?: SecretProvider | undefined;
  /**
   * OAuth 2.1 authorization code flow with PKCE S256 for apps and MCP clients acting for a user.
   * Public clients only (no client secret): register with RFC 7591 at
   * https://api.0xinsider.com/oauth/register or present an https client ID metadata document URL as
   * client_id. Authorization server metadata:
   * https://api.0xinsider.com/.well-known/oauth-authorization-server. The access token (oxi_at_...,
   * one hour) is sent as `Authorization: Bearer`; refresh tokens rotate on every use. A route
   * outside the token's scopes answers 403 insufficient_scope. Walkthrough:
   * https://0xinsider.com/auth.md.
   *
   * @remarks
   * The one token requests every scope this grant declares unless `scope` narrows it.
   *
   * It has no environment variable.
   */
  readonly oauth2?: OAuth2AuthorizationCodeCredentials | undefined;
  readonly oauth2Strategy?: OAuth2RefreshableTokenStrategy<OAuth2AuthorizationCodeCredentials> | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    /**
     * Production (live data). Authenticate with a live key (oxi_sk_live_...); requires an active
     * Pro subscription. A sandbox key (oxi_sk_test_...) is answered with 401 invalid_api_key and
     * error.reason sandbox_api_key.
     */
    default?: {
      baseUrl?: string;
    };
    /**
     * Production (live data). Authenticate with a live key (oxi_sk_live_...); requires an active
     * Pro subscription. A sandbox key (oxi_sk_test_...) is answered with 401 invalid_api_key and
     * error.reason sandbox_api_key.
     */
    secondary?: {
      baseUrl?: string;
    };
    /**
     * Production (live data). Authenticate with a live key (oxi_sk_live_...); requires an active
     * Pro subscription. A sandbox key (oxi_sk_test_...) is answered with 401 invalid_api_key and
     * error.reason sandbox_api_key.
     */
    authServer?: {
      baseUrl?: string;
    };
  };
};
