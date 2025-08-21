import type { Swapper, SwapperApi } from './types';
import { SwapperName } from './types';
export declare const QUOTE_TIMEOUT_MS = 60000;
export declare const TRADE_STATUS_POLL_INTERVAL_MILLISECONDS = 5000;
export declare const QUOTE_TIMEOUT_ERROR: import("./types").SwapErrorRight;
export declare const swappers: Record<SwapperName, (SwapperApi & Swapper) | undefined>;
export declare const getDefaultSlippageDecimalPercentageForSwapper: (swapperName: SwapperName | undefined) => string;
export declare const isAutoSlippageSupportedBySwapper: (swapperName: SwapperName) => boolean;
