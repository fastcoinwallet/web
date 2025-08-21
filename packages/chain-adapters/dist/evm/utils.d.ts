import type { EvmChainAdapter } from './EvmBaseAdapter';
import type { FeeData, Fees } from './types';
export declare const getErc20Data: (to: string, value: string, contractAddress?: string) => string;
type CalcNetworkFeeCryptoBaseUnitArgs = FeeData & {
    supportsEIP1559: boolean;
};
export declare const calcNetworkFeeCryptoBaseUnit: (args: CalcNetworkFeeCryptoBaseUnitArgs) => string;
export type GetFeesArgs = {
    adapter: EvmChainAdapter;
    data: string;
    to: string;
    value: string;
    from: string;
    supportsEIP1559: boolean;
};
export declare const getFees: (args: GetFeesArgs) => Promise<Fees>;
export {};
