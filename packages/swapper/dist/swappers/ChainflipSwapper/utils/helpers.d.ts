import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { Asset } from '@shapeshiftoss/types';
import type { Result } from '@sniptt/monads';
import type { AxiosResponse } from 'axios';
import type { SwapErrorRight } from '../../../types';
import type { ChainflipBaasSwapDepositAddress } from '../models';
type ChainFlipBrokerBaseArgs = {
    brokerUrl: string;
    apiKey: string;
};
type GetChainFlipSwapArgs = ChainFlipBrokerBaseArgs & {
    sourceAsset: string;
    destinationAsset: string;
    destinationAddress: string;
    maxBoostFee?: number;
    minimumPrice: string;
    refundAddress: string;
    retryDurationInBlocks?: number;
    commissionBps: number;
    numberOfChunks?: number;
    chunkIntervalBlocks?: number;
};
export declare const isSupportedChainId: (chainId: ChainId) => chainId is import("@shapeshiftoss/types").KnownChainIds.EthereumMainnet | import("@shapeshiftoss/types").KnownChainIds.ArbitrumMainnet | import("@shapeshiftoss/types").KnownChainIds.BitcoinMainnet | import("@shapeshiftoss/types").KnownChainIds.SolanaMainnet;
export declare const isSupportedAssetId: (chainId: ChainId, assetId: AssetId) => chainId is import("@shapeshiftoss/types").KnownChainIds.EthereumMainnet | import("@shapeshiftoss/types").KnownChainIds.ArbitrumMainnet | import("@shapeshiftoss/types").KnownChainIds.BitcoinMainnet | import("@shapeshiftoss/types").KnownChainIds.SolanaMainnet;
export declare const calculateChainflipMinPrice: ({ sellAmountIncludingProtocolFeesCryptoBaseUnit, buyAmountAfterFeesCryptoBaseUnit, slippageTolerancePercentageDecimal, sellAsset, buyAsset, }: {
    sellAmountIncludingProtocolFeesCryptoBaseUnit: string;
    buyAmountAfterFeesCryptoBaseUnit: string;
    slippageTolerancePercentageDecimal: string | undefined;
    sellAsset: Asset;
    buyAsset: Asset;
}) => string;
export declare const getChainFlipSwap: ({ brokerUrl, apiKey, sourceAsset, destinationAsset, destinationAddress, maxBoostFee, minimumPrice, refundAddress, retryDurationInBlocks, commissionBps, numberOfChunks, chunkIntervalBlocks, }: GetChainFlipSwapArgs) => Promise<Result<AxiosResponse<ChainflipBaasSwapDepositAddress, any>, SwapErrorRight>>;
export declare const getChainFlipIdFromAssetId: ({ assetId, brokerUrl, }: Omit<ChainFlipBrokerBaseArgs, "apiKey"> & {
    assetId: AssetId;
}) => Promise<Result<string, SwapErrorRight>>;
export {};
