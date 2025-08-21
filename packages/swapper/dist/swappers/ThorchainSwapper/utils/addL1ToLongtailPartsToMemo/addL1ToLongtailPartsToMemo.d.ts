import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import BigNumber from 'bignumber.js';
import type { Address } from 'viem';
export declare const getMaxBytesLengthByChainId: (chainId: ChainId) => number;
export declare const addL1ToLongtailPartsToMemo: ({ sellAssetChainId, quotedMemo, aggregator, finalAssetAssetId, finalAssetAmountOut, slippageBps, longtailTokens, affiliate: _affiliate, }: {
    sellAssetChainId: ChainId;
    slippageBps: BigNumber.Value;
    quotedMemo: string;
    aggregator: Address;
    finalAssetAssetId: AssetId;
    finalAssetAmountOut: string;
    longtailTokens: AssetId[];
    affiliate: string;
}) => string;
