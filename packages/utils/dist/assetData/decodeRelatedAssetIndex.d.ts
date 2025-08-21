import type { AssetId } from '@shapeshiftoss/caip';
import type { EncodedRelatedAssetIndex } from './types';
export declare const decodeRelatedAssetIndex: (encodedRelatedAssetIndex: EncodedRelatedAssetIndex, sortedAssetIds: AssetId[]) => Record<AssetId, AssetId[]>;
