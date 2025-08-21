import type { Result } from '@sniptt/monads';
import type { GetEvmTradeRateInput, SwapErrorRight, SwapperDeps } from '../../../types';
import type { ArbitrumBridgeTradeRate } from '../types';
export declare function getTradeRate(input: GetEvmTradeRateInput, { assertGetEvmChainAdapter }: SwapperDeps): Promise<Result<ArbitrumBridgeTradeRate, SwapErrorRight>>;
