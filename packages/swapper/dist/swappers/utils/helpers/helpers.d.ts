import type { AssetId, ChainId } from '@shapeshiftoss/caip';
export declare const isNativeEvmAsset: (assetId: AssetId) => boolean;
export declare const getTreasuryAddressFromChainId: (chainId: ChainId) => string;
