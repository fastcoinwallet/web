import type { AssetId } from '@shapeshiftoss/caip';
import type { RootBip44Params } from '@shapeshiftoss/types';
import { KnownChainIds, UtxoAccountType } from '@shapeshiftoss/types';
import { ChainAdapterDisplayName } from '../../types';
import type { ChainAdapterArgs as BaseChainAdapterArgs } from '../UtxoBaseAdapter';
import { UtxoBaseAdapter } from '../UtxoBaseAdapter';
export interface ChainAdapterArgs extends BaseChainAdapterArgs {
    mayaMidgardUrl: string;
}
export declare class ChainAdapter extends UtxoBaseAdapter<KnownChainIds.BitcoinMainnet> {
    static readonly defaultUtxoAccountType = UtxoAccountType.SegwitNative;
    static readonly rootBip44Params: RootBip44Params;
    constructor(args: ChainAdapterArgs);
    getDisplayName(): ChainAdapterDisplayName;
    getName(): string;
    getType(): KnownChainIds.BitcoinMainnet;
    getFeeAssetId(): AssetId;
}
