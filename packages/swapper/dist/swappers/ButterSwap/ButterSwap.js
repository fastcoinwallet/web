import { executeEvmTransaction, executeSolanaTransaction } from '../../utils';
export const butterSwap = {
    executeEvmTransaction,
    executeSolanaTransaction,
    executeUtxoTransaction: (txToSign, { signAndBroadcastTransaction }) => {
        return signAndBroadcastTransaction(txToSign);
    },
};
