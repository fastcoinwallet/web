import { RFOX_PROXY_CONTRACT } from '@shapeshiftoss/contracts';
export class Parser {
    async parse(tx) {
        if (!tx.memo?.startsWith('rFOX reward'))
            return;
        const match = tx.memo.match(/rFOX reward \(?(?:Staking Contract: (?<stakingContract>\w+), )?Staking Address: (?<stakingAddress>\w+)\) - Epoch #(?<epoch>\d+) \(IPFS Hash: (?<ipfsHash>\w+)\)/);
        if (!match?.groups)
            return;
        const { epoch, stakingAddress, stakingContract, ipfsHash } = match.groups;
        if (!epoch || !stakingAddress || !ipfsHash)
            return;
        return await Promise.resolve({
            data: {
                parser: 'rfox',
                type: 'thorchain',
                method: 'reward',
                epoch: parseInt(match.groups.epoch, 10),
                stakingAddress: match.groups.stakingAddress,
                stakingContract: stakingContract || RFOX_PROXY_CONTRACT,
                ipfsHash: match.groups.ipfsHash,
            },
        });
    }
}
