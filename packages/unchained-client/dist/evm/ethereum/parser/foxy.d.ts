import { ethers } from 'ethers';
import type { Tx } from '../../../generated/ethereum';
import type { BaseTxMetadata } from '../../../types';
import type { SubParser, TxSpecific } from '../../parser';
export interface TxMetadata extends BaseTxMetadata {
    parser: 'foxy';
}
export declare class Parser implements SubParser<Tx> {
    readonly abiInterface: ethers.Interface;
    private readonly supportedFunctions;
    constructor();
    parse(tx: Tx): Promise<TxSpecific | undefined>;
}
