type AddFinalAssetContractToMemoArgs = {
    /**
     * A THORChain memo, with or without a final asset contract.
     */
    memo: string;
    /**
     * The final asset address, can be shortened.
     */
    finalAssetAddress: string;
};
/**
 * A simple util that adds the final asset contract address to a THORChain memo, if the memo doesn't already have one.
 */
export declare const addFinalAssetAddressToMemo: ({ memo, finalAssetAddress, }: AddFinalAssetContractToMemoArgs) => string;
export {};
