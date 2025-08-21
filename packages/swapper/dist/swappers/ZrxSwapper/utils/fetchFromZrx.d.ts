import type { Asset } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { SwapErrorRight } from '../../../types';
import type { ZrxPriceResponse, ZrxQuoteResponse } from '../types';
type FetchZrxQuoteInput = {
    buyAsset: Asset;
    sellAsset: Asset;
    sellAmountIncludingProtocolFeesCryptoBaseUnit: string;
    sellAddress: string;
    affiliateBps: string;
    slippageTolerancePercentageDecimal: string;
    zrxBaseUrl: string;
};
type FetchZrxPriceInput = {
    buyAsset: Asset;
    sellAsset: Asset;
    sellAmountIncludingProtocolFeesCryptoBaseUnit: string;
    sellAddress: string | undefined;
    affiliateBps: string;
    slippageTolerancePercentageDecimal: string;
    zrxBaseUrl: string;
};
export declare const fetchZrxPrice: (args: FetchZrxPriceInput) => Promise<Result<ZrxPriceResponse, SwapErrorRight>>;
export declare const fetchZrxQuote: (args: FetchZrxQuoteInput) => Promise<Result<ZrxQuoteResponse, SwapErrorRight>>;
export {};
