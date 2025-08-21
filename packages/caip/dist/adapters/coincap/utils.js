import axios from 'axios';
import fs from 'fs';
import { toAssetId } from '../../assetId/assetId';
import { ASSET_REFERENCE, bchChainId, btcChainId, CHAIN_NAMESPACE, CHAIN_REFERENCE, cosmosChainId, dogeChainId, ethChainId, ltcChainId, thorchainChainId, } from '../../constants';
import { bitcoinAssetMap, bitcoinCashAssetMap, cosmosAssetMap, dogecoinAssetMap, litecoinAssetMap, thorchainAssetMap, } from '../../utils';
export const writeFiles = async (data) => {
    const path = './src/adapters/coincap/generated/';
    const file = '/adapter.json';
    const writeFile = async ([k, v]) => await fs.promises.writeFile(`${path}${k}${file}`.replace(':', '_'), JSON.stringify(v));
    await Promise.all(Object.entries(data).map(writeFile));
    console.info('Generated CoinCap AssetId adapter data.');
};
export const fetchData = async (URL) => (await axios.get(URL)).data.data;
export const parseEthData = (data) => {
    const ethCoins = data.filter(({ id, explorer }) => (explorer && explorer.startsWith('https://etherscan.io/token/0x')) || id === 'ethereum');
    return ethCoins.reduce((acc, { id, explorer }) => {
        const chainNamespace = CHAIN_NAMESPACE.Evm;
        const chainReference = CHAIN_REFERENCE.EthereumMainnet;
        let assetReference = ASSET_REFERENCE.Ethereum;
        const assetNamespace = id === 'ethereum' ? 'slip44' : 'erc20';
        if (id !== 'ethereum' && explorer) {
            assetReference = explorer
                .replace('https://etherscan.io/token/', '')
                .split('#')[0]
                .split('?')[0];
        }
        const assetId = toAssetId({ chainNamespace, chainReference, assetNamespace, assetReference });
        acc[assetId] = id;
        return acc;
    }, {});
};
export const parseData = (d) => ({
    [ethChainId]: parseEthData(d),
    [btcChainId]: bitcoinAssetMap,
    [bchChainId]: bitcoinCashAssetMap,
    [dogeChainId]: dogecoinAssetMap,
    [ltcChainId]: litecoinAssetMap,
    [cosmosChainId]: cosmosAssetMap,
    [thorchainChainId]: thorchainAssetMap,
});
