import type { ChainId } from '@shapeshiftoss/caip';
import type { EvmChainAdapter } from '@shapeshiftoss/chain-adapters';
import type { Result } from '@sniptt/monads';
import type { GetEvmTradeQuoteInputBase, SwapErrorRight, SwapperConfig, TradeQuote } from '../../../types';
export declare function getPortalsTradeQuote(input: GetEvmTradeQuoteInputBase, assertGetEvmChainAdapter: (chainId: ChainId) => EvmChainAdapter, swapperConfig: SwapperConfig): Promise<Result<TradeQuote, SwapErrorRight>>;
