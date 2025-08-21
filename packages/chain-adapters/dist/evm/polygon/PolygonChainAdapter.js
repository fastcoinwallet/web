import { ASSET_REFERENCE, polygonAssetId } from '@shapeshiftoss/caip';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import { ChainAdapterDisplayName } from '../../types';
import { EvmBaseAdapter } from '../EvmBaseAdapter';
const SUPPORTED_CHAIN_IDS = [KnownChainIds.PolygonMainnet];
const DEFAULT_CHAIN_ID = KnownChainIds.PolygonMainnet;
export class ChainAdapter extends EvmBaseAdapter {
    static rootBip44Params = {
        purpose: 44,
        coinType: Number(ASSET_REFERENCE.Polygon),
        accountNumber: 0,
    };
    constructor(args) {
        super({
            assetId: polygonAssetId,
            chainId: DEFAULT_CHAIN_ID,
            supportedChainIds: SUPPORTED_CHAIN_IDS,
            rootBip44Params: ChainAdapter.rootBip44Params,
            parser: new unchained.polygon.TransactionParser({
                assetId: polygonAssetId,
                chainId: args.chainId ?? DEFAULT_CHAIN_ID,
                rpcUrl: args.rpcUrl,
                api: args.providers.http,
            }),
            ...args,
        });
    }
    getDisplayName() {
        return ChainAdapterDisplayName.Polygon;
    }
    getName() {
        const enumIndex = Object.values(ChainAdapterDisplayName).indexOf(ChainAdapterDisplayName.Polygon);
        return Object.keys(ChainAdapterDisplayName)[enumIndex];
    }
    getType() {
        return KnownChainIds.PolygonMainnet;
    }
    getFeeAssetId() {
        return this.assetId;
    }
}
