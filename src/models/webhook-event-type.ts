import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const WebhookEventType = {
  LargeTradeInsertedV2: "large_trade_inserted_v2",
  LargeTradesInserted: "large_trades_inserted",
  WhaleTradesInserted: "whale_trades_inserted",
  LiveSportsUpdated: "live_sports_updated",
  TraderSynced: "trader_synced",
  WhaleTraderSynced: "whale_trader_synced",
  LargePositionsUpdated: "large_positions_updated",
  WalletGradeChanged: "wallet_grade_changed",
  SuspiciousTradeFlagged: "suspicious_trade_flagged",
  InsiderRadarFlagRaised: "insider_radar_flag_raised",
  SharpMoneyFlowDetected: "sharp_money_flow_detected",
  SmartMoneyFlowDetected: "smart_money_flow_detected",
  ExportJobReady: "export_job_ready",
  ExportJobFailed: "export_job_failed",
  ExportJobExpired: "export_job_expired",
  ExportJobCancelled: "export_job_cancelled",
} as const;
export type WebhookEventType = (typeof WebhookEventType)[keyof typeof WebhookEventType] | (string & {});

export const webhookEventTypeSchema: EnumSchema<WebhookEventType> =
  s.enumOf<WebhookEventType>(WebhookEventType);
