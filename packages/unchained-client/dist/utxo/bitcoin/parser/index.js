import { BaseTransactionParser } from '../../parser';
import * as mayachain from '../../parser/mayachain';
import * as thorchain from '../../parser/thorchain';
export class TransactionParser extends BaseTransactionParser {
    constructor(args) {
        super(args);
        this.registerParsers([
            new mayachain.Parser({ midgardUrl: args.mayaMidgardUrl }),
            new thorchain.Parser({ midgardUrl: args.thorMidgardUrl }),
        ]);
    }
}
