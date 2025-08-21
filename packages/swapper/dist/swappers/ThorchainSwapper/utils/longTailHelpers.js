import { avalancheChainId, bscChainId, ethChainId, fromAssetId } from '@shapeshiftoss/caip';
import { I_UNISWAP_V3_POOL_ABI } from '@shapeshiftoss/contracts';
import { Token } from '@uniswap/sdk-core';
import { computePoolAddress, FeeAmount } from '@uniswap/v3-sdk';
import { getAddress, getContract } from 'viem';
import { TradeType } from '../../../thorchain-utils';
import { WAVAX_TOKEN, WBNB_TOKEN, WETH_TOKEN } from './constants';
export const getWrappedToken = (nativeAsset) => {
    switch (nativeAsset.chainId) {
        case ethChainId:
            return WETH_TOKEN;
        case bscChainId:
            return WBNB_TOKEN;
        case avalancheChainId:
            return WAVAX_TOKEN;
        default:
            throw new Error(`getWrappedToken: Unsupported chainId ${nativeAsset.chainId}`);
    }
};
export const getTokenFromAsset = (asset) => {
    const { symbol, name, precision, assetId } = asset;
    const { chainReference: chainReferenceStr, assetReference } = fromAssetId(assetId);
    const chainReference = Number(chainReferenceStr);
    return new Token(chainReference, assetReference, precision, symbol, name);
};
export function getTradeType(sellAssetPool, buyAssetPool, sellPoolId, buyPoolId) {
    switch (true) {
        case !!sellAssetPool && !!buyAssetPool:
        case !!buyAssetPool && !sellAssetPool && ['THOR.RUNE', 'THOR.TCY'].includes(sellPoolId ?? ''):
        case !!sellAssetPool && !buyAssetPool && ['THOR.RUNE', 'THOR.TCY'].includes(buyPoolId ?? ''):
            return TradeType.L1ToL1;
        case ['THOR.RUNE', 'THOR.TCY'].includes(sellPoolId ?? '') && !buyAssetPool:
            return TradeType.L1ToLongTail;
        case !!sellAssetPool && !buyAssetPool:
            return TradeType.L1ToLongTail;
        case !sellAssetPool && !buyAssetPool:
            return TradeType.LongTailToLongTail;
        case !sellAssetPool && !!buyAssetPool:
            return TradeType.LongTailToL1;
        default:
            return undefined;
    }
}
// TODO: we need to fetch these contracts dynamically, as the whitelist can change
export var AggregatorContract;
(function (AggregatorContract) {
    AggregatorContract["TSAggregatorUniswapV3_100"] = "0xbd68cbe6c247e2c3a0e36b8f0e24964914f26ee8";
    AggregatorContract["TSAggregatorUniswapV3_500"] = "0xe4ddca21881bac219af7f217703db0475d2a9f02";
    AggregatorContract["TSAggregatorUniswapV3_3000"] = "0x11733abf0cdb43298f7e949c930188451a9a9ef2";
    AggregatorContract["TSAggregatorUniswapV3_10000"] = "0xb33874810e5395eb49d8bd7e912631db115d5a03";
})(AggregatorContract || (AggregatorContract = {}));
export const contractToFeeAmountMap = {
    [AggregatorContract.TSAggregatorUniswapV3_100]: FeeAmount.LOWEST,
    [AggregatorContract.TSAggregatorUniswapV3_500]: FeeAmount.LOW,
    [AggregatorContract.TSAggregatorUniswapV3_3000]: FeeAmount.MEDIUM,
    [AggregatorContract.TSAggregatorUniswapV3_10000]: FeeAmount.HIGH,
};
export const feeAmountToContractMap = Object.entries(contractToFeeAmountMap).reduce((acc, [key, value]) => ({ ...acc, [value]: key }), {});
export const generateV3PoolAddressesAcrossFeeRange = (factoryAddress, tokenA, tokenB) => {
    const [token0, token1] = tokenA.sortsBefore(tokenB) ? [tokenA, tokenB] : [tokenB, tokenA];
    const poolAddresses = new Map();
    Object.values(FeeAmount)
        .filter((value) => typeof value === 'number')
        .forEach((fee) => {
        const poolAddress = computePoolAddress({
            factoryAddress,
            tokenA,
            tokenB,
            fee,
        });
        poolAddresses.set(getAddress(poolAddress), {
            fee: fee,
            token0Address: getAddress(token0.address),
            token1Address: getAddress(token1.address),
        });
    });
    return poolAddresses;
};
export const getContractDataByPool = (poolAddresses, publicClient, tokenAAddress, tokenBAddress) => {
    const poolContracts = new Map();
    Array.from(poolAddresses.entries()).forEach(([address, { fee, token0Address, token1Address }]) => {
        const poolContract = getContract({
            abi: I_UNISWAP_V3_POOL_ABI,
            address,
            client: publicClient,
        });
        const tokenIn = token0Address === tokenAAddress ? token0Address : token1Address;
        const tokenOut = token1Address === tokenBAddress ? token1Address : token0Address;
        try {
            poolContracts.set(poolContract.address, { fee, tokenIn, tokenOut });
        }
        catch {
            // The pool contract is not supported, that's ok - skip it without logging an error
            return;
        }
    });
    return poolContracts;
};
export const getQuotedAmountOutByPool = async (poolContracts, sellAmount, quoterContract) => {
    const results = await Promise.allSettled(Array.from(poolContracts.entries()).map(async ([poolContract, data]) => {
        const { fee, tokenIn, tokenOut } = data;
        try {
            const params = [tokenIn, tokenOut, fee, sellAmount, BigInt(0)];
            const { result: quotedAmountOut } = await quoterContract.simulate.quoteExactInputSingle(params);
            return [poolContract, quotedAmountOut];
        }
        catch {
            // The pool contract is not supported, that's ok - skip it without logging an error
            return undefined;
        }
    }));
    return new Map(results.reduce((prev, result) => {
        if (result.status !== 'fulfilled' || !result.value)
            return prev;
        return [...prev, result.value];
    }, []));
};
export const selectBestRate = (quotedAmounts) => {
    return Array.from(quotedAmounts.entries()).reduce((addressWithHighestAmount, [poolAddress, amount]) => {
        if (addressWithHighestAmount[1] === undefined)
            return [poolAddress, amount];
        return amount > addressWithHighestAmount[1] ? [poolAddress, amount] : addressWithHighestAmount;
    }, [undefined, undefined]);
};
export const shortenedNativeAssetNameByNativeAssetName = {
    'THOR.RUNE': 'r',
    'BTC.BTC': 'b',
    'ETH.ETH': 'e',
    'BNB.BNB': 'n',
    'GAIA.ATOM': 'g',
    'DOGE.DOGE': 'd',
    'LTC.LTC': 'l',
    'BCH.BCH': 'c',
    'AVAX.AVAX': 'a',
    'BSC.BNB': 's',
};
