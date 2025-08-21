import { fromAssetId, toAssetId } from '@shapeshiftoss/caip';
import { KnownChainIds } from '@shapeshiftoss/types';
import { Fetcher } from '@uniswap/sdk';
import assert from 'assert';
import memoize from 'lodash/memoize';
import { getAddress, getContract } from 'viem';
import { CONTRACT_ADDRESS_TO_ABI, CONTRACT_TYPE_TO_ABI } from './constants';
import { getEthersV5Provider } from './ethersProviderSingleton';
import { ContractType } from './types';
import { viemClientByChainId, viemEthMainnetClient } from './viemClient';
const definedContracts = {};
export const getOrCreateContractByAddress = (address) => {
    const checksumAddress = getAddress(address);
    const definedContract = definedContracts[checksumAddress];
    if (definedContract !== undefined) {
        return definedContract;
    }
    const contractAbi = CONTRACT_ADDRESS_TO_ABI[address];
    const contract = getContract({
        abi: contractAbi,
        address: checksumAddress,
        client: viemEthMainnetClient,
    });
    definedContracts[checksumAddress] = contract;
    return contract;
};
export const getOrCreateContractByType = ({ address, type, chainId, }) => {
    const checksumAddress = getAddress(address);
    const definedContract = definedContracts[checksumAddress];
    if (definedContract !== undefined) {
        return definedContract;
    }
    const publicClient = viemClientByChainId[chainId];
    assert(publicClient !== undefined, `no public client found for chainId '${chainId}'`);
    const contract = getContract({
        abi: CONTRACT_TYPE_TO_ABI[type],
        address: checksumAddress,
        client: publicClient,
    });
    definedContracts[checksumAddress] = contract;
    return contract;
};
export const fetchUniV2PairData = memoize(async (pairAssetId) => {
    const { assetReference, chainId } = fromAssetId(pairAssetId);
    const checksumAddress = getAddress(assetReference);
    const pair = getOrCreateContractByType({
        address: checksumAddress,
        type: ContractType.UniV2Pair,
        chainId: KnownChainIds.EthereumMainnet,
    });
    const ethersV5Provider = getEthersV5Provider();
    const token0Address = await pair.read.token0();
    const token1Address = await pair.read.token1();
    const token0AssetId = toAssetId({
        chainId,
        assetNamespace: 'erc20',
        assetReference: token0Address,
    });
    const token1AssetId = toAssetId({
        chainId,
        assetNamespace: 'erc20',
        assetReference: token1Address,
    });
    const { chainReference: asset0EvmChainId, assetReference: asset0Address } = fromAssetId(token0AssetId);
    const { chainReference: asset1EvmChainId, assetReference: asset1Address } = fromAssetId(token1AssetId);
    const token0 = await Fetcher.fetchTokenData(Number(asset0EvmChainId), asset0Address, ethersV5Provider);
    const token1 = await Fetcher.fetchTokenData(Number(asset1EvmChainId), asset1Address, ethersV5Provider);
    return Fetcher.fetchPairData(token0, token1, ethersV5Provider);
});
