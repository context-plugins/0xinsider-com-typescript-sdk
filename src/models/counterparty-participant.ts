import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  counterpartyMatchBreakdownSchema,
  type CounterpartyMatchBreakdown,
} from "./counterparty-match-breakdown.js";
import { identityStatusSchema, type IdentityStatus } from "./identity-status.js";

export type CounterpartyParticipant = {
  counterpartyKey: string;
  /** Lowercase Polygon wallet from the exact OrderFilled log. */
  executionWallet: string;
  identityStatus: IdentityStatus;
  resolvedUserId?: string;
  walletFamily?: string;
  resolutionBlock?: number;
  resolutionSource?: string;
  displayName?: string;
  grade?: string;
  /**
   * Latest nonfuture recorded wallet-wide trade time for the tracked trader supplying this
   * participant's grade. Omitted when unavailable; not the receipt time or the owner EOA's
   * activity. Trader context is read with the response and is not frozen by execution membership
   * snapshots.
   */
  lastTradedAt?: Date;
  /**
   * 0xinsider profile path segment for this participant, present only when the execution wallet has
   * a tracked trader: `@<username>` when that username resolves to the trader alone, otherwise the
   * trader's lowercase wallet. Percent-encode the part after `@` and append to
   * `https://0xinsider.com/profile/`.
   */
  profileSegment?: string;
  makerFillCount: number;
  /** Exact decimal shares. */
  filledShares: string;
  /** Exact decimal USDC amount. */
  filledUsdc: string;
  /** Participant share of the exact execution, from 0 through 100. */
  sharePct: string;
  matchBreakdown: CounterpartyMatchBreakdown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const counterpartyParticipantSchema: Schema<CounterpartyParticipant> =
  s.object<CounterpartyParticipant>(
    {
      counterpartyKey: s.string(),
      executionWallet: s.string(),
      identityStatus: identityStatusSchema,
      resolvedUserId: s.optional(s.string()),
      walletFamily: s.optional(s.string()),
      resolutionBlock: s.optional(s.int()),
      resolutionSource: s.optional(s.string()),
      displayName: s.optional(s.string()),
      grade: s.optional(s.string()),
      lastTradedAt: s.optional(s.dateTime()),
      profileSegment: s.optional(s.string()),
      makerFillCount: s.int(),
      filledShares: s.string(),
      filledUsdc: s.string(),
      sharePct: s.string(),
      matchBreakdown: s.array(s.lazy(() => counterpartyMatchBreakdownSchema)),
      _keysMap: {
        counterpartyKey: "counterparty_key",
        executionWallet: "execution_wallet",
        identityStatus: "identity_status",
        resolvedUserId: "resolved_user_id",
        walletFamily: "wallet_family",
        resolutionBlock: "resolution_block",
        resolutionSource: "resolution_source",
        displayName: "display_name",
        lastTradedAt: "last_traded_at",
        profileSegment: "profile_segment",
        makerFillCount: "maker_fill_count",
        filledShares: "filled_shares",
        filledUsdc: "filled_usdc",
        sharePct: "share_pct",
        matchBreakdown: "match_breakdown",
      },
    },
    { additionalProperties: s.json() },
  );
