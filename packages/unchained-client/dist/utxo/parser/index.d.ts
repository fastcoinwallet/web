import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { utxo } from '@shapeshiftoss/common-api';
import type { ParsedTx } from '../parser';
import type { SubParser } from './types';
export * from './types';
export interface BaseTransactionParserArgs {
    chainId: ChainId;
    assetId: AssetId;
}
export declare class BaseTransactionParser<T extends utxo.Tx> {
    chainId: ChainId;
    assetId: AssetId;
    private parsers;
    constructor(args: BaseTransactionParserArgs);
    /**
     * Register custom transaction sub parser to parse custom op return data
     *
     * _parsers should be registered from most generic first to most specific last_
     */
    registerParser(parser: SubParser<T>): void;
    protected registerParsers(parsers: SubParser<T>[]): void;
    parse(tx: T, address: string): Promise<ParsedTx>;
}
