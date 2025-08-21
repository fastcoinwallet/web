import { arbitrumNovaChainId } from '@shapeshiftoss/caip';
import { isEvmChainId } from '@shapeshiftoss/chain-adapters';
const _filterEvmBuyAssetsBySellAssetId = ({ assets, sellAsset }, chainIdPredicate) => {
    // evm only
    if (!isEvmChainId(sellAsset.chainId))
        return [];
    return assets.filter(buyAsset => {
        // evm only AND chain id predicate with no arbitrum nova support for any swappers
        return (isEvmChainId(buyAsset.chainId) &&
            chainIdPredicate(buyAsset.chainId, sellAsset.chainId) &&
            buyAsset.chainId !== arbitrumNovaChainId);
    });
};
export const filterSameChainEvmBuyAssetsBySellAssetId = (input) => {
    const sameChainIdPredicate = (buyAssetChainId, sellAssetChainId) => buyAssetChainId === sellAssetChainId;
    return _filterEvmBuyAssetsBySellAssetId(input, sameChainIdPredicate);
};
export const filterCrossChainEvmBuyAssetsBySellAssetId = (input) => {
    const crossChainIdPredicate = (buyAssetChainId, sellAssetChainId) => buyAssetChainId !== sellAssetChainId;
    return _filterEvmBuyAssetsBySellAssetId(input, crossChainIdPredicate);
};
