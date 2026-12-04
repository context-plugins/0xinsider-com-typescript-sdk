import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusBackgroundJobs = {
  Ok: "ok",
  Degraded: "degraded",
  Down: "down",
  NotChecked: "not_checked",
} as const;
export type StatusBackgroundJobs =
  | (typeof StatusBackgroundJobs)[keyof typeof StatusBackgroundJobs]
  | (string & {});

export const statusBackgroundJobsSchema: EnumSchema<StatusBackgroundJobs> =
  s.enumOf<StatusBackgroundJobs>(StatusBackgroundJobs);
