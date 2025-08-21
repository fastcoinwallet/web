export declare class SolanaLogsError extends Error {
    constructor(name: string);
}
export declare enum JUPITER_ERROR_PATTERNS {
    SLIPPAGE_TOLERANCE_EXCEEDED = "SlippageToleranceExceeded",
    JUPITER_SLIPPAGE_ERROR_CODE = "0x1771",
    UNDER_MINIMUM_AMOUNT = "RequireGteViolated",
    CONSUMED_MORE_FEES = "exceeded CUs meter"
}
export declare enum JUPITER_ERROR_NAME {
    SLIPPAGE_TOLERANCE_EXCEEDED = "SlippageToleranceExceeded",
    UNDER_MINIMUM_AMOUNT = "UnderMinimumAmount",
    CONSUMED_MORE_FEES = "ConsumedMoreFees"
}
export declare const JUPITER_ERRORS: Record<JUPITER_ERROR_PATTERNS | string, string>;
