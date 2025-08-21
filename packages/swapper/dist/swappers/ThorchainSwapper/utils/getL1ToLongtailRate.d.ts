import type { Result } from '@sniptt/monads';
import type { ThorTradeRate } from '../../../thorchain-utils';
import type { GetTradeRateInput, SwapErrorRight, SwapperDeps, SwapperName } from '../../../types';
export declare const getL1ToLongtailRate: (input: GetTradeRateInput, deps: SwapperDeps, streamingInterval: number, swapperName: SwapperName) => Promise<Result<ThorTradeRate[], SwapErrorRight>>;
