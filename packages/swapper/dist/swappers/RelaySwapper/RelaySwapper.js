import { executeEvmTransaction, executeSolanaTransaction } from '../../utils';
export const relaySwapper = {
    executeEvmTransaction,
    executeSolanaTransaction,
    executeUtxoTransaction: (txToSign, { signAndBroadcastTransaction }) => {
        return signAndBroadcastTransaction(txToSign);
    },
};
