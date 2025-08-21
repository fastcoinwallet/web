import type { ChainId } from '@shapeshiftoss/caip';
export declare const ZERION_CHAINS: readonly ["avalanche", "binance-smart-chain", "ethereum", "optimism", "polygon", "arbitrum", "xdai", "base"];
export type ZerionChainId = (typeof ZERION_CHAINS)[number];
export declare const ZERION_CHAINS_MAP: Record<ZerionChainId, ChainId>;
export declare const zerionChainIdToChainId: (chainId: ZerionChainId) => ChainId | undefined;
