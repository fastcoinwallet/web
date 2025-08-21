import { fromChainId } from './chainId/chainId';
import { ASSET_NAMESPACE, ASSET_REFERENCE, CHAIN_NAMESPACE, CHAIN_REFERENCE, VALID_CHAIN_IDS, } from './constants';
import { isValidChainPartsPair } from './utils';
export const isChainNamespace = (maybeChainNamespace) => Object.values(CHAIN_NAMESPACE).includes(maybeChainNamespace);
export const isChainReference = (maybeChainReference) => Object.values(CHAIN_REFERENCE).includes(maybeChainReference);
export const isAssetNamespace = (maybeAssetNamespace) => Object.values(ASSET_NAMESPACE).includes(maybeAssetNamespace);
export const isAssetReference = (maybeAssetReference) => Object.values(ASSET_REFERENCE).includes(maybeAssetReference);
// NOTE: perf critical - benchmark any changes
export const isAssetId = (maybeAssetId) => {
    const slashIdx = maybeAssetId.indexOf('/');
    const chainId = maybeAssetId.substring(0, slashIdx);
    const assetParts = maybeAssetId.substring(slashIdx + 1);
    const { chainNamespace, chainReference } = fromChainId(chainId);
    const idx = assetParts.indexOf(':');
    const assetNamespace = assetParts.substring(0, idx);
    return isAssetIdParts(chainNamespace, chainReference, assetNamespace);
};
// NOTE: perf critical - benchmark any changes
export const isAssetIdParts = (maybeChainNamespace, maybeChainReference, maybeAssetNamespace) => {
    return (!!VALID_CHAIN_IDS[maybeChainNamespace]?.includes(maybeChainReference) && isAssetNamespace(maybeAssetNamespace));
};
// NOTE: perf critical - benchmark any changes
export const isChainId = (maybeChainId) => {
    const { chainNamespace, chainReference } = fromChainId(maybeChainId);
    return !!VALID_CHAIN_IDS[chainNamespace]?.includes(chainReference);
};
export const isChainIdParts = (chainNamespace, chainReference) => {
    return !!VALID_CHAIN_IDS[chainNamespace]?.includes(chainReference);
};
const getTypeGuardAssertion = (typeGuard, message) => {
    return (value) => {
        if ((value && !typeGuard(value)) || !value)
            throw new Error(`${message}: ${value}`);
    };
};
export const assertIsChainId = getTypeGuardAssertion(isChainId, 'assertIsChainId: unsupported ChainId');
export const assertIsChainNamespace = getTypeGuardAssertion(isChainNamespace, 'assertIsChainNamespace: unsupported ChainNamespace');
export const assertIsChainReference = getTypeGuardAssertion(isChainReference, 'assertIsChainReference: unsupported ChainReference');
export const assertIsAssetNamespace = getTypeGuardAssertion(isAssetNamespace, 'assertIsAssetNamespace: unsupported AssetNamespace');
export const assertIsAssetReference = getTypeGuardAssertion(isAssetReference, 'assertIsAssetReference: unsupported AssetReference');
export const assertValidChainPartsPair = (chainNamespace, chainReference) => {
    if (!isValidChainPartsPair(chainNamespace, chainReference))
        throw new Error(`toAssetId: Chain Reference ${chainReference} not supported for Chain Namespace ${chainNamespace}`);
};
