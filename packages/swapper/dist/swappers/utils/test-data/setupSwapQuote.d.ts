import type { Asset } from '@shapeshiftoss/types';
import type { TradeQuote } from '../../../types';
export declare const setupQuote: () => {
    quoteInput: import("../../../types").GetEvmTradeQuoteInputBase;
    tradeQuote: TradeQuote;
    buyAsset: Asset;
    sellAsset: Asset;
};
