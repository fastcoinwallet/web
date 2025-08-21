import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { Asset } from '@shapeshiftoss/types';
export declare const chainIdToFeeAsset: (assetsById: Partial<Record<AssetId, Asset>>, chainId: ChainId) => Asset | undefined;
