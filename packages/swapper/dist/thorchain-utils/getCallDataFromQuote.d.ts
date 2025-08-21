import type { Asset } from '@shapeshiftoss/types';
import type { SwapperConfig, SwapperName } from '../types';
import type { ThorEvmTradeQuote } from './types';
export declare const getCallDataFromQuote: ({ tradeType, data, sellAsset, sellAmountIncludingProtocolFeesCryptoBaseUnit, memo: tcMemo, expiry, config, longtailData, slippageTolerancePercentageDecimal, vault, swapperName, }: Pick<ThorEvmTradeQuote, "data" | "slippageTolerancePercentageDecimal" | "memo" | "aggregator" | "vault" | "expiry" | "tradeType" | "longtailData"> & {
    sellAmountIncludingProtocolFeesCryptoBaseUnit: string;
    config: SwapperConfig;
    sellAsset: Asset;
    swapperName: SwapperName;
}) => Promise<string>;
