import type { Tx } from '../../../index';
declare const _default: {
    tx: Tx;
    txMempool: import("../../../../polygon").Tx & {
        blockHeight: number;
        status: number;
        gasUsed: undefined;
        confirmations: number;
        fee: string;
        blockHash: undefined;
        tokenTransfers: import("../../../../polygon").TokenTransfer[] | undefined;
        internalTxs: undefined;
    };
};
export default _default;
