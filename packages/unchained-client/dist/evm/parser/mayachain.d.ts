import type { ChainId } from '@shapeshiftoss/caip';
import * as thormaya from './thormaya';
export interface ParserArgs {
    chainId: ChainId;
    midgardUrl: string;
}
export declare class Parser extends thormaya.Parser {
    constructor(args: ParserArgs);
}
