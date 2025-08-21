import { RFOX_ABI } from '@shapeshiftoss/contracts';
import { ethers } from 'ethers';
import { getSigHash, txInteractsWithContract } from '.';
export class Parser {
    proxyContract;
    stakingAssetId;
    supportedFunctions;
    abiInterface = new ethers.Interface(RFOX_ABI);
    constructor(args) {
        this.proxyContract = args.proxyContract;
        this.stakingAssetId = args.stakingAssetId;
        const stake = this.abiInterface.getFunction('stake')?.selector;
        const unstake = this.abiInterface.getFunction('unstake')?.selector;
        const withdrawClaim = this.abiInterface.getFunction('withdraw(uint256)')?.selector;
        const withdraw = this.abiInterface.getFunction('withdraw()')?.selector;
        const setRuneAddress = this.abiInterface.getFunction('setRuneAddress')?.selector;
        if (!(stake && unstake && withdrawClaim && withdraw && setRuneAddress)) {
            throw new Error('Failed to get function selectors');
        }
        this.supportedFunctions = {
            stake,
            unstake,
            withdrawClaim,
            withdraw,
            setRuneAddress,
        };
    }
    async parse(tx) {
        if (!txInteractsWithContract(tx, this.proxyContract))
            return;
        if (!tx.inputData)
            return;
        const txSigHash = getSigHash(tx.inputData);
        if (!Object.values(this.supportedFunctions).some(hash => hash === txSigHash))
            return;
        const decoded = this.abiInterface.parseTransaction({ data: tx.inputData });
        if (!decoded)
            return;
        const data = {
            method: decoded.name,
            parser: 'rfox',
            type: 'evm',
            assetId: this.stakingAssetId,
        };
        switch (txSigHash) {
            case this.supportedFunctions.unstake:
                const amount = decoded.args.amount;
                return await Promise.resolve({
                    data: { ...data, method: `${data.method}Request`, value: amount.toString() },
                });
            case this.supportedFunctions.stake:
            case this.supportedFunctions.setRuneAddress:
                const runeAddress = decoded.args.runeAddress;
                return await Promise.resolve({ data: { ...data, runeAddress } });
            case this.supportedFunctions.withdrawClaim:
                const index = decoded.args.index;
                return await Promise.resolve({ data: { ...data, claimIndex: Number(index) } });
            default:
                return await Promise.resolve({ data });
        }
    }
}
