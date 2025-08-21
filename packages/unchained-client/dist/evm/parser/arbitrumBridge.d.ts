import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import { ethers } from 'ethers';
import type { BaseTxMetadata } from '../../types';
import type { SubParser, TxSpecific } from '.';
import type { Tx } from './types';
export interface TxMetadata extends BaseTxMetadata {
    parser: 'arbitrumBridge';
    assetId?: AssetId;
    destinationAddress?: string;
    destinationAssetId?: AssetId;
    value?: string;
}
export interface ParserArgs {
    chainId: ChainId;
}
export declare class Parser implements SubParser<Tx> {
    readonly chainId: ChainId;
    readonly arbProxyAbi: ethers.Interface;
    readonly arbSysAbi: ethers.Interface;
    readonly arbOutboxAbi: ethers.Interface;
    readonly arbRetryableTxAbi: ethers.Interface;
    readonly l2ArbitrumGatewayAbi: ethers.Interface;
    readonly l1OrbitCustomGatewayAbi: ethers.Interface;
    readonly l1ArbitrumGatewayAbi: ethers.Interface;
    constructor(args: ParserArgs);
    parse(tx: Tx): Promise<TxSpecific | undefined>;
}
