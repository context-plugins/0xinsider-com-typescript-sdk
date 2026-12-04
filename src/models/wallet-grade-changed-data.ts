import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  direction0XinsiderComWebhooksApiSchema,
  type Direction0XinsiderComWebhooksApi,
} from "./direction0-xinsider-com-webhooks-api.js";
import { newGradeSchema, type NewGrade } from "./new-grade.js";
import { oldGradeSchema, type OldGrade } from "./old-grade.js";

/** `wallet_grade_changed` data (Pro and Max): a tracked wallet's grade moved on a re-grade. */
export type WalletGradeChangedData = {
  /** Lowercased proxy wallet address. */
  wallet: string;
  /** 0xinsider's numeric id for the wallet. */
  traderId: number;
  /** The grade before the move. Never equal to `new_grade`. */
  oldGrade: OldGrade;
  newGrade: NewGrade;
  /** `upgrade` when `new_grade` is better than `old_grade`, else `downgrade`. */
  direction: Direction0XinsiderComWebhooksApi;
  /** Cohort skill index that drove the grade, 0 to 1. */
  skillIndex: number;
  /** Final 0 to 100 score banded into the new grade. */
  finalScore: number;
  /** The ranking date of the re-grade. */
  date: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const walletGradeChangedDataSchema: Schema<WalletGradeChangedData> = s.object<WalletGradeChangedData>(
  {
    wallet: s.string(),
    traderId: s.int(),
    oldGrade: oldGradeSchema,
    newGrade: newGradeSchema,
    direction: direction0XinsiderComWebhooksApiSchema,
    skillIndex: s.float64(),
    finalScore: s.float64(),
    date: s.dateOnly(),
    _keysMap: {
      traderId: "trader_id",
      oldGrade: "old_grade",
      newGrade: "new_grade",
      skillIndex: "skill_index",
      finalScore: "final_score",
    },
  },
  { additionalProperties: s.json() },
);
