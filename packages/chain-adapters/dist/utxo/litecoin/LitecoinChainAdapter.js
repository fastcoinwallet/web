import { ASSET_REFERENCE, ltcAssetId } from '@shapeshiftoss/caip';
import { KnownChainIds, UtxoAccountType } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import { ChainAdapterDisplayName } from '../../types';
import { UtxoBaseAdapter } from '../UtxoBaseAdapter';
const SUPPORTED_CHAIN_IDS = [KnownChainIds.LitecoinMainnet];
const DEFAULT_CHAIN_ID = KnownChainIds.LitecoinMainnet;
const SUPPORTED_ACCOUNT_TYPES = [
    UtxoAccountType.SegwitNative,
    UtxoAccountType.SegwitP2sh,
    UtxoAccountType.P2pkh,
];
export class ChainAdapter extends UtxoBaseAdapter {
    static defaultUtxoAccountType = UtxoAccountType.SegwitNative;
    static rootBip44Params = {
        purpose: 84,
        coinType: Number(ASSET_REFERENCE.Litecoin),
        accountNumber: 0,
    };
    constructor(args) {
        super({
            assetId: ltcAssetId,
            chainId: DEFAULT_CHAIN_ID,
            rootBip44Params: ChainAdapter.rootBip44Params,
            defaultUtxoAccountType: ChainAdapter.defaultUtxoAccountType,
            parser: new unchained.litecoin.TransactionParser({
                assetId: ltcAssetId,
                chainId: args.chainId ?? DEFAULT_CHAIN_ID,
                midgardUrl: args.thorMidgardUrl,
            }),
            supportedAccountTypes: SUPPORTED_ACCOUNT_TYPES,
            supportedChainIds: SUPPORTED_CHAIN_IDS,
            ...args,
        });
    }
    getDisplayName() {
        return ChainAdapterDisplayName.Litecoin;
    }
    getName() {
        const enumIndex = Object.values(ChainAdapterDisplayName).indexOf(ChainAdapterDisplayName.Litecoin);
        return Object.keys(ChainAdapterDisplayName)[enumIndex];
    }
    getType() {
        return KnownChainIds.LitecoinMainnet;
    }
    getFeeAssetId() {
        return this.assetId;
    }
}
