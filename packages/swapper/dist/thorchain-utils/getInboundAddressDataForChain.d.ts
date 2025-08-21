import type { AssetId } from '@shapeshiftoss/caip';
import type { Result } from '@sniptt/monads';
import type { SwapErrorRight, SwapperName } from '../types';
import type { InboundAddressResponse } from './types';
export declare const getInboundAddressDataForChain: (daemonUrl: string, assetId: AssetId | undefined, excludeHalted: boolean, swapperName: SwapperName) => Promise<Result<InboundAddressResponse, SwapErrorRight>>;
