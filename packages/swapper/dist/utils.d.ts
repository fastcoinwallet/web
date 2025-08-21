import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { EvmChainAdapter, SignTx, solana } from '@shapeshiftoss/chain-adapters';
import type { SolanaSignTx } from '@shapeshiftoss/hdwallet-core';
import type { Asset, EvmChainId } from '@shapeshiftoss/types';
import { TxStatus } from '@shapeshiftoss/unchained-client';
import type { Result } from '@sniptt/monads';
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import type { EvmTransactionExecutionProps, ExecutableTradeStep, SolanaTransactionExecutionProps, SupportedTradeQuoteStepIndex, SwapErrorRight, TradeQuote, TradeQuoteStep, TradeRate, TradeStatus } from './types';
import { TradeQuoteError } from './types';
export declare const makeSwapErrorRight: ({ details, cause, code, message, }: {
    message: string;
    details?: unknown;
    cause?: unknown;
    code?: TradeQuoteError | undefined;
}) => SwapErrorRight;
export declare const createTradeAmountTooSmallErr: (details?: {
    minAmountCryptoBaseUnit: string;
    assetId: AssetId;
}) => SwapErrorRight;
export declare const createCache: (maxAge: number, cachedUrls: string[], axiosConfig: AxiosRequestConfig) => AxiosInstance;
export declare const AsyncResultOf: <T>(promise: Promise<T>) => Promise<Result<T, Error>>;
export declare const makeSwapperAxiosServiceMonadic: (service: AxiosInstance) => {
    get: <T = any>(url: string, config?: AxiosRequestConfig<any>) => Promise<Result<AxiosResponse<T, any>, SwapErrorRight>>;
    post: <T_1 = any>(url: string, data: any, config?: AxiosRequestConfig<any>) => Promise<Result<AxiosResponse<T_1, any>, SwapErrorRight>>;
    delete: <T_2 = any>(url: string, data: any, config?: AxiosRequestConfig<any>) => Promise<Result<AxiosResponse<T_2, any>, SwapErrorRight>>;
};
export declare const getHopByIndex: (quote: TradeQuote | TradeRate | undefined, index: SupportedTradeQuoteStepIndex) => TradeQuoteStep | undefined;
export declare const executeEvmTransaction: (txToSign: SignTx<EvmChainId>, callbacks: EvmTransactionExecutionProps) => Promise<string>;
export declare const executeSolanaTransaction: (txToSign: SolanaSignTx, callbacks: SolanaTransactionExecutionProps) => Promise<string>;
export declare const createDefaultStatusResponse: (buyTxHash?: string) => {
    status: TxStatus;
    buyTxHash: string | undefined;
    message: undefined;
};
export declare const checkSafeTransactionStatus: ({ address, txHash, chainId, assertGetEvmChainAdapter, fetchIsSmartContractAddressQuery, }: {
    address: string | undefined;
    txHash: string;
    chainId: ChainId;
    assertGetEvmChainAdapter: (chainId: ChainId) => EvmChainAdapter;
    fetchIsSmartContractAddressQuery: (userAddress: string, chainId: ChainId) => Promise<boolean>;
}) => Promise<TradeStatus | undefined>;
export declare const checkEvmSwapStatus: ({ txHash, chainId, address, assertGetEvmChainAdapter, fetchIsSmartContractAddressQuery, }: {
    txHash: string;
    address: string | undefined;
    chainId: ChainId;
    assertGetEvmChainAdapter: (chainId: ChainId) => EvmChainAdapter;
    fetchIsSmartContractAddressQuery: (userAddress: string, chainId: ChainId) => Promise<boolean>;
}) => Promise<TradeStatus>;
export declare const getInputOutputRate: ({ sellAmountCryptoBaseUnit, buyAmountCryptoBaseUnit, sellAsset, buyAsset, }: {
    sellAmountCryptoBaseUnit: string;
    buyAmountCryptoBaseUnit: string;
    sellAsset: Asset;
    buyAsset: Asset;
}) => string;
export declare const isExecutableTradeQuote: (quote: TradeQuote | TradeRate) => quote is TradeQuote;
export declare const isExecutableTradeStep: (step: TradeQuoteStep) => step is ExecutableTradeStep;
export declare const getExecutableTradeStep: (tradeQuote: TradeQuote, stepIndex: SupportedTradeQuoteStepIndex) => ExecutableTradeStep;
export declare const checkSolanaSwapStatus: ({ txHash, address, assertGetSolanaChainAdapter, }: {
    txHash: string;
    address: string | undefined;
    assertGetSolanaChainAdapter: (chainId: ChainId) => solana.ChainAdapter;
}) => Promise<TradeStatus>;
