import type { Tx } from '../../../generated/dogecoin';
import type { BaseTransactionParserArgs } from '../../parser';
import { BaseTransactionParser } from '../../parser';
export interface TransactionParserArgs extends BaseTransactionParserArgs {
    midgardUrl: string;
}
export declare class TransactionParser extends BaseTransactionParser<Tx> {
    constructor(args: TransactionParserArgs);
}
