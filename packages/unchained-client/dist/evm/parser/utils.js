import { TxStatus } from '../../types';
export const getSigHash = (inputData) => {
    if (!inputData)
        return;
    const length = inputData.startsWith('0x') ? 10 : 8;
    return inputData.slice(0, length);
};
export const txInteractsWithContract = (tx, contract) => {
    return tx.to.toLowerCase() === contract.toLowerCase();
};
export const getTxStatus = (tx) => {
    const status = tx.status;
    if (status === -1 && tx.confirmations <= 0)
        return TxStatus.Pending;
    if (status === 1 && tx.confirmations > 0)
        return TxStatus.Confirmed;
    if (status === 0)
        return TxStatus.Failed;
    return TxStatus.Unknown;
};
