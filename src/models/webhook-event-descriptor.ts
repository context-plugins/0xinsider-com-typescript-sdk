import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  status0XinsiderComWebhooksApiSchema,
  type Status0XinsiderComWebhooksApi,
} from "./status0-xinsider-com-webhooks-api.js";
import { webhookEventTypeSchema, type WebhookEventType } from "./webhook-event-type.js";

/**
 * Self-describing entry in the webhook event catalog: the event type a subscriber lists in
 * event_types, when it fires, the data payload shape, and whether it currently fires (active) or is
 * reserved (dormant, subscribable but not yet delivered). Pro-only event types
 * (large_trades_inserted, whale_trades_inserted, wallet_grade_changed, suspicious_trade_flagged,
 * insider_radar_flag_raised, sharp_money_flow_detected, smart_money_flow_detected) only deliver to
 * API keys on an active Pro subscription. Export lifecycle event types (export_job_ready,
 * export_job_failed, export_job_expired, export_job_cancelled) are owner-scoped to the API-key
 * account that created the export and contain no download URL; use the authorized export
 * status/download routes. Some entries are two spellings of one event: large_trades_inserted and
 * whale_trades_inserted, trader_synced and whale_trader_synced, suspicious_trade_flagged and
 * insider_radar_flag_raised, sharp_money_flow_detected and smart_money_flow_detected. Either
 * spelling subscribes, and an endpoint receives deliveries under the spelling it registered. The
 * deprecated spellings (whale_trades_inserted, whale_trader_synced, insider_radar_flag_raised,
 * smart_money_flow_detected) reach their sunset on 2027-02-01 (#29352); register the canonical
 * spelling.
 */
export type WebhookEventDescriptor = {
  id: WebhookEventType;
  /** One-line description of when the event fires. */
  description: string;
  /** Short description of the data payload object's shape. */
  payloadShape: string;
  /**
   * active: the event has a firing producer callsite. dormant: advertised and subscribable, but
   * does not yet enqueue any delivery.
   */
  status: Status0XinsiderComWebhooksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEventDescriptorSchema: Schema<WebhookEventDescriptor> = s.object<WebhookEventDescriptor>(
  {
    id: webhookEventTypeSchema,
    description: s.string(),
    payloadShape: s.string(),
    status: status0XinsiderComWebhooksApiSchema,
    _keysMap: {
      payloadShape: "payload_shape",
    },
  },
  { additionalProperties: s.json() },
);
