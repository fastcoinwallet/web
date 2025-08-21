import type { ChainId } from '@shapeshiftoss/caip';
import type { Asset, OrderQuoteResponse } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { SwapErrorRight } from '../../../../types';
export type CowSwapQuoteApiInputBase = {
    appData: string;
    appDataHash?: string;
    buyToken: string;
    from: string;
    kind: string;
    partiallyFillable: boolean;
    receiver: string;
    sellToken: string;
    validTo: number;
};
export type CowSwapSellQuoteApiInput = CowSwapQuoteApiInputBase & {
    sellAmountBeforeFee: string;
};
export declare const getNowPlusThirtyMinutesTimestamp: () => number;
export declare const assertValidTrade: ({ buyAsset, sellAsset, supportedChainIds, }: {
    buyAsset: Asset;
    sellAsset: Asset;
    supportedChainIds: ChainId[];
}) => Result<boolean, SwapErrorRight>;
type GetValuesFromQuoteResponseArgs = {
    buyAsset: Asset;
    sellAsset: Asset;
    response: OrderQuoteResponse;
    affiliateBps: string;
    slippageTolerancePercentageDecimal: string;
};
export declare const deductAffiliateFeesFromAmount: ({ amount, affiliateBps, }: {
    amount: string;
    affiliateBps: string;
}) => string;
export declare const deductSlippageFromAmount: ({ amount, slippageTolerancePercentageDecimal, }: {
    amount: string;
    slippageTolerancePercentageDecimal: string;
}) => string;
export declare const getValuesFromQuoteResponse: ({ buyAsset, sellAsset, response, affiliateBps, slippageTolerancePercentageDecimal, }: GetValuesFromQuoteResponseArgs) => {
    buyAmountBeforeFeesCryptoBaseUnit: string;
    buyAmountAfterFeesCryptoBaseUnit: string;
};
export {};
