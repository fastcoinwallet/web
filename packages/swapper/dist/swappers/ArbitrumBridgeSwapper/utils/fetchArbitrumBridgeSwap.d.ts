import type { ChildToParentTransactionRequest, ParentToChildTransactionRequest } from '@arbitrum/sdk/dist/lib/dataEntities/transactionRequest';
import type { ChainId } from '@shapeshiftoss/caip';
import type { EvmChainAdapter } from '@shapeshiftoss/chain-adapters';
import type { Asset } from '@shapeshiftoss/types';
type FetchArbitrumBridgePriceInput = {
    supportsEIP1559: false;
    chainId: ChainId;
    buyAsset: Asset;
    receiveAddress: string | undefined;
    sellAmountIncludingProtocolFeesCryptoBaseUnit: string;
    sellAsset: Asset;
    sendAddress: undefined;
    assertGetEvmChainAdapter: (chainId: ChainId) => EvmChainAdapter;
};
export type FetchArbitrumBridgeQuoteInput = {
    supportsEIP1559: boolean;
    chainId: ChainId;
    buyAsset: Asset;
    receiveAddress: string;
    sellAmountIncludingProtocolFeesCryptoBaseUnit: string;
    sellAsset: Asset;
    sendAddress: string;
    assertGetEvmChainAdapter: (chainId: ChainId) => EvmChainAdapter;
};
export declare const fetchArbitrumBridgePrice: (args: FetchArbitrumBridgePriceInput) => Promise<{
    request: Omit<ParentToChildTransactionRequest | ChildToParentTransactionRequest, 'retryableData'> | undefined;
    allowanceContract: string;
    networkFeeCryptoBaseUnit: string;
}>;
export declare const fetchArbitrumBridgeQuote: (args: FetchArbitrumBridgeQuoteInput) => Promise<{
    request: Omit<ParentToChildTransactionRequest | ChildToParentTransactionRequest, 'retryableData'> | undefined;
    allowanceContract: string;
    networkFeeCryptoBaseUnit: string;
}>;
export {};
