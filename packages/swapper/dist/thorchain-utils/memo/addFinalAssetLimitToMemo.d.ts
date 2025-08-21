type AddFinalAssetLimitToMemoArgs = {
    /**
     * A THORChain memo, with or without a final asset MinOut.
     */
    memo: string;
    /**
     * The final asset amount out to be added to the memo. THOR Aggregator will use the last two numbers as exponents.
     */
    finalAssetLimit: string;
    affiliate: string;
};
/**
 * A simple util that adds a final asset limit to a THORChain memo, if the memo doesn't already have one.
 */
export declare const addFinalAssetLimitToMemo: ({ memo, finalAssetLimit, affiliate: _affiliate, }: AddFinalAssetLimitToMemoArgs) => string;
export {};
