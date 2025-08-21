import type { Result } from '@sniptt/monads';
import type { ThorTradeRate } from '../../../thorchain-utils';
import type { GetTradeRateInput, SwapErrorRight, SwapperDeps } from '../../../types';
export declare const getTradeRate: (input: GetTradeRateInput, deps: SwapperDeps) => Promise<Result<ThorTradeRate[], SwapErrorRight>>;
