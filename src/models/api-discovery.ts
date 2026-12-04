import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiDiscovery = {
  /** Canonical API origin for public V1 requests. */
  apiBaseUrl: string;
  /** Full agent-readable API reference. */
  docsUrl: string;
  /** Canonical web-origin OpenAPI JSON document. */
  openapiUrl: string;
  /** Unauthenticated API health endpoint. */
  healthUrl: string;
  /**
   * @default "Bearer API key required for data endpoints; discovery (/api/v1), health, coverage
   * (/api/v1/coverage, and its deprecated alias /api/v1/platforms), the Pick of the Day commitment
   * ledger (/api/v1/pick-of-the-day/ledger), and the MCP handshake (initialize, ping, tools/list on
   * /api/v1/mcp) are public. A 401 carries WWW-Authenticate with the resource_metadata URL."
   */
  authentication?: "Bearer API key required for data endpoints; discovery (/api/v1), health, coverage (/api/v1/coverage, and its deprecated alias /api/v1/platforms), the Pick of the Day commitment ledger (/api/v1/pick-of-the-day/ledger), and the MCP handshake (initialize, ping, tools/list on /api/v1/mcp) are public. A 401 carries WWW-Authenticate with the resource_metadata URL.";
  /**
   * RFC 9728 protected-resource metadata for the API origin: the document every V1 401 names in its
   * WWW-Authenticate challenge (resource, bearer_methods_supported, resource_documentation). The
   * remote MCP server has its own document at /.well-known/oauth-protected-resource/api/v1/mcp.
   */
  protectedResourceMetadataUrl: string;
  /**
   * The complete authenticated route index: one entry per authenticated route this spec documents,
   * in "<METHOD> <path>" form, not a representative subset. GET /api/v1 is the unauthenticated
   * entrypoint an agent hits first, so it hands back the whole authenticated surface rather than a
   * sample the caller would have to guess around. The example on GET /api/v1 is abridged for
   * readability -- the live response returns all of them. Kept in lockstep with this spec by
   * review: it is a hand-maintained const in backend/src/api_v1/discovery.rs and no automated check
   * compares the two, so treat this spec as authoritative if they ever disagree.
   */
  authenticatedRoutes: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiDiscoveryProperties: s.Shape<ApiDiscovery> = {
  apiBaseUrl: s.string(),
  docsUrl: s.string(),
  openapiUrl: s.string(),
  healthUrl: s.string(),
  authentication: s.defaulted(
    s.literal(
      "Bearer API key required for data endpoints; discovery (/api/v1), health, coverage (/api/v1/coverage, and its deprecated alias /api/v1/platforms), the Pick of the Day commitment ledger (/api/v1/pick-of-the-day/ledger), and the MCP handshake (initialize, ping, tools/list on /api/v1/mcp) are public. A 401 carries WWW-Authenticate with the resource_metadata URL.",
    ),
    "Bearer API key required for data endpoints; discovery (/api/v1), health, coverage (/api/v1/coverage, and its deprecated alias /api/v1/platforms), the Pick of the Day commitment ledger (/api/v1/pick-of-the-day/ledger), and the MCP handshake (initialize, ping, tools/list on /api/v1/mcp) are public. A 401 carries WWW-Authenticate with the resource_metadata URL.",
  ),
  protectedResourceMetadataUrl: s.string(),
  authenticatedRoutes: s.array(s.string()),
  _keysMap: {
    apiBaseUrl: "api_base_url",
    docsUrl: "docs_url",
    openapiUrl: "openapi_url",
    healthUrl: "health_url",
    protectedResourceMetadataUrl: "protected_resource_metadata_url",
    authenticatedRoutes: "authenticated_routes",
  },
};

export const apiDiscoveryInternalSchema: Schema<ApiDiscovery> = s.object<ApiDiscovery>(
  apiDiscoveryProperties,
  { additionalProperties: s.json() },
);

export const apiDiscoverySchema: Schema<ApiDiscovery> = s.lazySchema(() =>
  s.object<ApiDiscovery>(
    {
      ...apiDiscoveryProperties,
      apiBaseUrl: s.string().check(s.url()),
      docsUrl: s.string().check(s.url()),
      openapiUrl: s.string().check(s.url()),
      healthUrl: s.string().check(s.url()),
      protectedResourceMetadataUrl: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
