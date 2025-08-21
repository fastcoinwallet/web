import { arbitrumAssetId, btcAssetId, ethAssetId, flipAssetId, solAssetId, usdcAssetId, usdcOnArbitrumOneAssetId, usdcOnSolanaAssetId, usdtAssetId, } from '@shapeshiftoss/caip';
import { KnownChainIds } from '@shapeshiftoss/types';
import { SwapperName } from '../../types';
import { ChainflipNetwork } from './types';
export const CHAINFLIP_REGULAR_QUOTE = 'regular';
export const CHAINFLIP_DCA_QUOTE = 'dca';
export const ChainflipSupportedChainIds = [
    KnownChainIds.EthereumMainnet,
    KnownChainIds.ArbitrumMainnet,
    KnownChainIds.BitcoinMainnet,
    KnownChainIds.SolanaMainnet,
];
export const ChainflipSupportedAssetIdsByChainId = {
    [KnownChainIds.EthereumMainnet]: [ethAssetId, flipAssetId, usdcAssetId, usdtAssetId],
    [KnownChainIds.ArbitrumMainnet]: [arbitrumAssetId, usdcOnArbitrumOneAssetId],
    [KnownChainIds.BitcoinMainnet]: [btcAssetId],
    [KnownChainIds.SolanaMainnet]: [solAssetId, usdcOnSolanaAssetId],
};
export const chainIdToChainflipNetwork = {
    [KnownChainIds.EthereumMainnet]: ChainflipNetwork.Ethereum,
    [KnownChainIds.ArbitrumMainnet]: ChainflipNetwork.Arbitrum,
    [KnownChainIds.BitcoinMainnet]: ChainflipNetwork.Bitcoin,
    [KnownChainIds.SolanaMainnet]: ChainflipNetwork.Solana,
};
export const CHAINFLIP_SWAP_SOURCE = SwapperName.Chainflip;
export const CHAINFLIP_BOOST_SWAP_SOURCE = `${SwapperName.Chainflip} • Boost`;
export const CHAINFLIP_DCA_SWAP_SOURCE = `${SwapperName.Chainflip} • DCA`;
export const CHAINFLIP_DCA_BOOST_SWAP_SOURCE = `${SwapperName.Chainflip} • DCA • Boost`;
export const usdcAsset = {
    assetId: 'eip155:1/erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
    chainId: KnownChainIds.EthereumMainnet,
    color: '#2373CB',
    explorer: 'https://etherscan.io',
    explorerAddressLink: 'https://etherscan.io/address/',
    explorerTxLink: 'https://etherscan.io/tx/',
    icon: 'https://rawcdn.githack.com/trustwallet/assets/master/blockchains/ethereum/assets/0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48/logo.png',
    name: 'USDC on Ethereum',
    precision: 6,
    relatedAssetKey: 'eip155:1/erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
    symbol: 'USDC',
};
export var ChainflipStatusMessage;
(function (ChainflipStatusMessage) {
    ChainflipStatusMessage["WaitingForDeposit"] = "Waiting for deposit...";
    ChainflipStatusMessage["DepositDetected"] = "Deposit detected, waiting for confirmation...";
    ChainflipStatusMessage["ProcessingSwap"] = "Processing swap...";
    ChainflipStatusMessage["OutboundTransactionInitiated"] = "Outbound transaction initiated...";
    ChainflipStatusMessage["PreparingOutboundTransaction"] = "Preparing outbound transaction...";
    ChainflipStatusMessage["TransactionSent"] = "Transaction sent, waiting for confirmation...";
    ChainflipStatusMessage["SwapComplete"] = "Swap complete";
    ChainflipStatusMessage["SwapFailed"] = "Swap failed";
})(ChainflipStatusMessage || (ChainflipStatusMessage = {}));
