import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { Api } from '..';
import type { ParsedTx, SubParser, Tx } from './types';
export * from './types';
export interface TransactionParserArgs {
    chainId: ChainId;
    assetId: AssetId;
    api: Api;
}
export declare class TransactionParser<T extends Tx> {
    chainId: ChainId;
    assetId: AssetId;
    api: Api;
    private parsers;
    constructor(args: TransactionParserArgs);
    /**
     * Register custom transaction sub parser to parse custom op return data
     *
     * _parsers should be registered from most generic first to most specific last_
     */
    registerParser(parser: SubParser<T>): void;
    protected registerParsers(parsers: SubParser<T>[]): void;
    parse(tx: T, address: string): Promise<ParsedTx>;
    private getStatus;
}
