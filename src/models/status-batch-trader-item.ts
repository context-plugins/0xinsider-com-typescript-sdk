import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusBatchTraderItem = {
  Ok: "ok",
  Error: "error",
} as const;
export type StatusBatchTraderItem =
  | (typeof StatusBatchTraderItem)[keyof typeof StatusBatchTraderItem]
  | (string & {});

export const statusBatchTraderItemSchema: EnumSchema<StatusBatchTraderItem> =
  s.enumOf<StatusBatchTraderItem>(StatusBatchTraderItem);
