import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liveAccessInternalSchema, liveAccessSchema, type LiveAccess } from "./live-access.js";
import { sandboxInternalSchema, sandboxSchema, type Sandbox } from "./sandbox.js";

/**
 * A sandbox key and the path to live access (#13959). Nothing is stored: the key cannot be listed
 * or revoked and does not expire. Register again for a new one.
 */
export type AgentRegistration = {
  /**
   * The sandbox key. Send it as Authorization: Bearer <api_key> to the sandbox. The last 8 hex
   * characters are a checksum (the first 4 bytes of SHA-256 over the rest of the key), so the
   * sandbox can tell a mistyped key from a real one. It is not a secret and unlocks no production
   * data.
   */
  apiKey: string;
  /** Always false: this key never reaches live data. @default false */
  livemode?: false;
  /** @default "sandbox" */
  environment?: "sandbox";
  createdAt: Date;
  sandbox: Sandbox;
  /**
   * What live data needs, and where each credential comes from. Both need a person: an account with
   * an active Pro subscription.
   */
  liveAccess: LiveAccess;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const agentRegistrationProperties: s.Shape<AgentRegistration> = {
  apiKey: s.string(),
  livemode: s.defaulted(s.literal(false), false),
  environment: s.defaulted(s.literal("sandbox"), "sandbox"),
  createdAt: s.dateTime(),
  sandbox: sandboxInternalSchema,
  liveAccess: liveAccessInternalSchema,
  _keysMap: {
    apiKey: "api_key",
    createdAt: "created_at",
    liveAccess: "live_access",
  },
};

export const agentRegistrationInternalSchema: Schema<AgentRegistration> = s.object<AgentRegistration>(
  agentRegistrationProperties,
  { additionalProperties: s.json() },
);

export const agentRegistrationSchema: Schema<AgentRegistration> = s.lazySchema(() =>
  s.object<AgentRegistration>(
    {
      ...agentRegistrationProperties,
      apiKey: s.string().check(s.pattern("^oxi_sk_test_[0-9a-f]{64}$")),
      sandbox: sandboxSchema,
      liveAccess: liveAccessSchema,
    },
    { additionalProperties: s.json() },
  ),
);
