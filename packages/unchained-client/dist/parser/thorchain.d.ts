import type { TxSpecific } from './thormaya';
import { Parser as ThorMayaParser } from './thormaya';
export type * from './thormaya';
export declare const THORCHAIN_AFFILIATE_NAME = "ss";
export interface ParserArgs {
    midgardUrl: string;
}
export declare class Parser extends ThorMayaParser {
    constructor(args: ParserArgs);
    parse(memo: string, txid: string): Promise<TxSpecific | undefined>;
}
