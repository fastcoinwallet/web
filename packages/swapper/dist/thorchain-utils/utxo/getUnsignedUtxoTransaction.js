import { getExecutableTradeStep, isExecutableTradeQuote } from '../../utils';
import { getThorTxData } from './getThorTxData';
export const getUnsignedUtxoTransaction = async (args, swapperName) => {
    const { tradeQuote, stepIndex, xpub, accountType, assertGetUtxoChainAdapter, config } = args;
    if (!isExecutableTradeQuote(tradeQuote))
        throw new Error('Unable to execute a trade rate quote');
    const { memo } = tradeQuote;
    if (!memo)
        throw new Error('Memo is required');
    const step = getExecutableTradeStep(tradeQuote, stepIndex);
    const { accountNumber, sellAmountIncludingProtocolFeesCryptoBaseUnit, sellAsset, feeData } = step;
    const { vault } = await getThorTxData({
        sellAsset,
        config,
        swapperName,
    });
    return assertGetUtxoChainAdapter(sellAsset.chainId).buildSendApiTransaction({
        value: sellAmountIncludingProtocolFeesCryptoBaseUnit,
        xpub,
        to: vault,
        accountNumber,
        // skip address validation for vault addresses as they may exceed the risk score threshold, but are still valid for use
        skipToAddressValidation: true,
        chainSpecific: {
            accountType,
            opReturnData: memo,
            satoshiPerByte: feeData.chainSpecific.satsPerByte,
        },
    });
};
