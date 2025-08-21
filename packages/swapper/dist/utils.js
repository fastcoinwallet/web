import { solanaChainId } from '@shapeshiftoss/caip';
import { evm, TxStatus } from '@shapeshiftoss/unchained-client';
import { bn, fromBaseUnit } from '@shapeshiftoss/utils';
import { Err, Ok } from '@sniptt/monads';
import Axios from 'axios';
import { setupCache } from 'axios-cache-interceptor';
import { fetchSafeTransactionInfo } from './safe-utils';
import { TradeQuoteError } from './types';
export const makeSwapErrorRight = ({ details, cause, code, message, }) => ({
    name: 'SwapError',
    message,
    details,
    cause,
    code,
});
export const createTradeAmountTooSmallErr = (details) => makeSwapErrorRight({
    code: TradeQuoteError.SellAmountBelowMinimum,
    message: 'Sell amount is too small',
    details,
});
const getRequestFilter = (cachedUrls) => (request) => !cachedUrls.some(url => request.url?.includes(url));
export const createCache = (maxAge, cachedUrls, axiosConfig) => {
    const filter = getRequestFilter(cachedUrls);
    const axiosInstance = Axios.create(axiosConfig);
    setupCache(axiosInstance, {
        ttl: maxAge,
        cachePredicate: cacheResponse => filter(cacheResponse.config),
        interpretHeader: false,
        staleIfError: true,
        cacheTakeover: false,
    });
    return axiosInstance;
};
// https://github.com/sniptt-official/monads/issues/111
export const AsyncResultOf = async (promise) => {
    try {
        return Ok(await promise);
    }
    catch (err) {
        return Err(err);
    }
};
export const makeSwapperAxiosServiceMonadic = (service) => new Proxy(service, {
    get: (trappedAxios, method) => {
        const originalMethodPromise = trappedAxios[method];
        return async (...args) => {
            // getMixPanel()?.track(MixPanelEvent.SwapperApiRequest, {
            //   swapper: swapperName,
            //   url: args[0],
            //   method,
            // })
            const result = await AsyncResultOf(originalMethodPromise(...args));
            return result
                .mapErr(e => makeSwapErrorRight({
                message: 'makeSwapperAxiosServiceMonadic',
                cause: e,
                code: TradeQuoteError.QueryFailed,
            }))
                .andThen(result => {
                if (!result.data)
                    return Err(makeSwapErrorRight({
                        message: 'makeSwapperAxiosServiceMonadic: no data was returned',
                        cause: result,
                        code: TradeQuoteError.QueryFailed,
                    }));
                return Ok(result);
            });
        };
    },
});
export const getHopByIndex = (quote, index) => {
    if (quote === undefined)
        return undefined;
    if (index > 1) {
        throw new Error("Index out of bounds - Swapper doesn't currently support more than 2 hops.");
    }
    const hop = quote.steps[index];
    return hop;
};
export const executeEvmTransaction = (txToSign, callbacks) => {
    return callbacks.signAndBroadcastTransaction(txToSign);
};
export const executeSolanaTransaction = (txToSign, callbacks) => {
    return callbacks.signAndBroadcastTransaction(txToSign);
};
export const createDefaultStatusResponse = (buyTxHash) => ({
    status: TxStatus.Unknown,
    buyTxHash,
    message: undefined,
});
export const checkSafeTransactionStatus = async ({ address, txHash, chainId, assertGetEvmChainAdapter, fetchIsSmartContractAddressQuery, }) => {
    const { isExecutedSafeTx, isQueuedSafeTx, transaction } = await fetchSafeTransactionInfo({
        address,
        chainId,
        fetchIsSmartContractAddressQuery,
        safeTxHash: txHash,
    });
    if (!transaction)
        return;
    // SAFE proposal queued, but not executed on-chain yet
    if (isQueuedSafeTx) {
        return {
            status: TxStatus.Pending,
            message: [
                'common.safeProposalQueued',
                {
                    currentConfirmations: transaction.confirmations?.length,
                    confirmationsRequired: transaction.confirmationsRequired,
                },
            ],
            buyTxHash: undefined,
        };
    }
    // Transaction executed on-chain
    if (isExecutedSafeTx) {
        const adapter = assertGetEvmChainAdapter(chainId);
        const tx = await adapter.httpProvider.getTransaction({ txid: transaction.transactionHash });
        const status = evm.getTxStatus(tx);
        return {
            status,
            buyTxHash: transaction.transactionHash,
            message: 'common.safeProposalExecuted',
        };
    }
};
export const checkEvmSwapStatus = async ({ txHash, chainId, address, assertGetEvmChainAdapter, fetchIsSmartContractAddressQuery, }) => {
    try {
        const maybeSafeTransactionStatus = await checkSafeTransactionStatus({
            address,
            txHash,
            fetchIsSmartContractAddressQuery,
            chainId,
            assertGetEvmChainAdapter,
        });
        if (maybeSafeTransactionStatus)
            return maybeSafeTransactionStatus;
        const adapter = assertGetEvmChainAdapter(chainId);
        const tx = await adapter.httpProvider.getTransaction({ txid: txHash });
        const status = evm.getTxStatus(tx);
        return {
            status,
            buyTxHash: txHash,
            message: undefined,
        };
    }
    catch (e) {
        console.error(e);
        return createDefaultStatusResponse(txHash);
    }
};
export const getInputOutputRate = ({ sellAmountCryptoBaseUnit, buyAmountCryptoBaseUnit, sellAsset, buyAsset, }) => {
    const sellAmountCryptoHuman = fromBaseUnit(sellAmountCryptoBaseUnit, sellAsset.precision);
    const buyAmountCryptoHuman = fromBaseUnit(buyAmountCryptoBaseUnit, buyAsset.precision);
    return bn(buyAmountCryptoHuman).div(sellAmountCryptoHuman).toFixed();
};
export const isExecutableTradeQuote = (quote) => quote.quoteOrRate === 'quote';
export const isExecutableTradeStep = (step) => step.accountNumber !== undefined;
export const getExecutableTradeStep = (tradeQuote, stepIndex) => {
    const step = getHopByIndex(tradeQuote, stepIndex);
    if (!step)
        throw new Error(`No hop found for stepIndex ${stepIndex}`);
    if (!isExecutableTradeStep(step))
        throw Error('Unable to execute a trade rate step');
    return step;
};
export const checkSolanaSwapStatus = async ({ txHash, address, assertGetSolanaChainAdapter, }) => {
    try {
        if (!address)
            throw new Error('Missing address');
        const adapter = assertGetSolanaChainAdapter(solanaChainId);
        const tx = await adapter.httpProvider.getTransaction({ txid: txHash });
        const status = await adapter.getTxStatus(tx, address);
        return {
            status,
            buyTxHash: txHash,
            message: undefined,
        };
    }
    catch (e) {
        console.error(e);
        return createDefaultStatusResponse(txHash);
    }
};
