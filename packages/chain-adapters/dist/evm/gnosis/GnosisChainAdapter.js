import { ASSET_REFERENCE, gnosisAssetId } from '@shapeshiftoss/caip';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import { ChainAdapterDisplayName } from '../../types';
import { EvmBaseAdapter } from '../EvmBaseAdapter';
const SUPPORTED_CHAIN_IDS = [KnownChainIds.GnosisMainnet];
const DEFAULT_CHAIN_ID = KnownChainIds.GnosisMainnet;
export class ChainAdapter extends EvmBaseAdapter {
    static rootBip44Params = {
        purpose: 44,
        coinType: Number(ASSET_REFERENCE.Gnosis),
        accountNumber: 0,
    };
    constructor(args) {
        super({
            assetId: gnosisAssetId,
            chainId: DEFAULT_CHAIN_ID,
            supportedChainIds: SUPPORTED_CHAIN_IDS,
            rootBip44Params: ChainAdapter.rootBip44Params,
            parser: new unchained.gnosis.TransactionParser({
                assetId: gnosisAssetId,
                chainId: args.chainId ?? DEFAULT_CHAIN_ID,
                rpcUrl: args.rpcUrl,
                api: args.providers.http,
            }),
            ...args,
        });
    }
    getDisplayName() {
        return ChainAdapterDisplayName.Gnosis;
    }
    getName() {
        const enumIndex = Object.values(ChainAdapterDisplayName).indexOf(ChainAdapterDisplayName.Gnosis);
        return Object.keys(ChainAdapterDisplayName)[enumIndex];
    }
    getType() {
        return KnownChainIds.GnosisMainnet;
    }
    getFeeAssetId() {
        return this.assetId;
    }
}
