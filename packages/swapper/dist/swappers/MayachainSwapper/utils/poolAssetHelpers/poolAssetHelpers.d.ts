import type { AssetId } from '@shapeshiftoss/caip';
export declare const assetIdToMayaPoolAssetIdMap: import("lodash").Dictionary<string>;
export declare const mayaPoolAssetIdToAssetId: (id: string) => AssetId | undefined;
export declare const assetIdToMayaPoolAssetId: ({ assetId }: {
    assetId: AssetId;
}) => string | undefined;
