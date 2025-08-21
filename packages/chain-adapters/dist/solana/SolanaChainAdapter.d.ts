import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { SolanaAddressLookupTableAccountInfo, SolanaSignTx, SolanaTxInstruction } from '@shapeshiftoss/hdwallet-core';
import type { Bip44Params, RootBip44Params } from '@shapeshiftoss/types';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import type { TransactionInstruction } from '@solana/web3.js';
import { Connection, PublicKey } from '@solana/web3.js';
import type { ChainAdapter as IChainAdapter } from '../api';
import type { Account, BroadcastTransactionInput, BuildSendApiTxInput, BuildSendTxInput, FeeDataEstimate, GetAddressInput, GetBip44ParamsInput, GetFeeDataInput, SignAndBroadcastTransactionInput, SignTx, SignTxInput, SubscribeError, SubscribeTxsInput, Transaction, TxHistoryInput, TxHistoryResponse, ValidAddressResult } from '../types';
import { ChainAdapterDisplayName } from '../types';
export interface ChainAdapterArgs {
    providers: {
        http: unchained.solana.Api;
        ws: unchained.ws.Client<unchained.solana.Tx>;
    };
    rpcUrl: string;
}
export declare class ChainAdapter implements IChainAdapter<KnownChainIds.SolanaMainnet> {
    static readonly rootBip44Params: RootBip44Params;
    protected readonly chainId: ChainId;
    protected readonly assetId: AssetId;
    protected readonly providers: {
        http: unchained.solana.Api;
        ws: unchained.ws.Client<unchained.solana.Tx>;
    };
    protected connection: Connection;
    protected parser: unchained.solana.TransactionParser<unchained.solana.Tx>;
    constructor(args: ChainAdapterArgs);
    private assertSupportsChain;
    getName(): string;
    getDisplayName(): ChainAdapterDisplayName;
    getType(): KnownChainIds.SolanaMainnet;
    getFeeAssetId(): AssetId;
    getChainId(): ChainId;
    getConnection(): Connection;
    getBip44Params({ accountNumber }: GetBip44ParamsInput): Bip44Params;
    getAddress(input: GetAddressInput): Promise<string>;
    getAccount(pubkey: string): Promise<Account<KnownChainIds.SolanaMainnet>>;
    getTxHistory(input: TxHistoryInput): Promise<TxHistoryResponse>;
    buildSendApiTransaction(input: BuildSendApiTxInput<KnownChainIds.SolanaMainnet>): Promise<SignTx<KnownChainIds.SolanaMainnet>>;
    buildSendTransaction(input: BuildSendTxInput<KnownChainIds.SolanaMainnet>): Promise<{
        txToSign: SignTx<KnownChainIds.SolanaMainnet>;
    }>;
    signTransaction(signTxInput: SignTxInput<SolanaSignTx>): Promise<string>;
    signAndBroadcastTransaction({ senderAddress, receiverAddress, signTxInput, }: SignAndBroadcastTransactionInput<KnownChainIds.SolanaMainnet>): Promise<string>;
    broadcastTransaction({ senderAddress, receiverAddress, hex, }: BroadcastTransactionInput): Promise<string>;
    getFeeData(input: GetFeeDataInput<KnownChainIds.SolanaMainnet>): Promise<FeeDataEstimate<KnownChainIds.SolanaMainnet>>;
    validateAddress(address: string): Promise<ValidAddressResult>;
    subscribeTxs(input: SubscribeTxsInput, onMessage: (msg: Transaction) => void, onError: (err: SubscribeError) => void): Promise<void>;
    unsubscribeTxs(input?: SubscribeTxsInput): void;
    closeTxs(): void;
    private buildEstimationSerializedTx;
    private buildTokenTransferInstructions;
    createAssociatedTokenAccountInstruction({ from, to, tokenId, }: {
        from: string;
        to: string;
        tokenId: string;
    }): Promise<{
        instruction?: TransactionInstruction;
        destinationTokenAccount: PublicKey;
    }>;
    convertInstruction(instruction: TransactionInstruction): SolanaTxInstruction;
    getTxStatus(tx: unchained.solana.Tx, pubkey: string): Promise<unchained.TxStatus>;
    parseTx(tx: unchained.solana.Tx, pubkey: string): Promise<Transaction>;
    get httpProvider(): unchained.solana.Api;
    private getAddressLookupTableAccountsInfo;
    private getSolanaAddressLookupTableAccountsInfo;
    getAddressLookupTableAccounts(addresses: string[]): Promise<SolanaAddressLookupTableAccountInfo[]>;
}
