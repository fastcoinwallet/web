import invert from 'lodash/invert';
import toLower from 'lodash/toLower';
import * as adapters from './generated';
export const baseUrl = 'https://rest.coincap.io/v3';
const apiKey = process.env.COINCAP_API_KEY || '';
export const coincapAssetUrl = `${baseUrl}/assets?limit=2000&apiKey=${apiKey}`;
const generatedAssetIdToCoinCapMap = Object.values(adapters).reduce((acc, cur) => ({
    ...acc,
    ...cur,
}));
const generatedCoinCapToAssetIdMap = invert(generatedAssetIdToCoinCapMap);
export const coincapToAssetId = (id) => generatedCoinCapToAssetIdMap[id];
export const assetIdToCoinCap = (assetId) => generatedAssetIdToCoinCapMap[toLower(assetId)];
