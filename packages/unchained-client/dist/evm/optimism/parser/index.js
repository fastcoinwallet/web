import { ZRX_OPTIMISM_PROXY_CONTRACT } from '@shapeshiftoss/contracts';
import { BaseTransactionParser } from '../../parser';
import * as erc20 from '../../parser/erc20';
import * as zrx from '../../parser/zrx';
export class TransactionParser extends BaseTransactionParser {
    constructor(args) {
        super(args);
        this.registerParsers([
            new erc20.Parser({ chainId: this.chainId, provider: this.provider }),
            new zrx.Parser({ proxyContract: ZRX_OPTIMISM_PROXY_CONTRACT }),
        ]);
    }
}
