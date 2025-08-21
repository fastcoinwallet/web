import { Dex, TradeType } from '../../types';
import { txInteractsWithContract } from '.';
export class Parser {
    proxyContract;
    constructor(args) {
        this.proxyContract = args.proxyContract;
    }
    async parse(tx) {
        if (!txInteractsWithContract(tx, this.proxyContract))
            return;
        if (!(tx.tokenTransfers && tx.tokenTransfers.length))
            return;
        return await Promise.resolve({
            trade: {
                dexName: Dex.Zrx,
                type: TradeType.Trade,
            },
            data: {
                method: undefined,
                parser: 'zrx',
            },
        });
    }
}
