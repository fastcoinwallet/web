import type { Asset } from '@shapeshiftoss/types';
import type { SwapperConfig, SwapperName } from '../../types';
type GetThorTxDataArgs = {
    sellAsset: Asset;
    config: SwapperConfig;
    swapperName: SwapperName;
};
type GetThorTxDataReturn = {
    vault: string;
};
export declare const getThorTxData: ({ sellAsset, config, swapperName, }: GetThorTxDataArgs) => Promise<GetThorTxDataReturn>;
export {};
