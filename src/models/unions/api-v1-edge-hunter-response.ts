import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  edgeHunterBoardResponseInternalSchema,
  edgeHunterBoardResponseSchema,
  type EdgeHunterBoardResponse,
} from "../edge-hunter-board-response.js";
import {
  edgeHunterObservationsResponseInternalSchema,
  edgeHunterObservationsResponseSchema,
  type EdgeHunterObservationsResponse,
} from "../edge-hunter-observations-response.js";
import {
  edgeHunterSignalsResponseInternalSchema,
  edgeHunterSignalsResponseSchema,
  type EdgeHunterSignalsResponse,
} from "../edge-hunter-signals-response.js";

export type ApiV1EdgeHunterResponse =
  | EdgeHunterObservationsResponse
  | EdgeHunterSignalsResponse
  | EdgeHunterBoardResponse;

export const apiV1EdgeHunterResponseInternalSchema: Schema<ApiV1EdgeHunterResponse> =
  s.of<ApiV1EdgeHunterResponse>(
    s.union([
      s.lazy(() => edgeHunterObservationsResponseInternalSchema),
      s.lazy(() => edgeHunterSignalsResponseInternalSchema),
      s.lazy(() => edgeHunterBoardResponseInternalSchema),
    ]),
  );

export const apiV1EdgeHunterResponseSchema: Schema<ApiV1EdgeHunterResponse> = s.lazySchema(() =>
  s.of<ApiV1EdgeHunterResponse>(
    s.union([
      s.lazy(() => edgeHunterObservationsResponseSchema),
      s.lazy(() => edgeHunterSignalsResponseSchema),
      s.lazy(() => edgeHunterBoardResponseSchema),
    ]),
  ),
);
