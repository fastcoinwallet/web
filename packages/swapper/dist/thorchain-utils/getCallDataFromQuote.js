import { fromAssetId } from '@shapeshiftoss/caip';
import { THOR_ROUTER_CONTRACT_MAINNET } from '@shapeshiftoss/contracts';
import { assertUnreachable, BigNumber, bn, bnOrZero } from '@shapeshiftoss/utils';
import { encodeFunctionData, parseAbiItem } from 'viem';
import { getThorTxData } from './evm';
import { TradeType } from './types';
export const getCallDataFromQuote = async ({ tradeType, data, sellAsset, sellAmountIncludingProtocolFeesCryptoBaseUnit, memo: tcMemo, expiry, config, longtailData, slippageTolerancePercentageDecimal, vault, swapperName, }) => {
    switch (tradeType) {
        case TradeType.L1ToL1: {
            return data;
        }
        case TradeType.LongTailToL1: {
            const expectedAmountOut = longtailData?.longtailToL1ExpectedAmountOut ?? '0';
            const amountOutMin = BigInt(bnOrZero(expectedAmountOut)
                .times(bn(1).minus(slippageTolerancePercentageDecimal ?? 0))
                .toFixed(0, BigNumber.ROUND_UP));
            const swapInAbiItem = parseAbiItem('function swapIn(address tcRouter, address tcVault, string tcMemo, address token, uint256 amount, uint256 amountOutMin, uint256 deadline)');
            // Long-tails are only supported on mainnet
            const tcRouter = THOR_ROUTER_CONTRACT_MAINNET;
            const tcVault = vault;
            const token = fromAssetId(sellAsset.assetId).assetReference;
            const amount = BigInt(sellAmountIncludingProtocolFeesCryptoBaseUnit);
            const currentTimestamp = BigInt(Math.floor(Date.now() / 1000));
            const tenMinutes = BigInt(600);
            const deadline = currentTimestamp + tenMinutes;
            const params = [tcRouter, tcVault, tcMemo, token, amount, amountOutMin, deadline];
            const swapInData = encodeFunctionData({
                abi: [swapInAbiItem],
                functionName: 'swapIn',
                args: params,
            });
            return swapInData;
        }
        case TradeType.L1ToLongTail: {
            const { data: dataWithAmountOut } = await getThorTxData({
                sellAsset,
                sellAmountCryptoBaseUnit: sellAmountIncludingProtocolFeesCryptoBaseUnit,
                memo: tcMemo,
                expiry,
                config,
                swapperName,
            });
            return dataWithAmountOut;
        }
        case TradeType.LongTailToLongTail:
            throw Error(`Unsupported trade type: ${TradeType}`);
        default:
            return assertUnreachable(tradeType);
    }
};
