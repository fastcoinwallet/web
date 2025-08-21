import type { AssetsByIdPartial } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { GetEvmTradeRateInput, SwapErrorRight, TradeRate } from '../../../types';
export declare function getZrxTradeRate(input: GetEvmTradeRateInput, assetsById: AssetsByIdPartial, zrxBaseUrl: string): Promise<Result<TradeRate, SwapErrorRight>>;
