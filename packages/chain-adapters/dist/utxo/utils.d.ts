import type * as unchained from '@shapeshiftoss/unchained-client';
export declare const getAddresses: (tx: unchained.utxo.types.Tx, accountAddresses: string[]) => {
    addresses: string[];
    ownedAddresses: string[];
    receiveAddresses: string[];
    ownedReceiveAddresses: string[];
    unownedReceiveAddresses: string[];
    sendAddresses: string[];
    ownedSendAddresses: string[];
    unownedSendAddresses: string[];
};
