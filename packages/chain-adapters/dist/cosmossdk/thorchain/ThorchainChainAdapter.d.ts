import type { AssetId } from '@shapeshiftoss/caip';
import type { ThorchainSignTx } from '@shapeshiftoss/hdwallet-core';
import type { RootBip44Params } from '@shapeshiftoss/types';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import type { BuildDepositTxInput, BuildSendApiTxInput, BuildSendTxInput, FeeDataEstimate, GetAddressInput, GetFeeDataInput, SignAndBroadcastTransactionInput, SignTxInput, TxHistoryInput, TxHistoryResponse, ValidAddressResult } from '../../types';
import { ChainAdapterDisplayName } from '../../types';
import type { ChainAdapterArgs as BaseChainAdapterArgs } from '../CosmosSdkBaseAdapter';
import { CosmosSdkBaseAdapter } from '../CosmosSdkBaseAdapter';
export declare const NATIVE_FEE = "2000000";
export interface ChainAdapterArgs extends BaseChainAdapterArgs<unchained.thorchain.V1Api> {
    thorMidgardUrl: string;
    mayaMidgardUrl: string;
    httpV1: unchained.thorchainV1.V1Api;
}
export declare class ChainAdapter extends CosmosSdkBaseAdapter<KnownChainIds.ThorchainMainnet> {
    static readonly rootBip44Params: RootBip44Params;
    protected readonly httpV1: unchained.thorchainV1.V1Api;
    constructor(args: ChainAdapterArgs);
    private assertSupportsChain;
    getDisplayName(): ChainAdapterDisplayName;
    getName(): string;
    getType(): KnownChainIds.ThorchainMainnet;
    getFeeAssetId(): AssetId;
    getAddress(input: GetAddressInput): Promise<string>;
    validateAddress(address: string): Promise<ValidAddressResult>;
    getTxHistoryV1(input: TxHistoryInput): Promise<TxHistoryResponse>;
    signTransaction(signTxInput: SignTxInput<ThorchainSignTx>): Promise<string>;
    buildSendApiTransaction(input: BuildSendApiTxInput<KnownChainIds.ThorchainMainnet>): Promise<{
        txToSign: ThorchainSignTx;
    }>;
    buildSendTransaction(input: BuildSendTxInput<KnownChainIds.ThorchainMainnet>): Promise<{
        txToSign: ThorchainSignTx;
    }>;
    buildDepositTransaction(input: BuildDepositTxInput<KnownChainIds.ThorchainMainnet>): Promise<{
        txToSign: ThorchainSignTx;
    }>;
    getFeeData(_: Partial<GetFeeDataInput<KnownChainIds.ThorchainMainnet>>): Promise<FeeDataEstimate<KnownChainIds.ThorchainMainnet>>;
    signAndBroadcastTransaction({ senderAddress, receiverAddress, signTxInput, }: SignAndBroadcastTransactionInput<KnownChainIds.ThorchainMainnet>): Promise<string>;
}
