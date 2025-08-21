import type { Tx } from '../../../generated/bitcoin';
import type { BaseTransactionParserArgs } from '../../parser';
import { BaseTransactionParser } from '../../parser';
export interface TransactionParserArgs extends BaseTransactionParserArgs {
    thorMidgardUrl: string;
    mayaMidgardUrl: string;
}
export declare class TransactionParser extends BaseTransactionParser<Tx> {
    constructor(args: TransactionParserArgs);
}
