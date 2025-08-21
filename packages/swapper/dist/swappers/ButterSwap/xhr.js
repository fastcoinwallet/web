import { fromAssetId, solanaChainId } from '@shapeshiftoss/caip';
import { chainIdToFeeAssetId } from '@shapeshiftoss/utils';
import { Err, Ok } from '@sniptt/monads';
import { zeroAddress } from 'viem';
import { TradeQuoteError } from '../../types';
import { makeSwapErrorRight } from '../../utils';
import { getTreasuryAddressFromChainId } from '../utils/helpers/helpers';
import { butterHistoryService } from './utils/butterSwapHistoryService';
import { butterService } from './utils/butterSwapService';
import { chainIdToButterSwapChainId } from './utils/helpers';
export var ButterSwapErrorCode;
(function (ButterSwapErrorCode) {
    ButterSwapErrorCode[ButterSwapErrorCode["ParameterError"] = 2000] = "ParameterError";
    ButterSwapErrorCode[ButterSwapErrorCode["ChainNotSupported"] = 2001] = "ChainNotSupported";
    ButterSwapErrorCode[ButterSwapErrorCode["TokenNotSupported"] = 2002] = "TokenNotSupported";
    ButterSwapErrorCode[ButterSwapErrorCode["NoRouteFound"] = 2003] = "NoRouteFound";
    ButterSwapErrorCode[ButterSwapErrorCode["InsufficientLiquidity"] = 2004] = "InsufficientLiquidity";
    ButterSwapErrorCode[ButterSwapErrorCode["SlippageOutOfRange"] = 2005] = "SlippageOutOfRange";
    ButterSwapErrorCode[ButterSwapErrorCode["InsufficientAmount"] = 2006] = "InsufficientAmount";
    ButterSwapErrorCode[ButterSwapErrorCode["InvalidAddress"] = 2007] = "InvalidAddress";
})(ButterSwapErrorCode || (ButterSwapErrorCode = {}));
const SOLANA_NATIVE_ADDRESS = 'So11111111111111111111111111111111111111112';
export const getButterRoute = async ({ sellAsset, buyAsset, sellAmountCryptoBaseUnit, slippage, affiliate, }) => {
    const butterFromChainId = chainIdToButterSwapChainId(sellAsset.chainId);
    const butterToChainId = chainIdToButterSwapChainId(buyAsset.chainId);
    if (!butterFromChainId || !butterToChainId) {
        return Err(makeSwapErrorRight({
            message: '[getButterRoute] Unsupported chainId',
            code: TradeQuoteError.UnsupportedChain,
        }));
    }
    const feeAssetId = chainIdToFeeAssetId(sellAsset.chainId);
    const sellAssetIsNative = sellAsset.assetId === feeAssetId;
    const buyAssetIsNative = buyAsset.assetId === chainIdToFeeAssetId(buyAsset.chainId);
    const { assetReference: sellAssetAddressRaw } = fromAssetId(sellAsset.assetId);
    const { assetReference: buyAssetAddressRaw } = fromAssetId(buyAsset.assetId);
    const sellAssetAddress = (() => {
        if (sellAsset.chainId === solanaChainId && sellAssetIsNative)
            return SOLANA_NATIVE_ADDRESS;
        if (sellAssetIsNative)
            return zeroAddress;
        return sellAssetAddressRaw;
    })();
    const buyAssetAddress = (() => {
        if (buyAsset.chainId === solanaChainId && buyAssetIsNative)
            return SOLANA_NATIVE_ADDRESS;
        if (buyAssetIsNative)
            return zeroAddress;
        return buyAssetAddressRaw;
    })();
    const isSameChainSolanaSwap = sellAsset.chainId === solanaChainId && buyAsset.chainId === solanaChainId;
    const params = {
        fromChainId: butterFromChainId,
        tokenInAddress: sellAssetAddress,
        toChainId: butterToChainId,
        tokenOutAddress: buyAssetAddress,
        amount: sellAmountCryptoBaseUnit,
        type: 'exactIn',
        slippage,
        entrance: 'shapeshift',
        affiliate,
        // This is only required to collect affiliate fees for same-chain Solana swaps. For EVM swaps the default referrer address (EVM) of the affiliate code is used.
        ...(isSameChainSolanaSwap && { referrer: getTreasuryAddressFromChainId(solanaChainId) }),
    };
    const result = await butterService.get('/route', { params });
    if (result.isErr())
        return Err(result.unwrapErr());
    const data = result.unwrap().data;
    return Ok(data);
};
export const fetchTxData = async ({ hash, slippage, from, receiver, }) => {
    const result = await butterService.get('/swap', {
        params: { hash, slippage, from, receiver },
    });
    if (result.isErr())
        return Err(result.unwrapErr());
    const data = result.unwrap().data;
    return Ok(data);
};
export function isRouteSuccess(response) {
    return response.errno === 0;
}
export function isBuildTxSuccess(response) {
    return response.errno === 0;
}
/**
 * @see https://docs.butternetwork.io/butter-swap-integration/butter-api-for-swap-data/get-swap-history-by-source-hash
 */
export const getBridgeInfoBySourceHash = async (hash) => {
    try {
        const result = await butterHistoryService.get('/api/queryBridgeInfoBySourceHash', {
            params: { hash },
        });
        if (result.isErr()) {
            throw result.unwrapErr();
        }
        const data = result.unwrap().data;
        if (!data || !data.data || !data.data.info) {
            return Ok(undefined);
        }
        return Ok(data.data.info);
    }
    catch (e) {
        return Ok(undefined);
    }
};
/**
 * Get detailed bridge information by ID
 * This endpoint is undocumented by Butter, but used in their UI
 */
export const getBridgeInfoById = async (id) => {
    try {
        const result = await butterHistoryService.get('/api/queryBridgeInfoById', {
            params: { id },
        });
        if (result.isErr()) {
            throw result.unwrapErr();
        }
        const data = result.unwrap().data;
        if (!data || !data.data || !data.data.info) {
            return Ok(undefined);
        }
        return Ok(data.data.info);
    }
    catch (e) {
        return Ok(undefined);
    }
};
/**
 * Maps ButterSwap API error codes to human-readable error types.
 * @see https://docs.butternetwork.io/butter-swap-integration/butter-api-for-routing/error-code-list
 */
export function butterSwapErrorToTradeQuoteError(errno) {
    switch (errno) {
        case ButterSwapErrorCode.ParameterError:
            return TradeQuoteError.QueryFailed;
        case ButterSwapErrorCode.ChainNotSupported:
            return TradeQuoteError.UnsupportedChain;
        case ButterSwapErrorCode.TokenNotSupported:
            return TradeQuoteError.UnsupportedTradePair;
        case ButterSwapErrorCode.NoRouteFound:
            return TradeQuoteError.NoRouteFound;
        case ButterSwapErrorCode.InsufficientLiquidity:
            return TradeQuoteError.NoRouteFound;
        case ButterSwapErrorCode.SlippageOutOfRange:
            return TradeQuoteError.FinalQuoteMaxSlippageExceeded;
        case ButterSwapErrorCode.InsufficientAmount:
            return TradeQuoteError.SellAmountBelowMinimum;
        case ButterSwapErrorCode.InvalidAddress:
            return TradeQuoteError.QueryFailed;
        default:
            return TradeQuoteError.QueryFailed;
    }
}
