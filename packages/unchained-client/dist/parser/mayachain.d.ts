import type { TxSpecific } from './thormaya';
import { Parser as ThorMayaParser } from './thormaya';
export type * from './thormaya';
export declare const MAYACHAIN_AFFILIATE_NAME = "ssmaya";
export declare const mayachainSupportedActions: string[];
export interface ParserArgs {
    midgardUrl: string;
}
export declare class Parser extends ThorMayaParser {
    constructor(args: ParserArgs);
    parse(memo: string, txid: string): Promise<TxSpecific | undefined>;
}
