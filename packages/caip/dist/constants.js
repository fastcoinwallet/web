export const btcAssetId = 'bip122:000000000019d6689c085ae165831e93/slip44:0';
export const bchAssetId = 'bip122:000000000000000000651ef99cb9fcbe/slip44:145';
export const dogeAssetId = 'bip122:00000000001a91e3dace36e2be3bf030/slip44:3';
export const ltcAssetId = 'bip122:12a765e31ffd4059bada1e25190f6e98/slip44:2';
export const ethAssetId = 'eip155:1/slip44:60';
export const avalancheAssetId = 'eip155:43114/slip44:60';
export const optimismAssetId = 'eip155:10/slip44:60';
export const bscAssetId = 'eip155:56/slip44:60';
export const polygonAssetId = 'eip155:137/slip44:60';
export const gnosisAssetId = 'eip155:100/slip44:60';
export const arbitrumAssetId = 'eip155:42161/slip44:60';
export const arbitrumNovaAssetId = 'eip155:42170/slip44:60';
export const baseAssetId = 'eip155:8453/slip44:60';
export const solAssetId = 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp/slip44:501';
export const wrappedSolAssetId = 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp/token:So11111111111111111111111111111111111111112';
export const uniV2EthFoxArbitrumAssetId = 'eip155:42161/erc20:0x5f6ce0ca13b87bd738519545d3e018e70e339c24';
export const foxatarAssetId = 'eip155:137/erc721:0x2e727c425a11ce6b8819b3004db332c12d2af2a2';
export const foxyAssetId = 'eip155:1/erc20:0xdc49108ce5c57bc3408c3a5e95f3d864ec386ed3';
export const foxOnGnosisAssetId = 'eip155:100/erc20:0x21a42669643f45bc0e086b8fc2ed70c23d67509d';
export const foxOnArbitrumOneAssetId = 'eip155:42161/erc20:0xf929de51d91c77e42f5090069e0ad7a09e513c73';
export const foxAssetId = 'eip155:1/erc20:0xc770eefad204b5180df6a14ee197d99d808ee52d';
export const foxOnOptimismAssetId = 'eip155:10/erc20:0xf1a0da3367bc7aa04f8d94ba57b862ff37ced174';
export const foxOnPolygonAssetId = 'eip155:137/erc20:0x65a05db8322701724c197af82c9cae41195b0aa8';
export const usdtAssetId = 'eip155:1/erc20:0xdac17f958d2ee523a2206206994597c13d831ec7';
export const usdcAssetId = 'eip155:1/erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48';
export const usdcOnArbitrumOneAssetId = 'eip155:42161/erc20:0xaf88d065e77c8cc2239327c5edb3a432268e5831';
export const usdcOnSolanaAssetId = 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp/token:EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
export const flipAssetId = 'eip155:1/erc20:0x826180541412d574cf1336d22c0c0a287822678a';
export const foxWifHatAssetId = 'eip155:8453/erc20:0xd14acd73ade7f3c652f05365115f015e905a6bf4';
export const cosmosAssetId = 'cosmos:cosmoshub-4/slip44:118';
export const thorchainAssetId = 'cosmos:thorchain-1/slip44:931';
export const tcyAssetId = 'cosmos:thorchain-1/slip44:tcy';
export const rujiAssetId = 'cosmos:thorchain-1/slip44:ruji';
export const mayachainAssetId = 'cosmos:mayachain-mainnet-v1/slip44:931';
export const binanceAssetId = 'cosmos:binance-chain-tigris/slip44:714';
export const btcChainId = 'bip122:000000000019d6689c085ae165831e93';
export const bchChainId = 'bip122:000000000000000000651ef99cb9fcbe';
export const dogeChainId = 'bip122:00000000001a91e3dace36e2be3bf030';
export const ltcChainId = 'bip122:12a765e31ffd4059bada1e25190f6e98';
export const ethChainId = 'eip155:1';
export const avalancheChainId = 'eip155:43114';
export const optimismChainId = 'eip155:10';
export const bscChainId = 'eip155:56';
export const polygonChainId = 'eip155:137';
export const gnosisChainId = 'eip155:100';
export const arbitrumChainId = 'eip155:42161';
export const arbitrumNovaChainId = 'eip155:42170';
export const baseChainId = 'eip155:8453';
export const cosmosChainId = 'cosmos:cosmoshub-4';
export const thorchainChainId = 'cosmos:thorchain-1';
export const mayachainChainId = 'cosmos:mayachain-mainnet-v1';
export const binanceChainId = 'cosmos:binance-chain-tigris';
export const solanaChainId = 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp';
export const CHAIN_NAMESPACE = {
    Evm: 'eip155',
    Utxo: 'bip122',
    CosmosSdk: 'cosmos',
    Solana: 'solana',
};
export const CHAIN_REFERENCE = {
    EthereumMainnet: '1',
    BitcoinMainnet: '000000000019d6689c085ae165831e93',
    BitcoinCashMainnet: '000000000000000000651ef99cb9fcbe',
    DogecoinMainnet: '00000000001a91e3dace36e2be3bf030',
    LitecoinMainnet: '12a765e31ffd4059bada1e25190f6e98',
    CosmosHubMainnet: 'cosmoshub-4',
    ThorchainMainnet: 'thorchain-1',
    MayachainMainnet: 'mayachain-mainnet-v1',
    BinanceMainnet: 'binance-chain-tigris',
    AvalancheCChain: '43114',
    OptimismMainnet: '10',
    BnbSmartChainMainnet: '56',
    PolygonMainnet: '137',
    GnosisMainnet: '100',
    ArbitrumMainnet: '42161',
    ArbitrumNovaMainnet: '42170',
    BaseMainnet: '8453',
    SolanaMainnet: '5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp', // https://namespaces.chainagnostic.org/solana/caip2
};
export const ASSET_NAMESPACE = {
    erc20: 'erc20',
    erc721: 'erc721',
    erc1155: 'erc1155',
    bep20: 'bep20',
    bep721: 'bep721',
    bep1155: 'bep1155',
    slip44: 'slip44',
    splToken: 'token',
};
export const ASSET_REFERENCE = {
    Bitcoin: '0',
    BitcoinCash: '145',
    Litecoin: '2',
    Dogecoin: '3',
    Cosmos: '118',
    Thorchain: '931',
    Mayachain: '931',
    Binance: '714',
    Ethereum: '60',
    AvalancheC: '60',
    Optimism: '60',
    BnbSmartChain: '60',
    Polygon: '60',
    Gnosis: '60',
    Arbitrum: '60',
    ArbitrumNova: '60',
    Base: '60',
    Solana: '501',
};
export const VALID_CHAIN_IDS = Object.freeze({
    [CHAIN_NAMESPACE.Utxo]: [
        CHAIN_REFERENCE.BitcoinMainnet,
        CHAIN_REFERENCE.BitcoinCashMainnet,
        CHAIN_REFERENCE.DogecoinMainnet,
        CHAIN_REFERENCE.LitecoinMainnet,
    ],
    [CHAIN_NAMESPACE.Evm]: [
        CHAIN_REFERENCE.EthereumMainnet,
        CHAIN_REFERENCE.AvalancheCChain,
        CHAIN_REFERENCE.OptimismMainnet,
        CHAIN_REFERENCE.BnbSmartChainMainnet,
        CHAIN_REFERENCE.PolygonMainnet,
        CHAIN_REFERENCE.GnosisMainnet,
        CHAIN_REFERENCE.ArbitrumMainnet,
        CHAIN_REFERENCE.ArbitrumNovaMainnet,
        CHAIN_REFERENCE.BaseMainnet,
    ],
    [CHAIN_NAMESPACE.CosmosSdk]: [
        CHAIN_REFERENCE.CosmosHubMainnet,
        CHAIN_REFERENCE.ThorchainMainnet,
        CHAIN_REFERENCE.MayachainMainnet,
        CHAIN_REFERENCE.BinanceMainnet,
    ],
    [CHAIN_NAMESPACE.Solana]: [CHAIN_REFERENCE.SolanaMainnet],
});
export const VALID_ASSET_NAMESPACE = Object.freeze({
    [CHAIN_NAMESPACE.Utxo]: [ASSET_NAMESPACE.slip44],
    [CHAIN_NAMESPACE.Evm]: [
        ASSET_NAMESPACE.slip44,
        ASSET_NAMESPACE.erc20,
        ASSET_NAMESPACE.erc721,
        ASSET_NAMESPACE.erc1155,
        ASSET_NAMESPACE.bep20,
        ASSET_NAMESPACE.bep721,
        ASSET_NAMESPACE.bep1155,
    ],
    [CHAIN_NAMESPACE.CosmosSdk]: [ASSET_NAMESPACE.slip44],
    [CHAIN_NAMESPACE.Solana]: [ASSET_NAMESPACE.splToken, ASSET_NAMESPACE.slip44],
});
// We should prob change this once we add more chains
export const FEE_ASSET_IDS = [
    ethAssetId,
    btcAssetId,
    bchAssetId,
    cosmosAssetId,
    thorchainAssetId,
    mayachainAssetId,
    dogeAssetId,
    ltcAssetId,
    avalancheAssetId,
    optimismAssetId,
    bscAssetId,
    polygonAssetId,
    gnosisAssetId,
    arbitrumAssetId,
    arbitrumNovaAssetId,
    baseAssetId,
    solAssetId,
];
