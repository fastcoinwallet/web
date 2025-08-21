import { ASSET_REFERENCE, ethAssetId } from '@shapeshiftoss/caip';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import { ChainAdapterDisplayName, ValidAddressResultType } from '../../types';
import { EvmBaseAdapter } from '../EvmBaseAdapter';
const SUPPORTED_CHAIN_IDS = [KnownChainIds.EthereumMainnet];
const DEFAULT_CHAIN_ID = KnownChainIds.EthereumMainnet;
export class ChainAdapter extends EvmBaseAdapter {
    static rootBip44Params = {
        purpose: 44,
        coinType: Number(ASSET_REFERENCE.Ethereum),
        accountNumber: 0,
    };
    constructor(args) {
        super({
            assetId: ethAssetId,
            chainId: DEFAULT_CHAIN_ID,
            rootBip44Params: ChainAdapter.rootBip44Params,
            parser: new unchained.ethereum.TransactionParser({
                assetId: ethAssetId,
                chainId: args.chainId ?? DEFAULT_CHAIN_ID,
                rpcUrl: args.rpcUrl,
                api: args.providers.http,
                thorMidgardUrl: args.thorMidgardUrl,
                mayaMidgardUrl: args.mayaMidgardUrl,
            }),
            supportedChainIds: SUPPORTED_CHAIN_IDS,
            ...args,
        });
    }
    getDisplayName() {
        return ChainAdapterDisplayName.Ethereum;
    }
    getName() {
        const enumIndex = Object.values(ChainAdapterDisplayName).indexOf(ChainAdapterDisplayName.Ethereum);
        return Object.keys(ChainAdapterDisplayName)[enumIndex];
    }
    getType() {
        return KnownChainIds.EthereumMainnet;
    }
    getFeeAssetId() {
        return this.assetId;
    }
    validateEnsAddress(address) {
        const isValidEnsAddress = /^([0-9A-Z]([-0-9A-Z]*[0-9A-Z])?\.)+eth$/i.test(address);
        if (isValidEnsAddress)
            return { valid: true, result: ValidAddressResultType.Valid };
        return { valid: false, result: ValidAddressResultType.Invalid };
    }
}
