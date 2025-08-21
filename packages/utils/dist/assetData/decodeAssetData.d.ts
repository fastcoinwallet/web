import type { AssetId } from '@shapeshiftoss/caip';
import type { Asset } from '@shapeshiftoss/types';
import type { EncodedAssetData } from './types';
export declare const decodeAssetData: (encodedAssetData: EncodedAssetData) => {
    assetData: Record<AssetId, Asset>;
    sortedAssetIds: AssetId[];
};
