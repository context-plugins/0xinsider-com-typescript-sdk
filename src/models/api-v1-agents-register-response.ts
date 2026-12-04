import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentRegistrationInternalSchema,
  agentRegistrationSchema,
  type AgentRegistration,
} from "./agent-registration.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1AgentsRegisterResponse = {
  /** @default "agent_registration" */
  object?: "agent_registration";
  /**
   * A sandbox key and the path to live access (#13959). Nothing is stored: the key cannot be listed
   * or revoked and does not expire. Register again for a new one.
   */
  data: AgentRegistration;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1AgentsRegisterResponseProperties: s.Shape<ApiV1AgentsRegisterResponse> = {
  object: s.defaulted(s.literal("agent_registration"), "agent_registration"),
  data: agentRegistrationInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1AgentsRegisterResponseInternalSchema: Schema<ApiV1AgentsRegisterResponse> =
  s.object<ApiV1AgentsRegisterResponse>(apiV1AgentsRegisterResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1AgentsRegisterResponseSchema: Schema<ApiV1AgentsRegisterResponse> = s.lazySchema(() =>
  s.object<ApiV1AgentsRegisterResponse>(
    {
      ...apiV1AgentsRegisterResponseProperties,
      data: agentRegistrationSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
