import type { AssetId } from '@shapeshiftoss/caip';
import { ethers } from 'ethers';
import type { BaseTxMetadata } from '../../types';
import type { SubParser, TxSpecific } from '.';
import type { Tx } from './types';
export interface TxMetadata extends BaseTxMetadata {
    parser: 'rfox';
    type: 'evm';
    assetId: AssetId;
    value?: string;
    runeAddress?: string;
    claimIndex?: number;
}
export interface ParserArgs {
    proxyContract: string;
    stakingAssetId: AssetId;
}
export declare class Parser implements SubParser<Tx> {
    private readonly proxyContract;
    private readonly stakingAssetId;
    private readonly supportedFunctions;
    readonly abiInterface: ethers.Interface;
    constructor(args: ParserArgs);
    parse(tx: Tx): Promise<TxSpecific | undefined>;
}
