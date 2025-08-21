import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { Asset } from '@shapeshiftoss/types';
import { KnownChainIds } from '@shapeshiftoss/types';
import type { SwapSource } from '../../types';
import { ChainflipNetwork } from './types';
export declare const CHAINFLIP_REGULAR_QUOTE: "regular";
export declare const CHAINFLIP_DCA_QUOTE: "dca";
export declare const ChainflipSupportedChainIds: readonly [KnownChainIds.EthereumMainnet, KnownChainIds.ArbitrumMainnet, KnownChainIds.BitcoinMainnet, KnownChainIds.SolanaMainnet];
export type ChainflipSupportedChainId = (typeof ChainflipSupportedChainIds)[number];
export declare const ChainflipSupportedAssetIdsByChainId: Partial<Record<KnownChainIds, AssetId[]>>;
export declare const chainIdToChainflipNetwork: Partial<Record<ChainId, ChainflipNetwork>>;
export declare const CHAINFLIP_SWAP_SOURCE: SwapSource;
export declare const CHAINFLIP_BOOST_SWAP_SOURCE: SwapSource;
export declare const CHAINFLIP_DCA_SWAP_SOURCE: SwapSource;
export declare const CHAINFLIP_DCA_BOOST_SWAP_SOURCE: SwapSource;
export declare const usdcAsset: Asset;
export declare enum ChainflipStatusMessage {
    WaitingForDeposit = "Waiting for deposit...",
    DepositDetected = "Deposit detected, waiting for confirmation...",
    ProcessingSwap = "Processing swap...",
    OutboundTransactionInitiated = "Outbound transaction initiated...",
    PreparingOutboundTransaction = "Preparing outbound transaction...",
    TransactionSent = "Transaction sent, waiting for confirmation...",
    SwapComplete = "Swap complete",
    SwapFailed = "Swap failed"
}
