import type { AssetId } from '@shapeshiftoss/caip';
import type { EncodedRelatedAssetIndex } from './types';
export declare const encodeRelatedAssetIndex: (relatedAssetIndex: Record<AssetId, AssetId[]>, sortedAssetIds: AssetId[]) => EncodedRelatedAssetIndex;
