import { ASSET_NAMESPACE, toAssetId } from '@shapeshiftoss/caip';
import { toBaseUnit } from '@shapeshiftoss/utils';
import { TransferType, TxStatus } from '../../types';
import { aggregateTransfer } from '../../utils';
import { TokenStandard } from './types';
export * from './types';
export class TransactionParser {
    chainId;
    assetId;
    api;
    parsers = [];
    constructor(args) {
        this.chainId = args.chainId;
        this.assetId = args.assetId;
        this.api = args.api;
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
        const parserResult = await (async () => {
            for (const parser of this.parsers) {
                const result = await parser.parse(tx, address);
                if (result)
                    return result;
            }
        })();
        const parsedTx = {
            address,
            blockHeight: tx.blockHeight,
            blockTime: tx.timestamp,
            chainId: this.chainId,
            // all transactions from unchained are finalized with at least 1 confirmation (unused throughout web)
            confirmations: 1,
            status: this.getStatus(tx),
            trade: parserResult?.trade,
            transfers: parserResult?.transfers ?? [],
            txid: tx.txid,
        };
        // network fee
        if (tx.fee && address === tx.feePayer) {
            parsedTx.fee = { assetId: this.assetId, value: BigInt(tx.fee).toString() };
        }
        tx.nativeTransfers?.forEach(nativeTransfer => {
            const { amount, fromUserAccount, toUserAccount } = nativeTransfer;
            const makeTransferArgs = (type) => ({
                assetId: this.assetId,
                from: fromUserAccount ?? '',
                to: toUserAccount ?? '',
                transfers: parsedTx.transfers,
                type,
                value: BigInt(amount).toString(),
            });
            // send amount
            if (address === nativeTransfer.fromUserAccount) {
                parsedTx.transfers = aggregateTransfer(makeTransferArgs(TransferType.Send));
            }
            // receive amount
            if (address === nativeTransfer.toUserAccount) {
                parsedTx.transfers = aggregateTransfer(makeTransferArgs(TransferType.Receive));
            }
        });
        for (const tokenTransfer of tx.tokenTransfers ?? []) {
            const { tokenAmount, fromUserAccount, toUserAccount, mint, tokenStandard } = tokenTransfer;
            // only parse fungible tokens
            if (tokenStandard !== TokenStandard.Fungible)
                continue;
            try {
                const token = await this.api.getToken({ id: mint });
                const assetId = toAssetId({
                    chainId: this.chainId,
                    assetNamespace: ASSET_NAMESPACE.splToken,
                    assetReference: mint,
                });
                const makeTransferArgs = (type) => ({
                    assetId,
                    from: fromUserAccount ?? '',
                    to: toUserAccount ?? '',
                    token: {
                        decimals: token.decimals,
                        contract: token.id,
                        name: token.name,
                        symbol: token.symbol,
                    },
                    transfers: parsedTx.transfers,
                    type,
                    value: toBaseUnit(tokenAmount, token.decimals).toString(),
                });
                // token send amount
                if (address === fromUserAccount) {
                    parsedTx.transfers = aggregateTransfer(makeTransferArgs(TransferType.Send));
                }
                // token receive amount
                if (address === toUserAccount) {
                    parsedTx.transfers = aggregateTransfer(makeTransferArgs(TransferType.Receive));
                }
            }
            catch (err) {
                console.warn(`failed to parse token transfer: ${tokenTransfer}: ${err}`);
            }
        }
        return parsedTx;
    }
    getStatus(tx) {
        if (tx.transactionError)
            return TxStatus.Failed;
        return TxStatus.Confirmed;
    }
}
