import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side0XinsiderComMarketsApiSchema,
  type Side0XinsiderComMarketsApi,
} from "./side0-xinsider-com-markets-api.js";

export type TopPosition = {
  id: string;
  address: string;
  username: string | null;
  grade: string | null;
  side: Side0XinsiderComMarketsApi;
  /**
   * The Polymarket CLOB token id (ERC1155 asset id, decimal string) for this outcome; null when
   * unavailable (e.g. unsynced markets).
   */
  tokenId: string | null;
  sizeUsd: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topPositionSchema: Schema<TopPosition> = s.object<TopPosition>(
  {
    id: s.string(),
    address: s.string(),
    username: s.nullable(s.string()),
    grade: s.nullable(s.string()),
    side: side0XinsiderComMarketsApiSchema,
    tokenId: s.nullable(s.string()),
    sizeUsd: s.float64(),
    _keysMap: {
      tokenId: "token_id",
      sizeUsd: "size_usd",
    },
  },
  { additionalProperties: s.json() },
);
