import type { ChainId } from '@shapeshiftoss/caip';
import type { EvmChainAdapter } from '@shapeshiftoss/chain-adapters';
import type { AssetsByIdPartial } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { GetEvmTradeQuoteInputBase, SwapErrorRight, TradeQuote } from '../../../types';
export declare function getZrxTradeQuote(input: GetEvmTradeQuoteInputBase, assertGetEvmChainAdapter: (chainId: ChainId) => EvmChainAdapter, assetsById: AssetsByIdPartial, zrxBaseUrl: string): Promise<Result<TradeQuote, SwapErrorRight>>;
