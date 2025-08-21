import type { ChainId } from '@shapeshiftoss/caip';
import type { EvmChainAdapter } from '@shapeshiftoss/chain-adapters';
import type { Result } from '@sniptt/monads';
import type { GetEvmTradeRateInput, SwapErrorRight, SwapperConfig, TradeRate } from '../../../types';
export declare function getPortalsTradeRate(input: GetEvmTradeRateInput, assertGetEvmChainAdapter: (chainId: ChainId) => EvmChainAdapter, swapperConfig: SwapperConfig): Promise<Result<TradeRate, SwapErrorRight>>;
