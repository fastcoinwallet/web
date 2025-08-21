import type { GetUnsignedEvmTransactionArgs, SwapperName } from '../../types';
export declare const getEvmTransactionFees: (args: GetUnsignedEvmTransactionArgs, swapperName: SwapperName) => Promise<string>;
