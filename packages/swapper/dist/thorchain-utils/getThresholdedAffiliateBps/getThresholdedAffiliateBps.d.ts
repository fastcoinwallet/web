import type { Asset } from '@shapeshiftoss/types';
import type { SwapperConfig, SwapperName } from '../../types';
export declare const getOutboundFeeInSellAssetThorBaseUnit: (runePerAsset: string, swapperName: SwapperName) => import("bignumber.js").BigNumber;
export declare const getExpectedAffiliateFeeSellAssetThorUnit: (sellAmountCryptoBaseUnit: string, sellAsset: Asset, affiliateBps: string, swapperName: SwapperName) => import("bignumber.js").BigNumber;
export declare const getThresholdedAffiliateBps: ({ sellAsset, affiliateBps, sellAmountCryptoBaseUnit, config, swapperName, }: {
    sellAsset: Asset;
    affiliateBps: string;
    sellAmountCryptoBaseUnit: string;
    config: SwapperConfig;
    swapperName: SwapperName;
}) => Promise<string>;
