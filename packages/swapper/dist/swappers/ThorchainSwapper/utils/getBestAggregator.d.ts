import type { Asset } from '@shapeshiftoss/types';
import type { Token } from '@uniswap/sdk-core';
export declare const getBestAggregator: (buyAsset: Asset, sellToken: Token, buyToken: Token, sellAmountIncludingProtocolFeesCryptoBaseUnit: string) => Promise<import("@sniptt/monads/build/result/result").ResErr<unknown, import("../../../types").SwapErrorRight> | import("@sniptt/monads/build/result/result").ResOk<{
    bestAggregator: import("./longTailHelpers").AggregatorContract;
    quotedAmountOut: bigint;
}, never>>;
