import { executeEvmTransaction } from '../../utils';
export const thorchainSwapper = {
    executeEvmTransaction,
    executeCosmosSdkTransaction: (txToSign, { signAndBroadcastTransaction }) => {
        return signAndBroadcastTransaction(txToSign);
    },
    executeUtxoTransaction: (txToSign, { signAndBroadcastTransaction }) => {
        return signAndBroadcastTransaction(txToSign);
    },
};
