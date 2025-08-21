import type { Asset } from '@shapeshiftoss/types';
import type { Address } from 'viem';
import type { SwapperConfig, SwapperName } from '../../types';
type GetThorTxDataArgs = {
    sellAsset: Asset;
    sellAmountCryptoBaseUnit: string;
    memo: string;
    expiry: number;
    config: SwapperConfig;
    swapperName: SwapperName;
};
type GetThorTxDataReturn = {
    data: string;
    router: Address;
    vault: Address;
};
export declare const getThorTxData: ({ sellAsset, sellAmountCryptoBaseUnit, memo, expiry, config, swapperName, }: GetThorTxDataArgs) => Promise<GetThorTxDataReturn>;
export {};
