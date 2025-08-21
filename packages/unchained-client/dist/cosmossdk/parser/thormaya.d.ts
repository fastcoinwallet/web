import type * as mayachain from '../../parser/mayachain';
import type * as thorchain from '../../parser/thorchain';
import type { SubParser, Tx, TxSpecific } from '.';
interface ParserArgs {
    parser: thorchain.Parser | mayachain.Parser;
}
export declare class Parser implements SubParser<Tx> {
    protected parser: thorchain.Parser | mayachain.Parser;
    constructor(args: ParserArgs);
    parse(tx: Tx): Promise<TxSpecific | undefined>;
}
export {};
