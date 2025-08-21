import type { Result } from '@sniptt/monads';
import type { AxiosResponse } from 'axios';
import type { SwapErrorRight, SwapperConfig } from 'packages/swapper/src/types';
import type { RelayFetchQuoteParams, RelayQuote } from './types';
export declare const fetchRelayTrade: <T extends "rate" | "quote">(params: RelayFetchQuoteParams<T>, config: SwapperConfig) => Promise<Result<AxiosResponse<RelayQuote, any>, SwapErrorRight>>;
