import type { SignTx } from '@shapeshiftoss/chain-adapters';
import type { UtxoChainId } from '@shapeshiftoss/types';
import type { GetUnsignedUtxoTransactionArgs, SwapperName } from '../../types';
export declare const getUnsignedUtxoTransaction: (args: GetUnsignedUtxoTransactionArgs, swapperName: SwapperName) => Promise<SignTx<UtxoChainId>>;
