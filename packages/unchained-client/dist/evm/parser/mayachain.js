import * as mayachain from '../../parser/mayachain';
import * as thormaya from './thormaya';
export class Parser extends thormaya.Parser {
    constructor(args) {
        super({
            chainId: args.chainId,
            parser: new mayachain.Parser({ midgardUrl: args.midgardUrl }),
        });
    }
}
