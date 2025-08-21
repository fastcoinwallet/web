import { BigNumber } from 'bignumber.js';
export async function findAsyncSequential(array, predicate) {
    for (const element of array) {
        const result = await predicate(element);
        if (result) {
            return result;
        }
    }
    return undefined;
}
// keep track of all individual tx components and add up the total value transferred
export function aggregateTransfer(args) {
    const { allowZeroValue, assetId, from, id, to, token, transfers, type, value } = args;
    if (!allowZeroValue && !new BigNumber(value).gt(0))
        return transfers;
    const index = transfers?.findIndex(t => t.type === type && t.assetId === assetId && t.from === from && t.to === to && t.id === id);
    const transfer = transfers?.[index];
    if (transfer) {
        transfer.totalValue = new BigNumber(transfer.totalValue).plus(value).toString(10);
        transfer.components.push({ value });
        transfers[index] = transfer;
    }
    else {
        transfers.push({
            type,
            assetId,
            from,
            to,
            totalValue: value,
            components: [{ value }],
            token,
            id,
        });
    }
    return transfers;
}
