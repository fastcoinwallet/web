import { BaseTransactionParser } from '../../parser';
import * as erc20 from '../../parser/erc20';
export class TransactionParser extends BaseTransactionParser {
    constructor(args) {
        super(args);
        this.registerParsers([new erc20.Parser({ chainId: this.chainId, provider: this.provider })]);
    }
}
