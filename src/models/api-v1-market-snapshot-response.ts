import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketSnapshotInternalSchema,
  marketSnapshotSchema,
  type MarketSnapshot,
} from "./market-snapshot.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1MarketSnapshotResponse = {
  /** @default "market_snapshot" */
  object?: "market_snapshot";
  data: MarketSnapshot;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketSnapshotResponseProperties: s.Shape<ApiV1MarketSnapshotResponse> = {
  object: s.defaulted(s.literal("market_snapshot"), "market_snapshot"),
  data: marketSnapshotInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1MarketSnapshotResponseInternalSchema: Schema<ApiV1MarketSnapshotResponse> =
  s.object<ApiV1MarketSnapshotResponse>(apiV1MarketSnapshotResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketSnapshotResponseSchema: Schema<ApiV1MarketSnapshotResponse> = s.lazySchema(() =>
  s.object<ApiV1MarketSnapshotResponse>(
    {
      ...apiV1MarketSnapshotResponseProperties,
      data: marketSnapshotSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
