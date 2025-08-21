import type { ParentToChildMessageReader, ParentToChildMessageReaderClassic } from '@arbitrum/sdk';
import type { ethers as ethersv5 } from 'ethers5';
import type { SwapperApi } from '../../types';
export declare const getParentToChildMessageDataFromParentTxHash: ({ depositTxId, parentProvider, childProvider, isClassic, }: {
    depositTxId: string;
    parentProvider: ethersv5.providers.JsonRpcProvider;
    childProvider: ethersv5.providers.JsonRpcProvider;
    isClassic?: boolean | undefined;
}) => Promise<{
    isClassic?: boolean | undefined;
    parentToChildMsg?: ParentToChildMessageReaderClassic | ParentToChildMessageReader | undefined;
} | undefined>;
export declare const arbitrumBridgeApi: SwapperApi;
