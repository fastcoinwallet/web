import { BigNumber } from 'bignumber.js';
import { TransferType, TxStatus } from '../../types';
import { aggregateTransfer } from '../../utils';
export * from './types';
export class BaseTransactionParser {
    chainId;
    assetId;
    parsers = [];
    constructor(args) {
        this.chainId = args.chainId;
        this.assetId = args.assetId;
    }
    /**
     * Register custom transaction sub parser to parse custom op return data
     *
     * _parsers should be registered from most generic first to most specific last_
     */
    registerParser(parser) {
        this.parsers.unshift(parser);
    }
    registerParsers(parsers) {
        parsers.forEach(parser => this.registerParser(parser));
    }
    async parse(tx, address) {
        const parserResults = await (async () => {
            for (const parser of this.parsers) {
                const result = await parser.parse(tx, address);
                if (result)
                    return result;
            }
        })();
        const parsedTx = {
            address,
            blockHash: tx.blockHash,
            blockHeight: tx.blockHeight,
            blockTime: tx.timestamp,
            chainId: this.chainId,
            confirmations: tx.confirmations,
            status: tx.confirmations > 0 ? TxStatus.Confirmed : TxStatus.Pending,
            transfers: parserResults?.transfers ?? [],
            txid: tx.txid,
            trade: parserResults?.trade,
            data: parserResults?.data,
        };
        tx.vin.forEach(vin => {
            if (vin.addresses?.includes(address)) {
                // send amount
                const sendValue = new BigNumber(vin.value ?? 0);
                if (sendValue.gt(0)) {
                    parsedTx.transfers = aggregateTransfer({
                        assetId: this.assetId,
                        from: vin.addresses?.[0] ?? '',
                        to: tx.vout[0].addresses?.[0] ?? '',
                        transfers: parsedTx.transfers,
                        type: TransferType.Send,
                        value: sendValue.toString(10),
                    });
                }
                // network fee
                const fees = new BigNumber(tx.fee ?? 0);
                if (fees.gt(0)) {
                    parsedTx.fee = { assetId: this.assetId, value: fees.toString(10) };
                }
            }
        });
        tx.vout.forEach(vout => {
            if (vout.addresses?.includes(address)) {
                // receive amount
                const receiveValue = new BigNumber(vout.value ?? 0);
                if (receiveValue.gt(0)) {
                    parsedTx.transfers = aggregateTransfer({
                        assetId: this.assetId,
                        from: tx.vin[0].addresses?.[0] ?? '',
                        to: vout.addresses?.[0] ?? '',
                        transfers: parsedTx.transfers,
                        type: TransferType.Receive,
                        value: receiveValue.toString(10),
                    });
                }
            }
        });
        return Promise.resolve(parsedTx);
    }
}
