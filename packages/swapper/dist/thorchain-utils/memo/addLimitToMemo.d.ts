type AddLimitToMemoArgs = {
    /**
     * A THORChain memo, with or without a limit/MinOut.
     */
    memo: string;
    /**
     * The limit/minout to be added to the memo. Must be in THOR base unit, or problems.
     */
    limit: string;
    affilate: string;
};
/**
 * A simple util that adds a limit to a THORChain memo, if the memo doesn't already have one.
 * This is made to be composable, do one thing, and do it well.
 * If you need to handle slippage concerns, this should be done beforehand, with addLimitToMemo/assertAndProcessMemo being the final steps.
 */
export declare const addLimitToMemo: ({ memo, limit, affilate: _affiliate }: AddLimitToMemoArgs) => string;
export {};
