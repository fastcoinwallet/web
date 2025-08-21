import type { AssetId } from '@shapeshiftoss/caip';
import type { Asset } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { SwapErrorRight, SwapperDeps, SwapperName } from '../types';
import type { ThornodeQuoteResponseSuccess } from './types';
type GetQuoteArgs = {
    sellAsset: Asset;
    buyAssetId: AssetId;
    sellAmountCryptoBaseUnit: string;
    receiveAddress: string | undefined;
    affiliateBps: string;
    swapperName: SwapperName;
} & ({
    streaming: true;
    streamingInterval: number;
} | {
    streaming?: false;
    streamingInterval?: never;
});
export declare const getQuote: (input: GetQuoteArgs, deps: SwapperDeps) => Promise<Result<ThornodeQuoteResponseSuccess, SwapErrorRight>>;
export {};
