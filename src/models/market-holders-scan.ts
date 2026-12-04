import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  source0XinsiderComMarketsApiSchema,
  type Source0XinsiderComMarketsApi,
} from "./source0-xinsider-com-markets-api.js";

export type MarketHoldersScan = {
  /**
   * `cached`: the shared holder snapshot, at most 180 s old at compute time. `live`: the provider
   * answered a fresh complete walk for this compute.
   */
  source: Source0XinsiderComMarketsApi;
  /**
   * Always true on a served roster. An incomplete or unstable scan is a 503, never a partial list.
   */
  complete: boolean;
  /** When the provider walk that produced the holder population finished. */
  fetchedAt: Date | null;
  /**
   * Every distinct wallet the complete walk saw with open shares, graded or not. The roster lists
   * the graded S/A/B subset.
   */
  walletCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketHoldersScanSchema: Schema<MarketHoldersScan> = s.object<MarketHoldersScan>(
  {
    source: source0XinsiderComMarketsApiSchema,
    complete: s.boolean(),
    fetchedAt: s.nullable(s.dateTime()),
    walletCount: s.int(),
    _keysMap: {
      fetchedAt: "fetched_at",
      walletCount: "wallet_count",
    },
  },
  { additionalProperties: s.json() },
);
