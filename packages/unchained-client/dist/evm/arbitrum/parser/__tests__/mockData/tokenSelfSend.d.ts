import type { Tx } from '../../../..';
export declare const tokenStandard: Tx;
declare const _default: {
    tx: import("@shapeshiftoss/common-api/dist/evm").Tx;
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
