import type { Tx } from '../../../generated/optimism';
import type { BaseTransactionParserArgs } from '../../parser';
import { BaseTransactionParser } from '../../parser';
export declare class TransactionParser extends BaseTransactionParser<Tx> {
    constructor(args: BaseTransactionParserArgs);
}
