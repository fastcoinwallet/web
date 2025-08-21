import type { Asset } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { SwapErrorRight } from '../types';
import { SwapperName } from '../types';
import type { ThornodePoolResponse } from './types';
type GetPoolDetailsArgs = {
    buyAsset: Asset;
    sellAsset: Asset;
    url: string;
    swapperName: SwapperName;
};
type PoolDetails = {
    buyPool?: ThornodePoolResponse;
    buyPoolId?: string;
    sellPool?: ThornodePoolResponse;
    sellPoolId?: string;
    streamingInterval: number;
};
export declare const getPoolDetails: (args: GetPoolDetailsArgs) => Promise<Result<PoolDetails, SwapErrorRight>>;
export {};
