import invert from 'lodash/invert';
import generatedTradableAssetMap from '../../generated/generatedTradableAssetMap.json';
const mayaPoolIdAssetIdSymbolMap = generatedTradableAssetMap;
export const assetIdToMayaPoolAssetIdMap = invert(mayaPoolIdAssetIdSymbolMap);
export const mayaPoolAssetIdToAssetId = (id) => mayaPoolIdAssetIdSymbolMap[id.toUpperCase()];
export const assetIdToMayaPoolAssetId = ({ assetId }) => assetIdToMayaPoolAssetIdMap[assetId.toLowerCase()];
