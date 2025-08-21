import type { AssetId } from '../../assetId/assetId';
export declare const mtPelerinSymbolToAssetIds: (id: string) => AssetId[];
export declare const assetIdToMtPelerinSymbol: (assetId: AssetId) => string | undefined;
/**
 * Convert a mtPelerin asset identifier to a MtPelerin chain identifier for use in MtPelerin HTTP URLs
 *
 * @param {string} assetId - an assetId string referencing a specific asset; e.g., ethAssetId
 * @returns {string} - a MtPelerin network identifier; e.g., 'mainnet'
 */
export declare const getMtPelerinNetFromAssetId: (assetId: AssetId) => string | undefined;
