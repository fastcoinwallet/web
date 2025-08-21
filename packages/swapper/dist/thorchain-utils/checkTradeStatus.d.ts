import type { CheckTradeStatusInput, TradeStatus } from '../types';
type CheckTradeStatusInputExtended = CheckTradeStatusInput & {
    nodeUrl: string;
    apiUrl: string;
    nativeChain: 'THOR' | 'MAYA';
};
export declare const checkTradeStatus: ({ txHash, chainId, address, fetchIsSmartContractAddressQuery, assertGetEvmChainAdapter, nodeUrl, apiUrl, nativeChain, }: CheckTradeStatusInputExtended) => Promise<TradeStatus>;
export {};
