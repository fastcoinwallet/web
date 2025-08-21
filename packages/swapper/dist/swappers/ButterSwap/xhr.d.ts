import type { Asset } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { SwapErrorRight } from '../../types';
import { TradeQuoteError } from '../../types';
import type { BridgeInfo, BuildTxResponse, DetailedBridgeInfo, RouteResponse } from './types';
export declare enum ButterSwapErrorCode {
    ParameterError = 2000,
    ChainNotSupported = 2001,
    TokenNotSupported = 2002,
    NoRouteFound = 2003,
    InsufficientLiquidity = 2004,
    SlippageOutOfRange = 2005,
    InsufficientAmount = 2006,
    InvalidAddress = 2007
}
type ButterSwapPromise<T> = Promise<Result<T, SwapErrorRight>>;
/**
 * @see https://docs.butternetwork.io/butter-swap-integration/butter-api-for-routing/get-route
 */
export type GetButterRouteArgs = {
    sellAsset: Asset;
    buyAsset: Asset;
    sellAmountCryptoBaseUnit: string;
    slippage: string;
    affiliate?: string;
};
export declare const getButterRoute: ({ sellAsset, buyAsset, sellAmountCryptoBaseUnit, slippage, affiliate, }: GetButterRouteArgs) => ButterSwapPromise<RouteResponse>;
export type ButterBuildTxArgs = {
    hash: string;
    slippage: string;
    from: string;
    receiver: string;
};
export declare const fetchTxData: ({ hash, slippage, from, receiver, }: ButterBuildTxArgs) => ButterSwapPromise<BuildTxResponse>;
export declare function isRouteSuccess(response: RouteResponse): response is Extract<RouteResponse, {
    errno: 0;
}>;
export declare function isBuildTxSuccess(response: BuildTxResponse): response is Extract<BuildTxResponse, {
    errno: 0;
}>;
/**
 * @see https://docs.butternetwork.io/butter-swap-integration/butter-api-for-swap-data/get-swap-history-by-source-hash
 */
export declare const getBridgeInfoBySourceHash: (hash: string) => ButterSwapPromise<BridgeInfo | undefined>;
/**
 * Get detailed bridge information by ID
 * This endpoint is undocumented by Butter, but used in their UI
 */
export declare const getBridgeInfoById: (id: number) => ButterSwapPromise<DetailedBridgeInfo | undefined>;
/**
 * Maps ButterSwap API error codes to human-readable error types.
 * @see https://docs.butternetwork.io/butter-swap-integration/butter-api-for-routing/error-code-list
 */
export declare function butterSwapErrorToTradeQuoteError(errno: number): TradeQuoteError;
export {};
