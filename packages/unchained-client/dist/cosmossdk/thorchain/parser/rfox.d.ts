import type { BaseTxMetadata } from '../../../types';
import type { SubParser, Tx, TxSpecific } from '../../parser';
export interface TxMetadata extends BaseTxMetadata {
    parser: 'rfox';
    type: 'thorchain';
    epoch: number;
    stakingAddress: string;
    stakingContract: string;
    ipfsHash: string;
}
export declare class Parser implements SubParser<Tx> {
    parse(tx: Tx): Promise<TxSpecific | undefined>;
}
