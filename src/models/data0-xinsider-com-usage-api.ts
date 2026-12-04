import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dailyUsageSchema, type DailyUsage } from "./daily-usage.js";
import { monthlyQuotaSchema, type MonthlyQuota } from "./monthly-quota.js";
import { rateLimitSchema, type RateLimit } from "./rate-limit.js";

export type Data0XinsiderComUsageApi = {
  rateLimit: RateLimit;
  /**
   * UTC-day usage count. Current V1 has no daily hard cap, so limit and remaining are null rather
   * than synthesized.
   */
  dailyUsage: DailyUsage;
  /**
   * The monthly request quota (#16111): where the account stands against the requests the current
   * Pro or Max plan includes per UTC calendar month. Reading it here spends nothing. null only when
   * the month's count could not be read for this response.
   */
  monthlyQuota: MonthlyQuota | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const data0XinsiderComUsageApiSchema: Schema<Data0XinsiderComUsageApi> =
  s.object<Data0XinsiderComUsageApi>(
    {
      rateLimit: rateLimitSchema,
      dailyUsage: dailyUsageSchema,
      monthlyQuota: s.nullable(s.lazy(() => monthlyQuotaSchema)),
      _keysMap: {
        rateLimit: "rate_limit",
        dailyUsage: "daily_usage",
        monthlyQuota: "monthly_quota",
      },
    },
    { additionalProperties: s.json() },
  );
