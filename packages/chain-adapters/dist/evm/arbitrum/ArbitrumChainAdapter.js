import { arbitrumAssetId, ASSET_REFERENCE } from '@shapeshiftoss/caip';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import { ChainAdapterDisplayName } from '../../types';
import { EvmBaseAdapter } from '../EvmBaseAdapter';
const SUPPORTED_CHAIN_IDS = [KnownChainIds.ArbitrumMainnet];
const DEFAULT_CHAIN_ID = KnownChainIds.ArbitrumMainnet;
export class ChainAdapter extends EvmBaseAdapter {
    static rootBip44Params = {
        purpose: 44,
        coinType: Number(ASSET_REFERENCE.Arbitrum),
        accountNumber: 0,
    };
    constructor(args) {
        super({
            assetId: arbitrumAssetId,
            chainId: DEFAULT_CHAIN_ID,
            supportedChainIds: SUPPORTED_CHAIN_IDS,
            rootBip44Params: ChainAdapter.rootBip44Params,
            parser: new unchained.arbitrum.TransactionParser({
                assetId: arbitrumAssetId,
                chainId: args.chainId ?? DEFAULT_CHAIN_ID,
                rpcUrl: args.rpcUrl,
                api: args.providers.http,
                mayaMidgardUrl: args.mayaMidgardUrl,
            }),
            ...args,
        });
    }
    getDisplayName() {
        return ChainAdapterDisplayName.Arbitrum;
    }
    getName() {
        const enumIndex = Object.values(ChainAdapterDisplayName).indexOf(ChainAdapterDisplayName.Arbitrum);
        return Object.keys(ChainAdapterDisplayName)[enumIndex];
    }
    getType() {
        return KnownChainIds.ArbitrumMainnet;
    }
    getFeeAssetId() {
        return this.assetId;
    }
}
