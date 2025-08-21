import type { AssetId } from '../../assetId/assetId';
import type { ChainId } from '../../chainId/chainId';
export { fetchData as fetchCoingeckoData, parseData as parseCoingeckoData } from './utils';
export declare enum CoingeckoAssetPlatform {
    Ethereum = "ethereum",
    Cosmos = "cosmos",
    Polygon = "polygon-pos",
    Gnosis = "xdai",
    Avalanche = "avalanche",
    Thorchain = "thorchain",
    Mayachain = "cacao",
    Optimism = "optimistic-ethereum",
    BnbSmartChain = "binance-smart-chain",
    Arbitrum = "arbitrum-one",
    ArbitrumNova = "arbitrum-nova",
    Base = "base",
    Solana = "solana"
}
type CoinGeckoId = string;
export declare const coingeckoBaseUrl = "https://api.proxy.shapeshift.com/api/v1/markets";
export declare const coingeckoUrl = "https://api.proxy.shapeshift.com/api/v1/markets/coins/list?include_platform=true";
export declare const coingeckoToAssetIds: (id: CoinGeckoId) => AssetId[];
export declare const assetIdToCoingecko: (assetId: AssetId) => CoinGeckoId | undefined;
export declare const chainIdToCoingeckoAssetPlatform: (chainId: ChainId) => string;
export declare const coingeckoAssetPlatformToChainId: (platform: CoingeckoAssetPlatform) => ChainId | undefined;
export declare const makeCoingeckoAssetUrl: (assetId: AssetId) => string | undefined;
