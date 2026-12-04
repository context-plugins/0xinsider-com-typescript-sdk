import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  edgeHunterSportFunnelReportInternalSchema,
  edgeHunterSportFunnelReportSchema,
  type EdgeHunterSportFunnelReport,
} from "./edge-hunter-sport-funnel-report.js";

/** Per-sport accountable funnel for the full observation snapshot, returned on every page. */
export type EdgeHunterFunnelReport = {
  sports: EdgeHunterSportFunnelReport[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterFunnelReportProperties: s.Shape<EdgeHunterFunnelReport> = {
  sports: s.array(s.lazy(() => edgeHunterSportFunnelReportInternalSchema)),
};

export const edgeHunterFunnelReportInternalSchema: Schema<EdgeHunterFunnelReport> =
  s.object<EdgeHunterFunnelReport>(edgeHunterFunnelReportProperties, { additionalProperties: s.json() });

export const edgeHunterFunnelReportSchema: Schema<EdgeHunterFunnelReport> = s.lazySchema(() =>
  s.object<EdgeHunterFunnelReport>(
    {
      ...edgeHunterFunnelReportProperties,
      sports: s.array(s.lazy(() => edgeHunterSportFunnelReportSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
