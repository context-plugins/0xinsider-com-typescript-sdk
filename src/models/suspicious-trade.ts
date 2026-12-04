import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  market0XinsiderComInsiderRadarApiSchema,
  type Market0XinsiderComInsiderRadarApi,
} from "./market0-xinsider-com-insider-radar-api.js";
import {
  scores0XinsiderComInsiderRadarApiSchema,
  type Scores0XinsiderComInsiderRadarApi,
} from "./scores0-xinsider-com-insider-radar-api.js";
import {
  trader0XinsiderComInsiderRadarApiSchema,
  type Trader0XinsiderComInsiderRadarApi,
} from "./trader0-xinsider-com-insider-radar-api.js";

export type SuspiciousTrade = {
  /** Prefixed ID (rf_...). */
  id: string;
  /** Stored score that met the live flag threshold. */
  suspicionScore: number;
  /** The live scorer persists one threshold class. @default "flag" */
  severity?: "flag";
  trader: Trader0XinsiderComInsiderRadarApi;
  market: Market0XinsiderComInsiderRadarApi;
  scores: Scores0XinsiderComInsiderRadarApi;
  /** Stored whale_alerts.suspicion_signals JSON from the scorer. */
  evidence: unknown;
  /** Stored trade timestamp. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const suspiciousTradeProperties: s.Shape<SuspiciousTrade> = {
  id: s.string(),
  suspicionScore: s.float64(),
  severity: s.defaulted(s.literal("flag"), "flag"),
  trader: trader0XinsiderComInsiderRadarApiSchema,
  market: market0XinsiderComInsiderRadarApiSchema,
  scores: scores0XinsiderComInsiderRadarApiSchema,
  evidence: s.unknown(),
  createdAt: s.dateTime(),
  _keysMap: {
    suspicionScore: "suspicion_score",
    createdAt: "created_at",
  },
};

export const suspiciousTradeInternalSchema: Schema<SuspiciousTrade> = s.object<SuspiciousTrade>(
  suspiciousTradeProperties,
  { additionalProperties: s.json() },
);

export const suspiciousTradeSchema: Schema<SuspiciousTrade> = s.lazySchema(() =>
  s.object<SuspiciousTrade>(
    {
      ...suspiciousTradeProperties,
      suspicionScore: s.float64().check(s.gte(60), s.lte(100)),
    },
    { additionalProperties: s.json() },
  ),
);
