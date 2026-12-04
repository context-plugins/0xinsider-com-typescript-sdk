import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { comboLiveCountSchema, type ComboLiveCount } from "../combo-live-count.js";

export type Live = ComboLiveCount;

export const liveSchema: Schema<Live> = s.of<Live>(s.union([s.lazy(() => comboLiveCountSchema)]));
