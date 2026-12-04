import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Omitted while the pick is pending; once it settles, why the site withdrew it from its track
 * record, or null when the pick counts. provider_game_cancelled: Polymarket marked the game
 * Cancelled while the pick was pending. published_after_kickoff: the pick was published at or after
 * its game started, including a suspended match that resumed later, so it was never a pre-game
 * pick; this can be set after the pick settled. A withdrawn pick stays here with its real outcome,
 * but the site's record leaves it out of every count and money figure.
 */
export const WithdrawalReason = {
  ProviderGameCancelled: "provider_game_cancelled",
  PublishedAfterKickoff: "published_after_kickoff",
} as const;
export type WithdrawalReason = (typeof WithdrawalReason)[keyof typeof WithdrawalReason] | (string & {});

export const withdrawalReasonSchema: EnumSchema<WithdrawalReason> =
  s.enumOf<WithdrawalReason>(WithdrawalReason);
