import type { ChildToParentTransactionRequest, ParentToChildTransactionRequest } from '@arbitrum/sdk';
import type { EvmChainAdapter } from '@shapeshiftoss/chain-adapters';
import type { Asset } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads/build';
import type { SwapErrorRight } from '../../../types';
import type { BRIDGE_TYPE } from '../types';
export declare const assertValidTrade: ({ buyAsset, sellAsset, }: {
    buyAsset: Asset;
    sellAsset: Asset;
}) => Promise<Result<boolean, SwapErrorRight>>;
export declare const getNetworkFeeOrFallbackCryptoBaseUnit: ({ maybeRequest, bridgeType, supportsEIP1559, adapter, }: {
    maybeRequest: ParentToChildTransactionRequest | ChildToParentTransactionRequest | undefined;
    bridgeType: BRIDGE_TYPE;
    supportsEIP1559: boolean;
    adapter: EvmChainAdapter;
}) => Promise<string>;
