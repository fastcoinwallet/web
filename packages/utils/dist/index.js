import { ASSET_NAMESPACE, fromAssetId } from '@shapeshiftoss/caip';
import { isNull, isUndefined } from 'lodash';
export * from './makeAsset/makeAsset';
export * from './assertUnreachable';
export * from './sha256';
export * from './chainIdToFeeAsset';
export * from './chainIdToFeeAssetId';
export * from './utxo';
export * from './bignumber/bignumber';
export * from './basisPoints';
export * from './baseUnits/baseUnits';
export * from './promises';
export * from './treasury';
export * from './timeout';
export * from './createThrottle';
export * from './historyTimeframe';
export * from './getNativeFeeAssetReference';
export * from './assetData';
export * from './unfreeze';
export * from './getAssetNamespaceFromChainId';
export * from './getChainShortName';
export const isSome = (option) => !isUndefined(option) && !isNull(option);
export const isToken = (assetId) => {
    switch (fromAssetId(assetId).assetNamespace) {
        case ASSET_NAMESPACE.erc20:
        case ASSET_NAMESPACE.erc721:
        case ASSET_NAMESPACE.erc1155:
        case ASSET_NAMESPACE.bep20:
        case ASSET_NAMESPACE.bep721:
        case ASSET_NAMESPACE.bep1155:
        case ASSET_NAMESPACE.splToken:
            return true;
        default:
            return false;
    }
};
export const isSplToken = (assetId) => {
    return fromAssetId(assetId).assetNamespace === ASSET_NAMESPACE.splToken;
};
export const contractAddressOrUndefined = (assetId) => isToken(assetId) || isSplToken(assetId) ? fromAssetId(assetId).assetReference : undefined;
