import { executeEvmTransaction, executeSolanaTransaction } from '../../utils';
export const chainflipSwapper = {
    executeEvmTransaction,
    executeSolanaTransaction,
    executeUtxoTransaction: (txToSign, { signAndBroadcastTransaction }) => {
        return signAndBroadcastTransaction(txToSign);
    },
};
