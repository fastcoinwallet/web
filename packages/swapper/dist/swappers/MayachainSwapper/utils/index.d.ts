import type { Asset } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { SwapErrorRight } from '../../../types';
export declare const assertValidTrade: ({ buyAsset, sellAsset, }: {
    buyAsset: Asset;
    sellAsset: Asset;
}) => Result<boolean, SwapErrorRight>;
