import type { AssetId } from '@shapeshiftoss/caip';
import type { Asset } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { SwapErrorRight } from '../../../types';
import type { RelayToken } from './types';
export declare const relayTokenToAsset: (relayToken: RelayToken, assets: Partial<Record<AssetId, Asset>>) => Result<Asset, SwapErrorRight>;
