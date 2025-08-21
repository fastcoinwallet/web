import { COWSWAP_SETTLEMENT_CONTRACT_MAINNET } from '@shapeshiftoss/contracts';
import { Dex, TradeType } from '../../../types';
import { txInteractsWithContract } from '../../parser';
export class Parser {
    async parse(tx) {
        if (!txInteractsWithContract(tx, COWSWAP_SETTLEMENT_CONTRACT_MAINNET))
            return;
        if (!(tx.tokenTransfers && tx.tokenTransfers.length))
            return;
        return await Promise.resolve({
            trade: {
                dexName: Dex.CowSwap,
                type: TradeType.Trade,
            },
            data: {
                method: undefined,
                parser: 'cowswap',
            },
        });
    }
}
