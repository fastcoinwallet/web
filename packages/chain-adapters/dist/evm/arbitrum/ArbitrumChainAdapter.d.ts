import type { AssetId } from '@shapeshiftoss/caip';
import type { RootBip44Params } from '@shapeshiftoss/types';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import { ChainAdapterDisplayName } from '../../types';
import type { ChainAdapterArgs as BaseChainAdapterArgs } from '../EvmBaseAdapter';
import { EvmBaseAdapter } from '../EvmBaseAdapter';
export interface ChainAdapterArgs extends BaseChainAdapterArgs<unchained.arbitrum.V1Api> {
    mayaMidgardUrl: string;
}
export declare class ChainAdapter extends EvmBaseAdapter<KnownChainIds.ArbitrumMainnet> {
    static readonly rootBip44Params: RootBip44Params;
    constructor(args: ChainAdapterArgs);
    getDisplayName(): ChainAdapterDisplayName;
    getName(): string;
    getType(): KnownChainIds.ArbitrumMainnet;
    getFeeAssetId(): AssetId;
}
