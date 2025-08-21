import { BaseTransactionParser } from '../../parser';
import * as mayachain from '../../parser/mayachain';
export class TransactionParser extends BaseTransactionParser {
    constructor(args) {
        super(args);
        this.registerParsers([new mayachain.Parser({ midgardUrl: args.midgardUrl })]);
    }
}
