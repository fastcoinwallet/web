import type { ChainId } from '@shapeshiftoss/caip';
import type { Tx } from '../../generated/ethereum';
import type * as mayachain from '../../parser/mayachain';
import type * as thorchain from '../../parser/thorchain';
import type { SubParser, TxSpecific } from '.';
export interface ParserArgs {
    chainId: ChainId;
    parser: thorchain.Parser | mayachain.Parser;
}
export declare class Parser implements SubParser<Tx> {
    private readonly chainId;
    private readonly abiInterface;
    private readonly supportedFunctions;
    private readonly parser;
    constructor(args: ParserArgs);
    parse(tx: Tx): Promise<TxSpecific | undefined>;
}
