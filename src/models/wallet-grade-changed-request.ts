import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { walletGradeChangedDataSchema, type WalletGradeChangedData } from "./wallet-grade-changed-data.js";

export type WalletGradeChangedRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "wallet_grade_changed" */
  type?: "wallet_grade_changed";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /** `wallet_grade_changed` data (Pro and Max): a tracked wallet's grade moved on a re-grade. */
  data: WalletGradeChangedData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const walletGradeChangedRequestSchema: Schema<WalletGradeChangedRequest> =
  s.object<WalletGradeChangedRequest>(
    {
      id: s.string(),
      type: s.defaulted(s.literal("wallet_grade_changed"), "wallet_grade_changed"),
      createdAt: s.dateTime(),
      data: walletGradeChangedDataSchema,
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
