import type { SignTx } from '@shapeshiftoss/chain-adapters';
import type { EvmChainId } from '@shapeshiftoss/types';
import type { GetUnsignedEvmTransactionArgs, SwapperName } from '../../types';
export declare const getUnsignedEvmTransaction: (args: GetUnsignedEvmTransactionArgs, swapperName: SwapperName) => Promise<SignTx<EvmChainId>>;
