import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  suspiciousTradeInternalSchema,
  suspiciousTradeSchema,
  type SuspiciousTrade,
} from "./suspicious-trade.js";

export type ApiV1InsiderRadarResponseGetInsiderRadarFlag = {
  /** @default "radar_flag" */
  object?: "radar_flag";
  data: SuspiciousTrade;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1InsiderRadarResponseGetInsiderRadarFlagProperties: s.Shape<ApiV1InsiderRadarResponseGetInsiderRadarFlag> =
  {
    object: s.defaulted(s.literal("radar_flag"), "radar_flag"),
    data: suspiciousTradeInternalSchema,
    meta: responseMetaInternalSchema,
  };

export const apiV1InsiderRadarResponseGetInsiderRadarFlagInternalSchema: Schema<ApiV1InsiderRadarResponseGetInsiderRadarFlag> =
  s.object<ApiV1InsiderRadarResponseGetInsiderRadarFlag>(
    apiV1InsiderRadarResponseGetInsiderRadarFlagProperties,
    { additionalProperties: s.json() },
  );

export const apiV1InsiderRadarResponseGetInsiderRadarFlagSchema: Schema<ApiV1InsiderRadarResponseGetInsiderRadarFlag> =
  s.lazySchema(() =>
    s.object<ApiV1InsiderRadarResponseGetInsiderRadarFlag>(
      {
        ...apiV1InsiderRadarResponseGetInsiderRadarFlagProperties,
        data: suspiciousTradeSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
