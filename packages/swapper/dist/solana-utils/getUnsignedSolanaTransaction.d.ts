import type { SolanaSignTx } from '@shapeshiftoss/hdwallet-core';
import type { GetUnsignedSolanaTransactionArgs } from '../types';
export declare const getUnsignedSolanaTransaction: ({ stepIndex, tradeQuote, from, assertGetSolanaChainAdapter, }: GetUnsignedSolanaTransactionArgs) => Promise<SolanaSignTx>;
