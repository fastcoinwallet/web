import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { Address } from 'viem';
import type { KnownContractAddress, KnownContractByAddress, KnownContractByType } from './types';
import { ContractType } from './types';
export declare const getOrCreateContractByAddress: <A extends KnownContractAddress>(address: A) => KnownContractByAddress<A>;
export declare const getOrCreateContractByType: <A extends KnownContractAddress, T extends ContractType>({ address, type, chainId, }: {
    address: string | Address;
    type: T;
    chainId: ChainId;
}) => KnownContractByType<A, T>;
export declare const fetchUniV2PairData: ((pairAssetId: AssetId) => Promise<import("@uniswap/sdk").Pair>) & import("lodash").MemoizedFunction;
