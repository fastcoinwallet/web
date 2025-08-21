import type { EvmChainId } from '@shapeshiftoss/types';
import { JsonRpcProvider } from 'ethers';
import { ethers as ethersV5 } from 'ethers5';
export declare const rpcUrlByChainId: (chainId: EvmChainId) => string;
export declare const getEthersProvider: (chainId: EvmChainId) => JsonRpcProvider;
export declare const getEthersV5Provider: (chainId?: EvmChainId) => ethersV5.providers.JsonRpcProvider;
