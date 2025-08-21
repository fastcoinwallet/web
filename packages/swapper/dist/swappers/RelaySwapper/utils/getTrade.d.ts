import type { Result } from '@sniptt/monads';
import type { SwapErrorRight, SwapperDeps, TradeQuote, TradeRate } from '../../../types';
import type { chainIdToRelayChainId as relayChainMapImplementation } from '../constant';
import type { RelayTradeInputParams } from '../utils/types';
export declare function getTrade(args: {
    input: RelayTradeInputParams<'quote'>;
    deps: SwapperDeps;
    relayChainMap: typeof relayChainMapImplementation;
}): Promise<Result<TradeQuote[], SwapErrorRight>>;
export declare function getTrade(args: {
    input: RelayTradeInputParams<'rate'>;
    deps: SwapperDeps;
    relayChainMap: typeof relayChainMapImplementation;
}): Promise<Result<TradeRate[], SwapErrorRight>>;
