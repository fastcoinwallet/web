import type { ChainId } from '@shapeshiftoss/caip';
export type SafeTxInfo = {
    transaction: SafeMultisigTransactionSuccess | null;
    isSafeTxHash: boolean;
    isQueuedSafeTx: boolean;
    isExecutedSafeTx: boolean;
};
type SafeMultisigConfirmationResponse = {
    owner: string;
    submissionDate: string;
    transactionHash?: string;
    confirmationType?: string;
    signature: string;
    signatureType?: string;
};
export type SafeMultisigTransactionSuccess = {
    safe: string;
    to: string;
    value: string;
    data?: string;
    operation: number;
    gasToken: string;
    safeTxGas: number;
    baseGas: number;
    gasPrice: string;
    refundReceiver?: string;
    nonce: number;
    executionDate: string;
    submissionDate: string;
    modified: string;
    blockNumber?: number;
    transactionHash: string;
    safeTxHash: string;
    executor?: string;
    proposer: string;
    isExecuted: boolean;
    isSuccessful?: boolean;
    ethGasPrice?: string;
    gasUsed?: number;
    fee?: string;
    origin: string;
    dataDecoded?: string;
    confirmationsRequired: number;
    confirmations?: SafeMultisigConfirmationResponse[];
    trusted: boolean;
    signatures?: string;
};
export type SafeTransactionError = {
    detail: string;
};
export type FetchSafeTransactionArgs = {
    safeTxHash: string;
    address: string | undefined;
    chainId: ChainId;
    fetchIsSmartContractAddressQuery: (userAddress: string, chainId: ChainId) => Promise<boolean>;
};
export {};
