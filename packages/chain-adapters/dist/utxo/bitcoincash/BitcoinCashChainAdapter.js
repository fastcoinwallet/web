import { ASSET_REFERENCE, bchAssetId } from '@shapeshiftoss/caip';
import { KnownChainIds, UtxoAccountType } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import { ChainAdapterDisplayName } from '../../types';
import { UtxoBaseAdapter } from '../UtxoBaseAdapter';
const SUPPORTED_CHAIN_IDS = [KnownChainIds.BitcoinCashMainnet];
const DEFAULT_CHAIN_ID = KnownChainIds.BitcoinCashMainnet;
const SUPPORTED_ACCOUNT_TYPES = [UtxoAccountType.P2pkh];
export class ChainAdapter extends UtxoBaseAdapter {
    static defaultUtxoAccountType = UtxoAccountType.P2pkh;
    static rootBip44Params = {
        purpose: 44,
        coinType: Number(ASSET_REFERENCE.BitcoinCash),
        accountNumber: 0,
    };
    constructor(args) {
        super({
            assetId: bchAssetId,
            chainId: DEFAULT_CHAIN_ID,
            rootBip44Params: ChainAdapter.rootBip44Params,
            defaultUtxoAccountType: ChainAdapter.defaultUtxoAccountType,
            parser: new unchained.bitcoincash.TransactionParser({
                assetId: bchAssetId,
                chainId: args.chainId ?? DEFAULT_CHAIN_ID,
                midgardUrl: args.thorMidgardUrl,
            }),
            supportedAccountTypes: SUPPORTED_ACCOUNT_TYPES,
            supportedChainIds: SUPPORTED_CHAIN_IDS,
            ...args,
        });
    }
    getDisplayName() {
        return ChainAdapterDisplayName.BitcoinCash;
    }
    getName() {
        const enumIndex = Object.values(ChainAdapterDisplayName).indexOf(ChainAdapterDisplayName.BitcoinCash);
        return Object.keys(ChainAdapterDisplayName)[enumIndex];
    }
    getType() {
        return KnownChainIds.BitcoinCashMainnet;
    }
    getFeeAssetId() {
        return this.assetId;
    }
}
