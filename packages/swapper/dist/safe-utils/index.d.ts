import type { FetchSafeTransactionArgs, SafeTxInfo } from './types';
export declare const fetchSafeTransactionInfo: ({ safeTxHash, address, chainId, fetchIsSmartContractAddressQuery, }: FetchSafeTransactionArgs) => Promise<SafeTxInfo>;
export * from './types';
