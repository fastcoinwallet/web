import type { Tx } from '../../../generated/base';
import type { BaseTransactionParserArgs } from '../../parser';
import { BaseTransactionParser } from '../../parser';
export declare class TransactionParser extends BaseTransactionParser<Tx> {
    constructor(args: BaseTransactionParserArgs);
}
