import type { ChainId } from '@shapeshiftoss/caip';
import type { PortalsSupportedChainId } from '../types';
export declare const isSupportedChainId: (chainId: ChainId) => chainId is import("packages/types/dist").KnownChainIds;
export declare const getPortalsRouterAddressByChainId: (chainId: PortalsSupportedChainId) => string;
