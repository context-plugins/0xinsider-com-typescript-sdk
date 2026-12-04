import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusBatchMarketFlowItem = {
  Ok: "ok",
  Error: "error",
} as const;
export type StatusBatchMarketFlowItem =
  | (typeof StatusBatchMarketFlowItem)[keyof typeof StatusBatchMarketFlowItem]
  | (string & {});

export const statusBatchMarketFlowItemSchema: EnumSchema<StatusBatchMarketFlowItem> =
  s.enumOf<StatusBatchMarketFlowItem>(StatusBatchMarketFlowItem);
