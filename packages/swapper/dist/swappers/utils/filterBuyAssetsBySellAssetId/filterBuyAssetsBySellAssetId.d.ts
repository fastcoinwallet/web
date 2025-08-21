import type { Asset } from '@shapeshiftoss/types';
import type { BuyAssetBySellIdInput } from '../../../types';
export declare const filterSameChainEvmBuyAssetsBySellAssetId: (input: BuyAssetBySellIdInput) => Asset[];
export declare const filterCrossChainEvmBuyAssetsBySellAssetId: (input: BuyAssetBySellIdInput) => Asset[];
