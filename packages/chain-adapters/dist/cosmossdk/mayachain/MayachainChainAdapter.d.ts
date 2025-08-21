import type { AssetId } from '@shapeshiftoss/caip';
import type { MayachainSignTx } from '@shapeshiftoss/hdwallet-core';
import type { RootBip44Params } from '@shapeshiftoss/types';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import type { BuildDepositTxInput, BuildSendApiTxInput, BuildSendTxInput, FeeDataEstimate, GetAddressInput, GetFeeDataInput, SignAndBroadcastTransactionInput, SignTxInput } from '../../types';
import { ChainAdapterDisplayName } from '../../types';
import type { ChainAdapterArgs as BaseChainAdapterArgs } from '../CosmosSdkBaseAdapter';
import { CosmosSdkBaseAdapter } from '../CosmosSdkBaseAdapter';
export declare const NATIVE_FEE = "2000000000";
export interface ChainAdapterArgs extends BaseChainAdapterArgs<unchained.mayachain.V1Api> {
    midgardUrl: string;
}
export declare class ChainAdapter extends CosmosSdkBaseAdapter<KnownChainIds.MayachainMainnet> {
    static readonly rootBip44Params: RootBip44Params;
    constructor(args: ChainAdapterArgs);
    private assertSupportsChain;
    getDisplayName(): ChainAdapterDisplayName;
    getName(): string;
    getType(): KnownChainIds.MayachainMainnet;
    getFeeAssetId(): AssetId;
    getAddress(input: GetAddressInput): Promise<string>;
    signTransaction(signTxInput: SignTxInput<MayachainSignTx>): Promise<string>;
    buildSendApiTransaction(input: BuildSendApiTxInput<KnownChainIds.MayachainMainnet>): Promise<{
        txToSign: MayachainSignTx;
    }>;
    buildSendTransaction(input: BuildSendTxInput<KnownChainIds.MayachainMainnet>): Promise<{
        txToSign: MayachainSignTx;
    }>;
    buildDepositTransaction(input: BuildDepositTxInput<KnownChainIds.MayachainMainnet>): Promise<{
        txToSign: MayachainSignTx;
    }>;
    getFeeData(_: Partial<GetFeeDataInput<KnownChainIds.MayachainMainnet>>): Promise<FeeDataEstimate<KnownChainIds.MayachainMainnet>>;
    signAndBroadcastTransaction({ senderAddress, receiverAddress, signTxInput, }: SignAndBroadcastTransactionInput<KnownChainIds.MayachainMainnet>): Promise<string>;
}
