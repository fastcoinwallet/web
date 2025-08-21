import type { Result } from '@sniptt/monads';
import type { AxiosResponse } from 'axios';
import type { SwapErrorRight, SwapperConfig } from 'packages/swapper/src/types';
import type { RelayQuote } from './types';
type NotifyTransactionIndexingParams = {
    requestId: string;
    chainId: string;
    tx: string;
};
export declare const notifyTransactionIndexing: (params: NotifyTransactionIndexingParams, config: SwapperConfig) => Promise<Result<AxiosResponse<RelayQuote, any>, SwapErrorRight>>;
export {};
