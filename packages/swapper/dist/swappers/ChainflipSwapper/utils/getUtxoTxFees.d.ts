import type { UtxoChainAdapter } from '@shapeshiftoss/chain-adapters';
import type { QuoteFeeData } from '../../../types';
type GetUtxoTxFeesInput = {
    sellAmountCryptoBaseUnit: string;
    sellAdapter: UtxoChainAdapter;
    pubKey: string | undefined;
};
export declare const getUtxoTxFees: ({ sellAmountCryptoBaseUnit, sellAdapter, pubKey, }: GetUtxoTxFeesInput) => Promise<Omit<QuoteFeeData, 'protocolFees'>>;
export {};
