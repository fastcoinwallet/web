/// <reference types="node" />
import type { QuoteResponse, SwapInstructionsResponse } from '@jup-ag/api';
import type { ChainId } from '@shapeshiftoss/caip';
import type { solana } from '@shapeshiftoss/chain-adapters';
import type { Asset, KnownChainIds } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { Connection } from '@solana/web3.js';
import { PublicKey, TransactionInstruction } from '@solana/web3.js';
import type { AxiosResponse } from 'axios';
import type { SwapErrorRight } from '../../../types';
export declare const isSupportedChainId: (chainId: ChainId) => chainId is KnownChainIds.SolanaMainnet;
type GetJupiterQuoteArgs = {
    apiUrl: string;
    sourceAssetAddress: string;
    destinationAssetAddress: string;
    commissionBps: string;
    amount: string;
    slippageBps: string | undefined;
};
type GetJupiterSwapArgs = {
    apiUrl: string;
    fromAddress: string;
    rawQuote: unknown;
    toAddress?: string;
    feeAccount: string | undefined;
};
type CreateInstructionsParams = {
    priceResponse: QuoteResponse;
    sendAddress: string;
    receiveAddress?: string;
    affiliateBps: string;
    buyAsset: Asset;
    sellAsset: any;
    adapter: solana.ChainAdapter;
    jupiterUrl: string;
};
export declare const getJupiterPrice: ({ apiUrl, sourceAssetAddress, destinationAssetAddress, commissionBps, amount, slippageBps, }: GetJupiterQuoteArgs) => Promise<Result<AxiosResponse<QuoteResponse, any>, SwapErrorRight>>;
export declare const getJupiterSwapInstructions: ({ apiUrl, fromAddress, toAddress, rawQuote, feeAccount, }: GetJupiterSwapArgs) => Promise<Result<AxiosResponse<SwapInstructionsResponse, any>, SwapErrorRight>>;
export declare const getFeeTokenAccountAndInstruction: ({ feePayerPubKey, programId, buyAssetReferralPubKey, sellAssetReferralPubKey, buyTokenId, sellTokenId, instructionData, connection, }: {
    feePayerPubKey: PublicKey;
    programId: PublicKey;
    buyAssetReferralPubKey: PublicKey;
    sellAssetReferralPubKey: PublicKey;
    buyTokenId: string;
    sellTokenId: string;
    instructionData: Buffer;
    connection: Connection;
}) => Promise<{
    tokenAccount?: PublicKey;
    instruction?: TransactionInstruction | undefined;
}>;
export declare const calculateAccountCreationCosts: (instructions: TransactionInstruction[]) => string;
export declare const createSwapInstructions: ({ priceResponse, sendAddress, receiveAddress, affiliateBps, buyAsset, sellAsset, adapter, jupiterUrl, }: CreateInstructionsParams) => Promise<{
    instructions: TransactionInstruction[];
    addressLookupTableAddresses: string[];
}>;
export {};
