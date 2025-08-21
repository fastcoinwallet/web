type AddAggregatorAddressToMemoArgs = {
    /**
     * A THORChain memo, with or without aggregator address.
     */
    memo: string;
    /**
     * The aggregator address.
     */
    aggregatorAddress: string;
};
export declare const addAggregatorAddressToMemo: ({ memo, aggregatorAddress, }: AddAggregatorAddressToMemoArgs) => string;
export {};
