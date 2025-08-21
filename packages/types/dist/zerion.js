import { arbitrumChainId, avalancheChainId, baseChainId, bscChainId, ethChainId, gnosisChainId, optimismChainId, polygonChainId, } from '@shapeshiftoss/caip';
export const ZERION_CHAINS = [
    // shapeshift supported
    'avalanche',
    'binance-smart-chain',
    'ethereum',
    'optimism',
    'polygon',
    'arbitrum',
    'xdai',
    'base',
    // not yet
    // 'aurora',
    // 'fantom',
    // 'solana',
];
export const ZERION_CHAINS_MAP = {
    avalanche: avalancheChainId,
    'binance-smart-chain': bscChainId,
    ethereum: ethChainId,
    optimism: optimismChainId,
    polygon: polygonChainId,
    arbitrum: arbitrumChainId,
    xdai: gnosisChainId,
    base: baseChainId,
};
export const zerionChainIdToChainId = (chainId) => ZERION_CHAINS_MAP[chainId];
