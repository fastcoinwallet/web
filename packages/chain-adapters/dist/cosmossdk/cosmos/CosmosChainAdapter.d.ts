import type { AssetId } from '@shapeshiftoss/caip';
import type { CosmosSignTx } from '@shapeshiftoss/hdwallet-core';
import type { RootBip44Params } from '@shapeshiftoss/types';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import type { BuildClaimRewardsTxInput, BuildDelegateTxInput, BuildRedelegateTxInput, BuildSendApiTxInput, BuildSendTxInput, BuildUndelegateTxInput, FeeDataEstimate, GetAddressInput, GetFeeDataInput, SignAndBroadcastTransactionInput, SignTxInput } from '../../types';
import { ChainAdapterDisplayName } from '../../types';
import type { ChainAdapterArgs as BaseChainAdapterArgs } from '../CosmosSdkBaseAdapter';
import { CosmosSdkBaseAdapter } from '../CosmosSdkBaseAdapter';
export interface ChainAdapterArgs extends BaseChainAdapterArgs<unchained.cosmos.V1Api> {
    midgardUrl: string;
}
export declare class ChainAdapter extends CosmosSdkBaseAdapter<KnownChainIds.CosmosMainnet> {
    static readonly rootBip44Params: RootBip44Params;
    private readonly api;
    constructor(args: ChainAdapterArgs);
    private assertSupportsChain;
    getDisplayName(): ChainAdapterDisplayName;
    getName(): string;
    getType(): KnownChainIds.CosmosMainnet;
    getFeeAssetId(): AssetId;
    getAddress(input: GetAddressInput): Promise<string>;
    buildSendApiTransaction(input: BuildSendApiTxInput<KnownChainIds.CosmosMainnet>): Promise<{
        txToSign: CosmosSignTx;
    }>;
    buildSendTransaction(input: BuildSendTxInput<KnownChainIds.CosmosMainnet>): Promise<{
        txToSign: CosmosSignTx;
    }>;
    buildDelegateTransaction(tx: BuildDelegateTxInput<KnownChainIds.CosmosMainnet>): Promise<{
        txToSign: CosmosSignTx;
    }>;
    buildUndelegateTransaction(tx: BuildUndelegateTxInput<KnownChainIds.CosmosMainnet>): Promise<{
        txToSign: CosmosSignTx;
    }>;
    buildRedelegateTransaction(tx: BuildRedelegateTxInput<KnownChainIds.CosmosMainnet>): Promise<{
        txToSign: CosmosSignTx;
    }>;
    buildClaimRewardsTransaction(tx: BuildClaimRewardsTxInput<KnownChainIds.CosmosMainnet>): Promise<{
        txToSign: CosmosSignTx;
    }>;
    signTransaction(signTxInput: SignTxInput<CosmosSignTx>): Promise<string>;
    getFeeData(_: Partial<GetFeeDataInput<KnownChainIds.CosmosMainnet>>): Promise<FeeDataEstimate<KnownChainIds.CosmosMainnet>>;
    signAndBroadcastTransaction({ senderAddress, receiverAddress, signTxInput, }: SignAndBroadcastTransactionInput<KnownChainIds.CosmosMainnet>): Promise<string>;
}
