import type { AssetId } from '@shapeshiftoss/caip';
import type { RootBip44Params } from '@shapeshiftoss/types';
import { KnownChainIds, UtxoAccountType } from '@shapeshiftoss/types';
import type { FeeDataEstimate, GetFeeDataInput } from '../../types';
import { ChainAdapterDisplayName } from '../../types';
import type { ChainAdapterArgs } from '../UtxoBaseAdapter';
import { UtxoBaseAdapter } from '../UtxoBaseAdapter';
export declare class ChainAdapter extends UtxoBaseAdapter<KnownChainIds.DogecoinMainnet> {
    static readonly defaultUtxoAccountType = UtxoAccountType.P2pkh;
    static readonly rootBip44Params: RootBip44Params;
    constructor(args: ChainAdapterArgs);
    getDisplayName(): ChainAdapterDisplayName;
    getName(): string;
    getType(): KnownChainIds.DogecoinMainnet;
    getFeeAssetId(): AssetId;
    getFeeData({ to, value, chainSpecific: { from, pubkey, opReturnData }, sendMax, }: GetFeeDataInput<KnownChainIds.DogecoinMainnet>): Promise<FeeDataEstimate<KnownChainIds.DogecoinMainnet>>;
}
