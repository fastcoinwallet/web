import { bnOrZero, timeoutMonadic } from '@shapeshiftoss/utils';
import { QUOTE_TIMEOUT_ERROR, QUOTE_TIMEOUT_MS, swappers } from './constants';
import { TradeQuoteError } from './types';
import { makeSwapErrorRight } from './utils';
export const getTradeQuotes = async (getTradeQuoteInput, swapperName, deps) => {
    if (bnOrZero(getTradeQuoteInput.affiliateBps).lt(0))
        return;
    if (getTradeQuoteInput.sellAmountIncludingProtocolFeesCryptoBaseUnit === '0')
        return;
    const swapper = swappers[swapperName];
    if (swapper === undefined)
        return;
    try {
        const quote = await timeoutMonadic(swapper.getTradeQuote(getTradeQuoteInput, deps), QUOTE_TIMEOUT_MS, QUOTE_TIMEOUT_ERROR);
        return {
            ...quote,
            swapperName,
        };
    }
    catch (e) {
        // This should never happen but it may - we should be using monadic error handling all the way through swapper call stack
        // in case this logs an error from a rejected promise, it means we throw somewhere and forgot to handle errors the monadic way
        console.error('Unhandled error. Use monadic error handling: ', e);
    }
};
export const getTradeRates = async (getTradeRateInput, swapperName, deps, quoteTimeoutMs = QUOTE_TIMEOUT_MS) => {
    if (bnOrZero(getTradeRateInput.affiliateBps).lt(0))
        return;
    if (getTradeRateInput.sellAmountIncludingProtocolFeesCryptoBaseUnit === '0')
        return;
    const swapper = swappers[swapperName];
    if (swapper === undefined)
        return;
    try {
        const quote = await timeoutMonadic(swapper.getTradeRate(getTradeRateInput, deps), quoteTimeoutMs, makeSwapErrorRight({
            code: TradeQuoteError.Timeout,
            message: `quote timed out after ${quoteTimeoutMs / 1000}s`,
        }));
        return {
            ...quote,
            swapperName,
        };
    }
    catch (e) {
        // This should never happen but it may - we should be using monadic error handling all the way through swapper call stack
        // in case this logs an error from a rejected promise, it means we throw somewhere and forgot to handle errors the monadic way
        console.error('Unhandled error. Use monadic error handling: ', e);
    }
};
