import type { Result } from '@sniptt/monads';
import type { CommonTradeQuoteInput, GetTradeRateInput, SwapErrorRight, SwapperDeps, SwapperName } from '../types';
import type { ThorTradeQuote, ThorTradeRate, TradeType } from './types';
type ThorTradeRateOrQuote = ThorTradeRate | ThorTradeQuote;
export declare const getL1RateOrQuote: <T extends ThorTradeRateOrQuote>(input: T extends ThorTradeRate ? GetTradeRateInput : CommonTradeQuoteInput, deps: SwapperDeps, streamingInterval: number, tradeType: TradeType, swapperName: SwapperName) => Promise<Result<T[], SwapErrorRight>>;
export {};
