import type { AssetId } from '@shapeshiftoss/caip';
export declare const assetIdToThorPoolAssetIdMap: import("lodash").Dictionary<string>;
export declare const thorPoolAssetIdToAssetId: (id: string) => AssetId | undefined;
export declare const assetIdToThorPoolAssetId: ({ assetId }: {
    assetId: AssetId;
}) => string | undefined;
