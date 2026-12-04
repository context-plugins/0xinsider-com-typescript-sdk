import * as s from "../core/validation/index.js";
import { readWebhookBody } from "../core/webhooks/webhook-event-parser.js";
import type { WebhookRequest } from "../core/webhooks/webhook-request.js";
import {
  exportJobCancelledRequestSchema,
  type ExportJobCancelledRequest,
} from "../models/export-job-cancelled-request.js";
import {
  exportJobExpiredRequestSchema,
  type ExportJobExpiredRequest,
} from "../models/export-job-expired-request.js";
import {
  exportJobFailedRequestSchema,
  type ExportJobFailedRequest,
} from "../models/export-job-failed-request.js";
import {
  exportJobReadyRequestSchema,
  type ExportJobReadyRequest,
} from "../models/export-job-ready-request.js";
import {
  insiderRadarFlagRaisedRequestSchema,
  type InsiderRadarFlagRaisedRequest,
} from "../models/insider-radar-flag-raised-request.js";
import {
  largePositionsUpdatedRequestSchema,
  type LargePositionsUpdatedRequest,
} from "../models/large-positions-updated-request.js";
import {
  largeTradeInsertedV2RequestSchema,
  type LargeTradeInsertedV2Request,
} from "../models/large-trade-inserted-v2-request.js";
import {
  largeTradesInsertedRequestSchema,
  type LargeTradesInsertedRequest,
} from "../models/large-trades-inserted-request.js";
import {
  liveSportsUpdatedRequestSchema,
  type LiveSportsUpdatedRequest,
} from "../models/live-sports-updated-request.js";
import {
  sharpMoneyFlowDetectedRequestSchema,
  type SharpMoneyFlowDetectedRequest,
} from "../models/sharp-money-flow-detected-request.js";
import {
  smartMoneyFlowDetectedRequestSchema,
  type SmartMoneyFlowDetectedRequest,
} from "../models/smart-money-flow-detected-request.js";
import {
  suspiciousTradeFlaggedRequestSchema,
  type SuspiciousTradeFlaggedRequest,
} from "../models/suspicious-trade-flagged-request.js";
import { traderSyncedRequestSchema, type TraderSyncedRequest } from "../models/trader-synced-request.js";
import {
  walletGradeChangedRequestSchema,
  type WalletGradeChangedRequest,
} from "../models/wallet-grade-changed-request.js";
import {
  whaleTraderSyncedRequestSchema,
  type WhaleTraderSyncedRequest,
} from "../models/whale-trader-synced-request.js";
import {
  whaleTradesInsertedRequestSchema,
  type WhaleTradesInsertedRequest,
} from "../models/whale-trades-inserted-request.js";

type XinsiderCom0EventPayload =
  | LargeTradeInsertedV2Request
  | LargeTradesInsertedRequest
  | WhaleTradesInsertedRequest
  | LiveSportsUpdatedRequest
  | TraderSyncedRequest
  | WhaleTraderSyncedRequest
  | LargePositionsUpdatedRequest
  | WalletGradeChangedRequest
  | SuspiciousTradeFlaggedRequest
  | InsiderRadarFlagRaisedRequest
  | SharpMoneyFlowDetectedRequest
  | SmartMoneyFlowDetectedRequest
  | ExportJobReadyRequest
  | ExportJobFailedRequest
  | ExportJobExpiredRequest
  | ExportJobCancelledRequest
  | Record<string, unknown>;

const xinsiderCom0EventPayloadSchema = s.bestFit<XinsiderCom0EventPayload>([
  largeTradeInsertedV2RequestSchema,
  largeTradesInsertedRequestSchema,
  whaleTradesInsertedRequestSchema,
  liveSportsUpdatedRequestSchema,
  traderSyncedRequestSchema,
  whaleTraderSyncedRequestSchema,
  largePositionsUpdatedRequestSchema,
  walletGradeChangedRequestSchema,
  suspiciousTradeFlaggedRequestSchema,
  insiderRadarFlagRaisedRequestSchema,
  sharpMoneyFlowDetectedRequestSchema,
  smartMoneyFlowDetectedRequestSchema,
  exportJobReadyRequestSchema,
  exportJobFailedRequestSchema,
  exportJobExpiredRequestSchema,
  exportJobCancelledRequestSchema,
]);

export class XinsiderCom0WebhookEvent<out P extends XinsiderCom0EventPayload = XinsiderCom0EventPayload> {
  readonly payload: P;

  constructor(payload: P) {
    this.payload = payload;
  }

  /**
   * One durable Polymarket large trade with a stable event ID and event-time trade facts. Filtered
   * subscriptions receive matching trades without a follow-up feed request; replay uses GET
   * /api/v1/events/feed/since with its own cursor.
   */
  isLargeTradeInsertedV2Request(): this is XinsiderCom0WebhookEvent<LargeTradeInsertedV2Request> {
    return largeTradeInsertedV2RequestSchema.matches(this.payload);
  }

  /**
   * Fires when new large trades are ingested. Successor spelling of whale_trades_inserted: the same
   * event, delivered as `type: large_trades_inserted` to an endpoint that registered this name.
   */
  isLargeTradesInsertedRequest(): this is XinsiderCom0WebhookEvent<LargeTradesInsertedRequest> {
    return largeTradesInsertedRequestSchema.matches(this.payload);
  }

  /**
   * Fires when new large trades are ingested. Deprecated spelling of large_trades_inserted: until
   * its sunset on 2027-02-01 (#29352), an endpoint registered under this name keeps receiving
   * `type: whale_trades_inserted`; subscribe to large_trades_inserted instead.
   */
  isWhaleTradesInsertedRequest(): this is XinsiderCom0WebhookEvent<WhaleTradesInsertedRequest> {
    return whaleTradesInsertedRequestSchema.matches(this.payload);
  }

  /**
   * Fires on a bounded per-game pulse when a live game's scores, status, period or live/ended state
   * moves. At most one delivery per game per 20 seconds; a live or ended transition is never
   * coalesced away; the game clock alone never fires one.
   */
  isLiveSportsUpdatedRequest(): this is XinsiderCom0WebhookEvent<LiveSportsUpdatedRequest> {
    return liveSportsUpdatedRequestSchema.matches(this.payload);
  }

  /**
   * Fires after a tracked trader finishes syncing and has a fresh grade. Successor spelling of
   * whale_trader_synced: the same event, delivered as `type: trader_synced` to an endpoint that
   * registered this name.
   */
  isTraderSyncedRequest(): this is XinsiderCom0WebhookEvent<TraderSyncedRequest> {
    return traderSyncedRequestSchema.matches(this.payload);
  }

  /**
   * Fires after a tracked trader finishes syncing and has a fresh grade. Deprecated spelling of
   * trader_synced: until its sunset on 2027-02-01 (#29352), an endpoint registered under this name
   * keeps receiving `type: whale_trader_synced`; subscribe to trader_synced instead.
   */
  isWhaleTraderSyncedRequest(): this is XinsiderCom0WebhookEvent<WhaleTraderSyncedRequest> {
    return whaleTraderSyncedRequestSchema.matches(this.payload);
  }

  /** Fires when new large positions are detected or refreshed. */
  isLargePositionsUpdatedRequest(): this is XinsiderCom0WebhookEvent<LargePositionsUpdatedRequest> {
    return largePositionsUpdatedRequestSchema.matches(this.payload);
  }

  /** Fires when a wallet's grade transitions on a Pass-2 re-grade. */
  isWalletGradeChangedRequest(): this is XinsiderCom0WebhookEvent<WalletGradeChangedRequest> {
    return walletGradeChangedRequestSchema.matches(this.payload);
  }

  /**
   * Fires the first time a trade's suspicion score crosses the flag threshold. Successor spelling
   * of insider_radar_flag_raised: the same event, delivered as `type: suspicious_trade_flagged` to
   * an endpoint that registered this name.
   */
  isSuspiciousTradeFlaggedRequest(): this is XinsiderCom0WebhookEvent<SuspiciousTradeFlaggedRequest> {
    return suspiciousTradeFlaggedRequestSchema.matches(this.payload);
  }

  /**
   * Fires the first time a trade's suspicion score crosses the flag threshold. Deprecated spelling
   * of suspicious_trade_flagged: until its sunset on 2027-02-01 (#29352), an endpoint registered
   * under this name keeps receiving `type: insider_radar_flag_raised`; subscribe to
   * suspicious_trade_flagged instead.
   */
  isInsiderRadarFlagRaisedRequest(): this is XinsiderCom0WebhookEvent<InsiderRadarFlagRaisedRequest> {
    return insiderRadarFlagRaisedRequestSchema.matches(this.payload);
  }

  /**
   * Fires when ranked-trader net flow on a market crosses the sharp-money flow threshold (up or
   * down). Successor spelling of smart_money_flow_detected: the same event, delivered as `type:
   * sharp_money_flow_detected` to an endpoint that registered this name.
   */
  isSharpMoneyFlowDetectedRequest(): this is XinsiderCom0WebhookEvent<SharpMoneyFlowDetectedRequest> {
    return sharpMoneyFlowDetectedRequestSchema.matches(this.payload);
  }

  /**
   * Fires when ranked-trader net flow on a market crosses the sharp-money flow threshold (up or
   * down). Deprecated spelling of sharp_money_flow_detected: until its sunset on 2027-02-01
   * (#29352), an endpoint registered under this name keeps receiving `type:
   * smart_money_flow_detected`; subscribe to sharp_money_flow_detected instead.
   */
  isSmartMoneyFlowDetectedRequest(): this is XinsiderCom0WebhookEvent<SmartMoneyFlowDetectedRequest> {
    return smartMoneyFlowDetectedRequestSchema.matches(this.payload);
  }

  /** Fires when an owner's asynchronous trader export is ready to download. */
  isExportJobReadyRequest(): this is XinsiderCom0WebhookEvent<ExportJobReadyRequest> {
    return exportJobReadyRequestSchema.matches(this.payload);
  }

  /** Fires when an owner's asynchronous trader export reaches a terminal failed state. */
  isExportJobFailedRequest(): this is XinsiderCom0WebhookEvent<ExportJobFailedRequest> {
    return exportJobFailedRequestSchema.matches(this.payload);
  }

  /** Fires when an owner's completed trader export reaches its retention boundary. */
  isExportJobExpiredRequest(): this is XinsiderCom0WebhookEvent<ExportJobExpiredRequest> {
    return exportJobExpiredRequestSchema.matches(this.payload);
  }

  /** Fires when an owner's asynchronous trader export stops because its owner cancelled it. */
  isExportJobCancelledRequest(): this is XinsiderCom0WebhookEvent<ExportJobCancelledRequest> {
    return exportJobCancelledRequestSchema.matches(this.payload);
  }
}

export function parseXinsiderCom0WebhookEvent(request: WebhookRequest): XinsiderCom0WebhookEvent {
  return new XinsiderCom0WebhookEvent(xinsiderCom0EventPayloadSchema.decode(readWebhookBody(request)));
}
