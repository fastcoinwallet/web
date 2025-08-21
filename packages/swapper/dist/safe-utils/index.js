import { isEvmChainId } from '@shapeshiftoss/chain-adapters';
import axios from 'axios';
import { ChainIdToSafeBaseUrl } from './constants';
const nilSafeTransctionInfo = {
    transaction: null,
    isSafeTxHash: false,
    isQueuedSafeTx: false,
    isExecutedSafeTx: false,
};
export const fetchSafeTransactionInfo = async ({ safeTxHash, address, chainId, fetchIsSmartContractAddressQuery, }) => {
    if (!address || !chainId || !isEvmChainId(chainId))
        return nilSafeTransctionInfo;
    const isSmartContractAddress = await fetchIsSmartContractAddressQuery(address, chainId);
    if (!isSmartContractAddress) {
        // Assume any smart contract address is a SAFE, and by extension, any non-smart contract address is not
        // This is super naive, but this is exactly the same way SAFE does it
        // https://github.com/safe-global/safe-core-sdk/blob/ea0d5018a93f294dfd891e6c8963edcb96431876/packages/protocol-kit/src/Safe.ts#L303
        return nilSafeTransctionInfo;
    }
    const baseUrl = ChainIdToSafeBaseUrl[chainId];
    if (!baseUrl) {
        throw new Error(`Unsupported chain ID: ${chainId}`);
    }
    try {
        const response = await axios.get(`${baseUrl}/api/v1/multisig-transactions/${safeTxHash}/`);
        if ('detail' in response.data) {
            return nilSafeTransctionInfo;
        }
        const isQueuedSafeTx = Boolean(!response.data?.transactionHash &&
            response.data?.confirmations &&
            response.data.confirmations.length <= response.data.confirmationsRequired);
        const isExecutedSafeTx = Boolean(response.data?.transactionHash);
        return {
            transaction: response.data,
            isSafeTxHash: true,
            isQueuedSafeTx,
            isExecutedSafeTx,
        };
    }
    catch (error) {
        // If the request fails, it's likely not a Safe transaction hash
        return nilSafeTransctionInfo;
    }
};
export * from './types';
