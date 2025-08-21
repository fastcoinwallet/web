import type { OrderClass1 } from '@cowprotocol/app-data/dist/generatedTypes/v1.3.0';
import type { ChainId } from '@shapeshiftoss/caip';
import type { EvmChainAdapter } from '@shapeshiftoss/chain-adapters';
import type { HDWallet } from '@shapeshiftoss/hdwallet-core';
import type { AccountMetadata, UnsignedOrderCreation } from '@shapeshiftoss/types';
import { CowNetwork } from '@shapeshiftoss/types';
import type { TypedData } from 'eip-712';
import type { Address } from 'viem';
import type { AffiliateAppDataFragment } from '../swappers/CowSwapper';
export * from './constants';
export declare const getCowNetwork: (chainId: ChainId) => CowNetwork | undefined;
export declare const assertGetCowNetwork: (chainId: ChainId) => CowNetwork;
export declare const signCowMessage: (typedData: TypedData, chainAdapter: EvmChainAdapter, accountMetadata: AccountMetadata, wallet: HDWallet) => Promise<string>;
export declare const signCowOrder: (unsignedOrderCreation: UnsignedOrderCreation, chainId: ChainId, signMessage: (typedData: TypedData) => Promise<string>) => Promise<string>;
export declare const signCowOrderCancellation: (orderUid: string, chainId: ChainId, signMessage: (typedData: TypedData) => Promise<string>) => Promise<string>;
export declare const cowSwapTokenToAssetId: (chainId: ChainId, cowSwapToken: Address) => import("@shapeshiftoss/caip").AssetId;
export declare const getAffiliateAppDataFragmentByChainId: ({ affiliateBps, chainId, }: {
    affiliateBps: string;
    chainId: ChainId;
}) => AffiliateAppDataFragment;
export declare const getFullAppData: (slippageTolerancePercentage: string, affiliateAppDataFragment: AffiliateAppDataFragment, orderClass1: OrderClass1) => Promise<{
    appDataHash: string;
    appData: string;
}>;
