import type { Tx } from '../../../../../evm';
export declare const tokenStandard: Tx;
declare const _default: {
    tx: import("@shapeshiftoss/common-api/dist/evm").Tx;
    txMempool: import("@shapeshiftoss/common-api/dist/evm").Tx & {
        blockHeight: number;
        status: number;
        gasUsed: undefined;
        confirmations: number;
        fee: string;
        blockHash: undefined;
        tokenTransfers: import("@shapeshiftoss/common-api/dist/evm").TokenTransfer[] | undefined;
        internalTxs: undefined;
    };
};
export default _default;
