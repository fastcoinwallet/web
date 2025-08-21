import { ZRX_ETHEREUM_PROXY_CONTRACT } from '@shapeshiftoss/contracts';
import { BaseTransactionParser } from '../../parser';
import * as thorchain from '../../parser/thorchain';
import * as zrx from '../../parser/zrx';
import * as bep20 from './bep20';
export class TransactionParser extends BaseTransactionParser {
    constructor(args) {
        super(args);
        this.registerParsers([
            new bep20.Parser({ chainId: this.chainId, provider: this.provider }),
            new thorchain.Parser({
                chainId: this.chainId,
                midgardUrl: args.midgardUrl,
            }),
            new zrx.Parser({ proxyContract: ZRX_ETHEREUM_PROXY_CONTRACT }),
        ]);
    }
}
