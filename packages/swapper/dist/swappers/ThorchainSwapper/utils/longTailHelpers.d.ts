import type { UNISWAP_V3_QUOTER_ABI } from '@shapeshiftoss/contracts';
import type { Asset } from '@shapeshiftoss/types';
import { Token } from '@uniswap/sdk-core';
import { FeeAmount } from '@uniswap/v3-sdk';
import type { Address, GetContractReturnType, PublicClient } from 'viem';
import type { ThornodePoolResponse } from '../../../thorchain-utils';
import { TradeType } from '../../../thorchain-utils';
export declare const getWrappedToken: (nativeAsset: Asset) => Token;
export declare const getTokenFromAsset: (asset: Asset) => Token;
export declare function getTradeType(sellAssetPool: ThornodePoolResponse | undefined, buyAssetPool: ThornodePoolResponse | undefined, sellPoolId: string | undefined, buyPoolId: string | undefined): TradeType | undefined;
export declare enum AggregatorContract {
    TSAggregatorUniswapV3_100 = "0xbd68cbe6c247e2c3a0e36b8f0e24964914f26ee8",
    TSAggregatorUniswapV3_500 = "0xe4ddca21881bac219af7f217703db0475d2a9f02",
    TSAggregatorUniswapV3_3000 = "0x11733abf0cdb43298f7e949c930188451a9a9ef2",
    TSAggregatorUniswapV3_10000 = "0xb33874810e5395eb49d8bd7e912631db115d5a03"
}
export declare const contractToFeeAmountMap: Record<AggregatorContract, FeeAmount>;
export declare const feeAmountToContractMap: Record<FeeAmount, AggregatorContract>;
export declare const generateV3PoolAddressesAcrossFeeRange: (factoryAddress: string, tokenA: Token, tokenB: Token) => Map<Address, {
    token0Address: Address;
    token1Address: Address;
    fee: FeeAmount;
}>;
type ContractData = {
    fee: FeeAmount;
    tokenIn: Address;
    tokenOut: Address;
};
export declare const getContractDataByPool: (poolAddresses: Map<Address, {
    token0Address: Address;
    token1Address: Address;
    fee: FeeAmount;
}>, publicClient: PublicClient, tokenAAddress: string, tokenBAddress: string) => Map<Address, ContractData>;
export declare const getQuotedAmountOutByPool: (poolContracts: Map<Address, ContractData>, sellAmount: bigint, quoterContract: GetContractReturnType<typeof UNISWAP_V3_QUOTER_ABI, PublicClient, Address>) => Promise<Map<Address, bigint>>;
export declare const selectBestRate: (quotedAmounts: Map<Address, bigint>) => [Address | undefined, bigint | undefined];
export declare const shortenedNativeAssetNameByNativeAssetName: {
    readonly 'THOR.RUNE': "r";
    readonly 'BTC.BTC': "b";
    readonly 'ETH.ETH': "e";
    readonly 'BNB.BNB': "n";
    readonly 'GAIA.ATOM': "g";
    readonly 'DOGE.DOGE': "d";
    readonly 'LTC.LTC': "l";
    readonly 'BCH.BCH': "c";
    readonly 'AVAX.AVAX': "a";
    readonly 'BSC.BNB': "s";
};
export {};
