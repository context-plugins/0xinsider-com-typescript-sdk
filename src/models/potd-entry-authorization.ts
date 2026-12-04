import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outcomeIndexSchema, type OutcomeIndex } from "./outcome-index.js";
import { policyVersionSchema, type PolicyVersion } from "./policy-version.js";

/**
 * Returned entry permission bound to the named market, token and outcome. Honor the immutable
 * max_entry_price and expires_at, and quote a current executable book for the actual stake. The
 * submitted order price must remain within the returned limit; fills may be lower. Fees are
 * separate, and this grant does not guarantee liquidity, execution or positive expected value.
 */
export type PotdEntryAuthorization = {
  /** @default 1 */
  version?: 1;
  authorizationId: string;
  /**
   * Identifier for the policy recorded with this authorization. It does not replace the returned
   * max_entry_price or expires_at. Existing grants retain their recorded values.
   */
  policyVersion: PolicyVersion;
  conditionId: string;
  tokenId: string;
  outcomeIndex: OutcomeIndex;
  /** Canonical sport bucket, not display_category. */
  category: string;
  /** Exact provider parent event ID, or provider event ID when no parent exists. */
  canonicalEventId: string;
  /**
   * Maximum authorized order price as an exact decimal string, excluding fees. Quote a current
   * executable book for the actual stake and keep the submitted order price at or below this bound.
   * Actual fills may be lower; this limit does not guarantee a fill or define fair probability.
   */
  maxEntryPrice: string;
  /**
   * Selected-token best ask from the recorded reference book at issuance. This is a reference
   * quote, not the authorized order-price limit; use max_entry_price for that limit.
   */
  referenceBestAsk: string;
  referenceBookHash: string;
  referenceBookAt: Date;
  issuedAt: Date;
  /**
   * Authorization expiry timestamp. Existing grants do not extend; an expired authorization cannot
   * authorize a new automated entry.
   */
  expiresAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const potdEntryAuthorizationSchema: Schema<PotdEntryAuthorization> = s.object<PotdEntryAuthorization>(
  {
    version: s.defaulted(s.literal(1), 1),
    authorizationId: s.string(),
    policyVersion: policyVersionSchema,
    conditionId: s.string(),
    tokenId: s.string(),
    outcomeIndex: outcomeIndexSchema,
    category: s.string(),
    canonicalEventId: s.string(),
    maxEntryPrice: s.string(),
    referenceBestAsk: s.string(),
    referenceBookHash: s.string(),
    referenceBookAt: s.dateTime(),
    issuedAt: s.dateTime(),
    expiresAt: s.dateTime(),
    _keysMap: {
      authorizationId: "authorization_id",
      policyVersion: "policy_version",
      conditionId: "condition_id",
      tokenId: "token_id",
      outcomeIndex: "outcome_index",
      canonicalEventId: "canonical_event_id",
      maxEntryPrice: "max_entry_price",
      referenceBestAsk: "reference_best_ask",
      referenceBookHash: "reference_book_hash",
      referenceBookAt: "reference_book_at",
      issuedAt: "issued_at",
      expiresAt: "expires_at",
    },
  },
  { additionalProperties: s.json() },
);
