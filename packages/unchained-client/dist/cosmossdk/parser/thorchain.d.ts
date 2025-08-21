import * as thormaya from './thormaya';
export interface ParserArgs {
    midgardUrl: string;
}
export declare class Parser extends thormaya.Parser {
    constructor(args: ParserArgs);
}
