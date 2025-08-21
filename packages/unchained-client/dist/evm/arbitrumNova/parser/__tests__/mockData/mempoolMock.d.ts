import type { Tx } from '../../../../../evm';
export declare const mempoolMock: (tx: Tx, tokenTransfers?: boolean) => import("@shapeshiftoss/common-api/dist/evm").Tx & {
    blockHeight: number;
    status: number;
    gasUsed: undefined;
    confirmations: number;
    fee: string;
    blockHash: undefined;
    tokenTransfers: import("@shapeshiftoss/common-api/dist/evm").TokenTransfer[] | undefined;
    internalTxs: undefined;
};
