import type { ChainId } from '@shapeshiftoss/caip';
import { ethers } from 'ethers';
import type { BaseTxMetadata } from '../../../types';
import type { SubParser, Tx, TxSpecific } from '../../parser/types';
export interface TxMetadata extends BaseTxMetadata {
    parser: 'bep20';
    assetId: string;
    value?: string;
}
interface ParserArgs {
    chainId: ChainId;
    provider: ethers.JsonRpcProvider;
}
export declare class Parser<T extends Tx> implements SubParser<T> {
    provider: ethers.JsonRpcProvider;
    readonly chainId: ChainId;
    readonly abiInterface: ethers.Interface;
    private readonly supportedFunctions;
    constructor(args: ParserArgs);
    parse(tx: T): Promise<TxSpecific | undefined>;
}
export {};
