import type { AssetId } from '@shapeshiftoss/caip';
import type { RootBip44Params } from '@shapeshiftoss/types';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import type { FeeDataEstimate, GetFeeDataInput } from '../../types';
import { ChainAdapterDisplayName } from '../../types';
import type { ChainAdapterArgs as BaseChainAdapterArgs } from '../EvmBaseAdapter';
import { EvmBaseAdapter } from '../EvmBaseAdapter';
import type { GasFeeDataEstimate } from '../types';
export interface ChainAdapterArgs extends BaseChainAdapterArgs<unchained.bnbsmartchain.V1Api> {
    midgardUrl: string;
}
export declare class ChainAdapter extends EvmBaseAdapter<KnownChainIds.BnbSmartChainMainnet> {
    static readonly rootBip44Params: RootBip44Params;
    constructor(args: ChainAdapterArgs);
    getDisplayName(): ChainAdapterDisplayName;
    getName(): string;
    getType(): KnownChainIds.BnbSmartChainMainnet;
    getFeeAssetId(): AssetId;
    getGasFeeData(): Promise<GasFeeDataEstimate & {
        baseFeePerGas?: string;
    }>;
    getFeeData(input: GetFeeDataInput<KnownChainIds.BnbSmartChainMainnet>): Promise<FeeDataEstimate<KnownChainIds.BnbSmartChainMainnet>>;
}
