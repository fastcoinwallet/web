import type { Result } from '@sniptt/monads';
import type { ThorTradeQuote } from '../../../thorchain-utils';
import type { CommonTradeQuoteInput, SwapErrorRight, SwapperDeps } from '../../../types';
export declare const getTradeQuote: (input: CommonTradeQuoteInput, deps: SwapperDeps) => Promise<Result<ThorTradeQuote[], SwapErrorRight>>;
