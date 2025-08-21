import type { SwapperConfig, SwapperName, TradeQuoteStep } from '../../types';
import type { ThorEvmTradeQuote } from '../types';
type GetEvmDataArgs = {
    config: SwapperConfig;
    step: TradeQuoteStep;
    tradeQuote: ThorEvmTradeQuote;
    swapperName: SwapperName;
};
export declare const getEvmData: ({ config, step, tradeQuote, swapperName }: GetEvmDataArgs) => Promise<{
    data: string;
    to: string;
}>;
export {};
