import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { Bip44Params, CosmosSdkChainId, RootBip44Params } from '@shapeshiftoss/types';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import type { ChainAdapter as IChainAdapter } from '../api';
import type { Account, BroadcastTransactionInput, BuildSendApiTxInput, BuildSendTxInput, FeeDataEstimate, GetAddressInput, GetBip44ParamsInput, GetFeeDataInput, SignAndBroadcastTransactionInput, SignTx, SignTxInput, SubscribeError, SubscribeTxsInput, Transaction, TxHistoryInput, TxHistoryResponse, ValidAddressResult } from '../types';
import type { BuildTransactionInput, Validator, ValidatorAction } from './types';
export declare const assertIsValidatorAddress: (validator: string, chainId: CosmosSdkChainId) => void;
export declare const cosmosSdkChainIds: readonly [KnownChainIds.CosmosMainnet, KnownChainIds.ThorchainMainnet, KnownChainIds.MayachainMainnet];
export type CosmosSdkChainAdapter = CosmosSdkBaseAdapter<CosmosSdkChainId>;
export declare enum Denoms {
    rune = "rune",
    uatom = "uatom",
    cacao = "cacao"
}
type Denom = `${Denoms}`;
export interface ChainAdapterArgs<T = unchained.cosmossdk.Api> {
    chainId?: CosmosSdkChainId;
    coinName: string;
    providers: {
        http: T;
        ws: unchained.ws.Client<unchained.cosmossdk.Tx>;
    };
}
export interface CosmosSdkBaseAdapterArgs extends ChainAdapterArgs {
    assetId: AssetId;
    chainId: CosmosSdkChainId;
    rootBip44Params: RootBip44Params;
    denom: Denom;
    parser: unchained.cosmossdk.BaseTransactionParser<unchained.cosmossdk.Tx>;
    supportedChainIds: ChainId[];
}
export declare abstract class CosmosSdkBaseAdapter<T extends CosmosSdkChainId> implements IChainAdapter<T> {
    protected readonly chainId: CosmosSdkChainId;
    protected readonly coinName: string;
    protected readonly rootBip44Params: RootBip44Params;
    protected readonly supportedChainIds: ChainId[];
    protected readonly providers: {
        http: unchained.cosmossdk.Api;
        ws: unchained.ws.Client<unchained.cosmossdk.Tx>;
    };
    protected assetId: AssetId;
    protected denom: string;
    protected parser: unchained.cosmossdk.BaseTransactionParser<unchained.cosmossdk.Tx>;
    protected constructor(args: CosmosSdkBaseAdapterArgs);
    abstract getType(): T;
    abstract getFeeAssetId(): AssetId;
    abstract getName(): string;
    abstract getDisplayName(): string;
    abstract buildSendApiTransaction(tx: BuildSendApiTxInput<T>): Promise<{
        txToSign: SignTx<T>;
    }>;
    abstract buildSendTransaction(tx: BuildSendTxInput<T>): Promise<{
        txToSign: SignTx<T>;
    }>;
    abstract getAddress(input: GetAddressInput): Promise<string>;
    abstract getFeeData(input: Partial<GetFeeDataInput<T>>): Promise<FeeDataEstimate<T>>;
    abstract signTransaction(signTxInput: SignTxInput<SignTx<T>>): Promise<string>;
    abstract signAndBroadcastTransaction(input: SignAndBroadcastTransactionInput<T>): Promise<string>;
    getChainId(): ChainId;
    getBip44Params({ accountNumber }: GetBip44ParamsInput): Bip44Params;
    getAccount(pubkey: string): Promise<Account<T>>;
    getTxHistory(input: TxHistoryInput): Promise<TxHistoryResponse>;
    protected getAmount({ account, value, fee, sendMax, validatorAction, }: {
        account: Account<T>;
        value: string;
        fee: string;
        sendMax?: boolean;
        validatorAction?: ValidatorAction;
    }): string;
    protected buildTransaction<U extends CosmosSdkChainId>(input: BuildTransactionInput<CosmosSdkChainId>): {
        txToSign: SignTx<U>;
    };
    broadcastTransaction({ senderAddress, receiverAddress, hex, }: BroadcastTransactionInput): Promise<string>;
    validateAddress(address: string): Promise<ValidAddressResult>;
    subscribeTxs(input: SubscribeTxsInput, onMessage: (msg: Transaction) => void, onError: (err: SubscribeError) => void): Promise<void>;
    unsubscribeTxs(input?: SubscribeTxsInput): void;
    closeTxs(): void;
    getValidator(address: string): Promise<Validator | undefined>;
    parseTx(tx: unchained.cosmossdk.Tx, pubkey: string): Promise<Transaction>;
}
export {};
