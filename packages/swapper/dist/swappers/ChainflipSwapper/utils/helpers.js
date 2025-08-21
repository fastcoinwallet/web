import { fromAssetId } from '@shapeshiftoss/caip';
import { bn, bnOrZero, fromBaseUnit, isToken } from '@shapeshiftoss/utils';
import { Err, Ok } from '@sniptt/monads';
import { TradeQuoteError } from '../../../types';
import { makeSwapErrorRight } from '../../../utils';
import { ChainflipSupportedAssetIdsByChainId, ChainflipSupportedChainIds, chainIdToChainflipNetwork, } from '../constants';
import { chainflipService } from './chainflipService';
export const isSupportedChainId = (chainId) => {
    return ChainflipSupportedChainIds.includes(chainId);
};
export const isSupportedAssetId = (chainId, assetId) => {
    const supportedAssetIds = ChainflipSupportedAssetIdsByChainId[chainId];
    if (!supportedAssetIds)
        return false;
    return supportedAssetIds.includes(assetId);
};
export const calculateChainflipMinPrice = ({ sellAmountIncludingProtocolFeesCryptoBaseUnit, buyAmountAfterFeesCryptoBaseUnit, slippageTolerancePercentageDecimal, sellAsset, buyAsset, }) => {
    const sellAmountCryptoPrecision = fromBaseUnit(sellAmountIncludingProtocolFeesCryptoBaseUnit, sellAsset.precision);
    const buyAmountCryptoPrecision = fromBaseUnit(buyAmountAfterFeesCryptoBaseUnit, buyAsset.precision);
    const estimatedPrice = bn(buyAmountCryptoPrecision).div(sellAmountCryptoPrecision);
    // This is called minimumPrice upstream but this really is a rate, let's not honour confusing terminology
    const minimumRate = estimatedPrice
        .times(bn(1).minus(bnOrZero(slippageTolerancePercentageDecimal)))
        .toFixed(buyAsset.precision);
    return minimumRate;
};
export const getChainFlipSwap = ({ brokerUrl, apiKey, sourceAsset, destinationAsset, destinationAddress, maxBoostFee = 0, minimumPrice, refundAddress, retryDurationInBlocks = 150, commissionBps, numberOfChunks, chunkIntervalBlocks = 2, }) => {
    let swapUrl = `${brokerUrl}/swap` +
        `?apiKey=${apiKey}` +
        `&sourceAsset=${sourceAsset}` +
        `&destinationAsset=${destinationAsset}` +
        `&destinationAddress=${destinationAddress}` +
        `&boostFee=${maxBoostFee}` +
        `&minimumPrice=${minimumPrice}` +
        `&refundAddress=${refundAddress}` +
        `&retryDurationInBlocks=${retryDurationInBlocks}` +
        `&commissionBps=${commissionBps}`;
    if (numberOfChunks && chunkIntervalBlocks) {
        swapUrl += `&numberOfChunks=${numberOfChunks}`;
        swapUrl += `&chunkIntervalBlocks=${chunkIntervalBlocks}`;
    }
    return chainflipService.get(swapUrl);
};
const fetchChainFlipAssets = async ({ brokerUrl, }) => {
    const result = await chainflipService.get(`${brokerUrl}/assets`);
    return result.map(({ data }) => data.assets);
};
export const getChainFlipIdFromAssetId = async ({ assetId, brokerUrl, }) => {
    const maybeChainflipAssets = await fetchChainFlipAssets({
        brokerUrl,
    });
    const { assetReference, chainId } = fromAssetId(assetId);
    const _isToken = isToken(assetId);
    if (maybeChainflipAssets.isErr()) {
        return Err(makeSwapErrorRight({
            message: `Error fetching Chainflip assets`,
            code: TradeQuoteError.QueryFailed,
        }));
    }
    const chainflipAssets = maybeChainflipAssets.unwrap();
    const chainflipAsset = chainflipAssets.find(asset => {
        const isCorrectNetwork = asset.network === chainIdToChainflipNetwork[chainId];
        if (!isCorrectNetwork)
            return false;
        if (_isToken) {
            return asset.contractAddress?.toLowerCase() === assetReference.toLowerCase();
        }
        return !asset.contractAddress;
    });
    if (!chainflipAsset)
        return Err(makeSwapErrorRight({
            message: `Asset not supported by Chainflip`,
            code: TradeQuoteError.UnsupportedTradePair,
        }));
    return Ok(chainflipAsset.id);
};
