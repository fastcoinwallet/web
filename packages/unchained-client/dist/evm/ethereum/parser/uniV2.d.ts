import type { ChainId } from '@shapeshiftoss/caip';
import type { JsonRpcProvider } from 'ethers';
import { Interface } from 'ethers';
import type { Tx } from '../../../generated/ethereum';
import type { BaseTxMetadata } from '../../../types';
import type { SubParser, TxSpecific } from '../../parser';
export interface TxMetadata extends BaseTxMetadata {
    parser: 'uniV2';
}
export interface ParserArgs {
    chainId: ChainId;
    provider: JsonRpcProvider;
}
export declare class Parser implements SubParser<Tx> {
    provider: JsonRpcProvider;
    readonly chainId: ChainId;
    readonly wethContract: string;
    readonly abiInterface: Interface;
    readonly stakingRewardsInterface: Interface;
    private readonly supportedFunctions;
    private readonly supportedStakingRewardsFunctions;
    constructor(args: ParserArgs);
    parseUniV2(tx: Tx): Promise<TxSpecific | undefined>;
    parseStakingRewards(tx: Tx): TxSpecific | undefined;
    parse(tx: Tx): Promise<TxSpecific | undefined>;
    private static pairFor;
}
