import type { SubParser, Tx, TxSpecific } from '../parser';
export interface ParserArgs {
    midgardUrl: string;
}
export declare class Parser implements SubParser<Tx> {
    private readonly parser;
    constructor(args: ParserArgs);
    parse(tx: Tx): Promise<TxSpecific | undefined>;
}
