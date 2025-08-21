import { KnownChainIds } from '@shapeshiftoss/types';
import { TradeQuoteError } from '../../types';
import { RelayErrorCode } from './utils/types';
export declare const relaySupportedChainIds: KnownChainIds[];
export declare const chainIdToRelayChainId: {
    [x: string]: number;
};
export declare enum RelayStatusMessage {
    WaitingForDeposit = "Waiting for deposit...",
    DepositDetected = "Deposit detected, processing swap...",
    Retrying = "Taking a bit longer than usual to find a route, hang tight...",
    SwapComplete = "Swap complete",
    SwapFailed = "Swap failed"
}
export declare const relayChainIdToChainId: import("lodash").Dictionary<string>;
export declare const DEFAULT_RELAY_EVM_TOKEN_ADDRESS: "0x0000000000000000000000000000000000000000";
export declare const RELAY_BTC_TOKEN_ADDRESS = "bc1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqmql8k8";
export declare const RELAY_SOLANA_TOKEN_ADDRESS = "11111111111111111111111111111111";
export declare const DEFAULT_RELAY_EVM_USER_ADDRESS = "0x000000000000000000000000000000000000dead";
export declare const DEFAULT_RELAY_BTC_USER_ADDRESS = "bc1q4vxn43l44h30nkluqfxd9eckf45vr2awz38lwa";
export declare const DEFAULT_RELAY_SOLANA_USER_ADDRESS = "CbKGgVKLJFb8bBrf58DnAkdryX6ubewVytn7X957YwNr";
export declare const MAXIMUM_SUPPORTED_RELAY_STEPS = 2;
export declare const relayErrorCodeToTradeQuoteError: Record<RelayErrorCode, TradeQuoteError>;
