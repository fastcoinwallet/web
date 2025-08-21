import { toAssetId } from '@shapeshiftoss/caip';
import { ethers } from 'ethers';
import { erc20Abi } from 'viem';
import { getSigHash } from './utils';
export class Parser {
    provider;
    chainId;
    abiInterface = new ethers.Interface(erc20Abi);
    supportedFunctions;
    constructor(args) {
        this.provider = args.provider;
        this.chainId = args.chainId;
        const approveSigHash = this.abiInterface.getFunction('approve')?.selector;
        if (!approveSigHash)
            throw new Error('Failed to get function selectors');
        this.supportedFunctions = {
            approveSigHash,
        };
    }
    async parse(tx) {
        if (!tx.inputData)
            return;
        const txSigHash = getSigHash(tx.inputData);
        if (!Object.values(this.supportedFunctions).some(hash => hash === txSigHash))
            return;
        const decoded = this.abiInterface.parseTransaction({ data: tx.inputData });
        // failed to decode input data
        if (!decoded)
            return;
        const data = {
            assetId: toAssetId({
                chainId: this.chainId,
                assetNamespace: 'erc20',
                assetReference: tx.to,
            }),
            method: decoded.name,
            parser: 'erc20',
        };
        switch (txSigHash) {
            case this.supportedFunctions.approveSigHash: {
                const amount = decoded.args.amount;
                const value = amount.toString();
                if (amount === 0n) {
                    return await Promise.resolve({ data: { ...data, method: 'revoke', value } });
                }
                return await Promise.resolve({ data: { ...data, value: value.toString() } });
            }
            default:
                return await Promise.resolve({ data });
        }
    }
}
