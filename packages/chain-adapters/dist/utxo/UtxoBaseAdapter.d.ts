import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { BTCWallet, HDWallet, PublicKey } from '@shapeshiftoss/hdwallet-core';
import type { Bip44Params, RootBip44Params, UtxoChainId } from '@shapeshiftoss/types';
import { KnownChainIds, UtxoAccountType } from '@shapeshiftoss/types';
import type * as unchained from '@shapeshiftoss/unchained-client';
import type { ChainAdapter as IChainAdapter } from '../api';
import type { Account, BroadcastTransactionInput, BuildSendTxInput, FeeDataEstimate, GetBip44ParamsInput, GetFeeDataInput, SignAndBroadcastTransactionInput, SignTx, SignTxInput, SubscribeError, SubscribeTxsInput, Transaction, TxHistoryInput, TxHistoryResponse, UtxoBuildSendApiTxInput, ValidAddressResult } from '../types';
import type { GetAddressInput, GetUtxosInput } from './types';
export declare const utxoChainIds: readonly [KnownChainIds.BitcoinMainnet, KnownChainIds.BitcoinCashMainnet, KnownChainIds.DogecoinMainnet, KnownChainIds.LitecoinMainnet];
export type UtxoChainAdapter = UtxoBaseAdapter<UtxoChainId>;
export interface ChainAdapterArgs {
    chainId?: UtxoChainId;
    coinName: string;
    providers: {
        http: unchained.bitcoin.V1Api | unchained.bitcoincash.V1Api | unchained.dogecoin.V1Api | unchained.litecoin.V1Api;
        ws: unchained.ws.Client<unchained.utxo.types.Tx>;
    };
    thorMidgardUrl: string;
}
export interface UtxoBaseAdapterArgs extends ChainAdapterArgs {
    assetId: AssetId;
    chainId: UtxoChainId;
    rootBip44Params: RootBip44Params;
    defaultUtxoAccountType: UtxoAccountType;
    parser: unchained.utxo.BaseTransactionParser<unchained.utxo.types.Tx>;
    supportedAccountTypes: UtxoAccountType[];
    supportedChainIds: ChainId[];
}
export declare abstract class UtxoBaseAdapter<T extends UtxoChainId> implements IChainAdapter<T> {
    protected readonly chainId: UtxoChainId;
    protected readonly coinName: string;
    protected readonly rootBip44Params: RootBip44Params;
    protected readonly defaultUtxoAccountType: UtxoAccountType;
    protected readonly supportedChainIds: ChainId[];
    protected readonly supportedAccountTypes: UtxoAccountType[];
    protected readonly providers: {
        http: unchained.bitcoin.V1Api | unchained.bitcoincash.V1Api | unchained.dogecoin.V1Api | unchained.litecoin.V1Api;
        ws: unchained.ws.Client<unchained.utxo.types.Tx>;
    };
    protected assetId: AssetId;
    protected accountAddresses: Record<string, string[]>;
    protected parser: unchained.utxo.BaseTransactionParser<unchained.utxo.types.Tx>;
    protected constructor(args: UtxoBaseAdapterArgs);
    abstract getType(): T;
    abstract getFeeAssetId(): AssetId;
    abstract getName(): string;
    abstract getDisplayName(): string;
    protected assertIsAccountTypeSupported(accountType: UtxoAccountType): void;
    protected assertSupportsChain(wallet: HDWallet): asserts wallet is BTCWallet;
    getChainId(): ChainId;
    getSupportedAccountTypes(): UtxoAccountType[];
    getCoinName(): string;
    getBip44Params({ accountNumber, accountType, addressIndex, isChange, }: GetBip44ParamsInput): Bip44Params;
    getAccount(pubkey: string): Promise<Account<T>>;
    getAddress({ wallet, accountNumber, accountType, addressIndex, isChange, showOnDevice, pubKey, }: GetAddressInput): Promise<string>;
    buildSendApiTransaction(input: UtxoBuildSendApiTxInput<T>): Promise<SignTx<T>>;
    buildSendTransaction(input: BuildSendTxInput<T>): Promise<{
        txToSign: SignTx<T>;
    }>;
    getFeeData({ to, value, chainSpecific: { from, pubkey, opReturnData }, sendMax, }: GetFeeDataInput<T>): Promise<FeeDataEstimate<T>>;
    signTransaction({ txToSign, wallet }: SignTxInput<SignTx<T>>): Promise<string>;
    signAndBroadcastTransaction({ receiverAddress, signTxInput, }: SignAndBroadcastTransactionInput<T>): Promise<string>;
    getTxHistory(input: TxHistoryInput): Promise<TxHistoryResponse>;
    broadcastTransaction({ hex }: Pick<BroadcastTransactionInput, 'hex'>): Promise<string>;
    subscribeTxs(input: SubscribeTxsInput, onMessage: (msg: Transaction) => void, onError: (err: SubscribeError) => void): Promise<void>;
    unsubscribeTxs(input?: SubscribeTxsInput): void;
    closeTxs(): void;
    validateAddress(address: string): Promise<ValidAddressResult>;
    getPublicKey(wallet: HDWallet, accountNumber: number, accountType: UtxoAccountType): Promise<PublicKey>;
    getUtxos(input: GetUtxosInput): Promise<unchained.utxo.types.Utxo[]>;
    parseTx(tx: unchained.utxo.types.Tx, pubkey: string): Promise<Transaction>;
    get httpProvider(): unchained.utxo.bitcoin.V1Api | unchained.utxo.bitcoincash.V1Api | unchained.utxo.dogecoin.V1Api | unchained.utxo.litecoin.V1Api;
    get wsProvider(): unchained.ws.Client<unchained.utxo.types.Tx>;
}
