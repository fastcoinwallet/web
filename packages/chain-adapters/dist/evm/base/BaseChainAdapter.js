import { ASSET_REFERENCE, baseAssetId } from '@shapeshiftoss/caip';
import { KnownChainIds } from '@shapeshiftoss/types';
import * as unchained from '@shapeshiftoss/unchained-client';
import BigNumber from 'bignumber.js';
import { ErrorHandler } from '../../error/ErrorHandler';
import { ChainAdapterDisplayName } from '../../types';
import { bnOrZero } from '../../utils';
import { EvmBaseAdapter } from '../EvmBaseAdapter';
const SUPPORTED_CHAIN_IDS = [KnownChainIds.BaseMainnet];
const DEFAULT_CHAIN_ID = KnownChainIds.BaseMainnet;
export const isBaseChainAdapter = (adapter) => {
    return adapter.getType() === KnownChainIds.BaseMainnet;
};
export class ChainAdapter extends EvmBaseAdapter {
    static rootBip44Params = {
        purpose: 44,
        coinType: Number(ASSET_REFERENCE.Base),
        accountNumber: 0,
    };
    api;
    constructor(args) {
        super({
            assetId: baseAssetId,
            chainId: DEFAULT_CHAIN_ID,
            rootBip44Params: ChainAdapter.rootBip44Params,
            parser: new unchained.base.TransactionParser({
                assetId: baseAssetId,
                chainId: args.chainId ?? DEFAULT_CHAIN_ID,
                rpcUrl: args.rpcUrl,
                api: args.providers.http,
            }),
            supportedChainIds: SUPPORTED_CHAIN_IDS,
            ...args,
        });
        this.api = args.providers.http;
    }
    getDisplayName() {
        return ChainAdapterDisplayName.Base;
    }
    getName() {
        const enumIndex = Object.values(ChainAdapterDisplayName).indexOf(ChainAdapterDisplayName.Base);
        return Object.keys(ChainAdapterDisplayName)[enumIndex];
    }
    getType() {
        return KnownChainIds.BaseMainnet;
    }
    getFeeAssetId() {
        return this.assetId;
    }
    async getGasFeeData() {
        try {
            const { fast, average, slow, l1GasPrice } = await this.api.getGasFees();
            return {
                fast: { ...fast, l1GasPrice },
                average: { ...average, l1GasPrice },
                slow: { ...slow, l1GasPrice },
            };
        }
        catch (err) {
            return ErrorHandler(err, {
                translation: 'chainAdapters.errors.getGasFeeData',
            });
        }
    }
    async getFeeData(input) {
        try {
            const { gasLimit, l1GasLimit } = await this.api.estimateGas({
                estimateGasBody: this.buildEstimateGasBody(input),
            });
            const { fast, average, slow } = await this.getGasFeeData();
            return {
                fast: {
                    txFee: bnOrZero(BigNumber.max(fast.gasPrice, fast.maxFeePerGas ?? 0)
                        .times(gasLimit)
                        .plus(bnOrZero(fast.l1GasPrice).times(l1GasLimit))).toFixed(0),
                    chainSpecific: { gasLimit, l1GasLimit, ...fast },
                },
                average: {
                    txFee: bnOrZero(BigNumber.max(average.gasPrice, average.maxFeePerGas ?? 0)
                        .times(gasLimit)
                        .plus(bnOrZero(average.l1GasPrice).times(l1GasLimit))).toFixed(0),
                    chainSpecific: { gasLimit, l1GasLimit, ...average },
                },
                slow: {
                    txFee: bnOrZero(BigNumber.max(slow.gasPrice, slow.maxFeePerGas ?? 0)
                        .times(gasLimit)
                        .plus(bnOrZero(slow.l1GasPrice).times(l1GasLimit))).toFixed(0),
                    chainSpecific: { gasLimit, l1GasLimit, ...slow },
                },
            };
        }
        catch (err) {
            return ErrorHandler(err, {
                translation: 'chainAdapters.errors.getFeeData',
            });
        }
    }
}
