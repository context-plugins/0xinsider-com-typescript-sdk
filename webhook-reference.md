# Webhooks

> Source: [parseXinsiderCom0WebhookEvent](src/webhooks/xinsider-com0-webhook-event.ts)

## Usage

```ts
const webhookRequest = await WebhookRequest.fromRequest(request);

const event = parseXinsiderCom0WebhookEvent(webhookRequest);

if (event.isLargeTradeInsertedV2Request()) {
  // TODO: Handle 'event.payload' of type LargeTradeInsertedV2Request
} else if (event.isLargeTradesInsertedRequest()) {
  // TODO: Handle 'event.payload' of type LargeTradesInsertedRequest
} else if (event.isWhaleTradesInsertedRequest()) {
  // TODO: Handle 'event.payload' of type WhaleTradesInsertedRequest
} else if (event.isLiveSportsUpdatedRequest()) {
  // TODO: Handle 'event.payload' of type LiveSportsUpdatedRequest
} else if (event.isTraderSyncedRequest()) {
  // TODO: Handle 'event.payload' of type TraderSyncedRequest
} else if (event.isWhaleTraderSyncedRequest()) {
  // TODO: Handle 'event.payload' of type WhaleTraderSyncedRequest
} else if (event.isLargePositionsUpdatedRequest()) {
  // TODO: Handle 'event.payload' of type LargePositionsUpdatedRequest
} else if (event.isWalletGradeChangedRequest()) {
  // TODO: Handle 'event.payload' of type WalletGradeChangedRequest
} else if (event.isSuspiciousTradeFlaggedRequest()) {
  // TODO: Handle 'event.payload' of type SuspiciousTradeFlaggedRequest
} else if (event.isInsiderRadarFlagRaisedRequest()) {
  // TODO: Handle 'event.payload' of type InsiderRadarFlagRaisedRequest
} else if (event.isSharpMoneyFlowDetectedRequest()) {
  // TODO: Handle 'event.payload' of type SharpMoneyFlowDetectedRequest
} else if (event.isSmartMoneyFlowDetectedRequest()) {
  // TODO: Handle 'event.payload' of type SmartMoneyFlowDetectedRequest
} else if (event.isExportJobReadyRequest()) {
  // TODO: Handle 'event.payload' of type ExportJobReadyRequest
} else if (event.isExportJobFailedRequest()) {
  // TODO: Handle 'event.payload' of type ExportJobFailedRequest
} else if (event.isExportJobExpiredRequest()) {
  // TODO: Handle 'event.payload' of type ExportJobExpiredRequest
} else if (event.isExportJobCancelledRequest()) {
  // TODO: Handle 'event.payload' of type ExportJobCancelledRequest
} else {
  // TODO: Handle 'event' of type XinsiderCom0WebhookEvent, whose payload matches no listed event
}
```

<details>
<summary>large_trade_inserted_v2</summary>

<dl>
<dd>

### Description

<dl>
<dd>

One durable Polymarket large trade with a stable event ID and event-time trade facts. Filtered subscriptions receive matching trades without a follow-up feed request; replay uses GET /api/v1/events/feed/since with its own cursor.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[LargeTradeInsertedV2Request](src/models/large-trade-inserted-v2-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>large_trades_inserted</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires when new large trades are ingested. Successor spelling of whale_trades_inserted: the same event, delivered as `type: large_trades_inserted` to an endpoint that registered this name.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[LargeTradesInsertedRequest](src/models/large-trades-inserted-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>whale_trades_inserted</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires when new large trades are ingested. Deprecated spelling of large_trades_inserted: until its sunset on 2027-02-01 (#29352), an endpoint registered under this name keeps receiving `type: whale_trades_inserted`; subscribe to large_trades_inserted instead.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[WhaleTradesInsertedRequest](src/models/whale-trades-inserted-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>live_sports_updated</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires on a bounded per-game pulse when a live game's scores, status, period or live/ended state moves. At most one delivery per game per 20 seconds; a live or ended transition is never coalesced away; the game clock alone never fires one.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[LiveSportsUpdatedRequest](src/models/live-sports-updated-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>trader_synced</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires after a tracked trader finishes syncing and has a fresh grade. Successor spelling of whale_trader_synced: the same event, delivered as `type: trader_synced` to an endpoint that registered this name.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[TraderSyncedRequest](src/models/trader-synced-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>whale_trader_synced</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires after a tracked trader finishes syncing and has a fresh grade. Deprecated spelling of trader_synced: until its sunset on 2027-02-01 (#29352), an endpoint registered under this name keeps receiving `type: whale_trader_synced`; subscribe to trader_synced instead.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[WhaleTraderSyncedRequest](src/models/whale-trader-synced-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>large_positions_updated</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires when new large positions are detected or refreshed.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[LargePositionsUpdatedRequest](src/models/large-positions-updated-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>wallet_grade_changed</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires when a wallet's grade transitions on a Pass-2 re-grade.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[WalletGradeChangedRequest](src/models/wallet-grade-changed-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>suspicious_trade_flagged</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires the first time a trade's suspicion score crosses the flag threshold. Successor spelling of insider_radar_flag_raised: the same event, delivered as `type: suspicious_trade_flagged` to an endpoint that registered this name.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[SuspiciousTradeFlaggedRequest](src/models/suspicious-trade-flagged-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>insider_radar_flag_raised</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires the first time a trade's suspicion score crosses the flag threshold. Deprecated spelling of suspicious_trade_flagged: until its sunset on 2027-02-01 (#29352), an endpoint registered under this name keeps receiving `type: insider_radar_flag_raised`; subscribe to suspicious_trade_flagged instead.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[InsiderRadarFlagRaisedRequest](src/models/insider-radar-flag-raised-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>sharp_money_flow_detected</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires when ranked-trader net flow on a market crosses the sharp-money flow threshold (up or down). Successor spelling of smart_money_flow_detected: the same event, delivered as `type: sharp_money_flow_detected` to an endpoint that registered this name.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[SharpMoneyFlowDetectedRequest](src/models/sharp-money-flow-detected-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>smart_money_flow_detected</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires when ranked-trader net flow on a market crosses the sharp-money flow threshold (up or down). Deprecated spelling of sharp_money_flow_detected: until its sunset on 2027-02-01 (#29352), an endpoint registered under this name keeps receiving `type: smart_money_flow_detected`; subscribe to sharp_money_flow_detected instead.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[SmartMoneyFlowDetectedRequest](src/models/smart-money-flow-detected-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>export_job_ready</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires when an owner's asynchronous trader export is ready to download.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[ExportJobReadyRequest](src/models/export-job-ready-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>export_job_failed</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires when an owner's asynchronous trader export reaches a terminal failed state.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[ExportJobFailedRequest](src/models/export-job-failed-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>export_job_expired</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires when an owner's completed trader export reaches its retention boundary.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[ExportJobExpiredRequest](src/models/export-job-expired-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary>export_job_cancelled</summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires when an owner's asynchronous trader export stops because its owner cancelled it.

</dd>
</dl>

### Payload

<dl>
<dd>

<code>[ExportJobCancelledRequest](src/models/export-job-cancelled-request.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

