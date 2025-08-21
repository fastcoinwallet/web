import type { AssetId } from '@shapeshiftoss/caip';
import type { RootBip44Params } from '@shapeshiftoss/types';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import { ChainAdapterDisplayName } from '../../types';
import type { ChainAdapterArgs } from '../EvmBaseAdapter';
import { EvmBaseAdapter } from '../EvmBaseAdapter';
export declare class ChainAdapter extends EvmBaseAdapter<KnownChainIds.GnosisMainnet> {
    static readonly rootBip44Params: RootBip44Params;
    constructor(args: ChainAdapterArgs<unchained.gnosis.V1Api>);
    getDisplayName(): ChainAdapterDisplayName;
    getName(): string;
    getType(): KnownChainIds.GnosisMainnet;
    getFeeAssetId(): AssetId;
}
