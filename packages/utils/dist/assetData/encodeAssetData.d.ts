import type { AssetId } from '@shapeshiftoss/caip';
import type { AssetsById } from '@shapeshiftoss/types';
import type { EncodedAssetData } from './types';
export declare const encodeAssetData: (sortedAssetIds: AssetId[], assetsById: AssetsById) => EncodedAssetData;
