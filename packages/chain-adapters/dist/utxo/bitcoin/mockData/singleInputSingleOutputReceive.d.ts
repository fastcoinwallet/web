import type { utxo } from '@shapeshiftoss/unchained-client';
declare const mockData: {
    account: utxo.bitcoin.Account;
    txHistory: {
        pubkey: string;
        txs: {
            txid: string;
            blockHash: string;
            blockHeight: number;
            timestamp: number;
            confirmations: number;
            value: string;
            fee: string;
            hex: string;
            vin: {
                txid: string;
                vout: string;
                sequence: number;
                addresses: string[];
                value: string;
            }[];
            vout: {
                value: string;
                n: number;
                scriptPubKey: {
                    hex: string;
                };
                addresses: string[];
            }[];
        }[];
    };
};
export default mockData;
