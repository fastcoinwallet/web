import type { EvmChainAdapter } from '@shapeshiftoss/chain-adapters';
type GetEvmTxFeesArgs = {
    adapter: EvmChainAdapter;
    supportsEIP1559: boolean;
    sendAsset: string;
};
export declare const getEvmTxFees: (args: GetEvmTxFeesArgs) => Promise<string>;
export {};
