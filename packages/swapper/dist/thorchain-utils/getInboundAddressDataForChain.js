import { Err, Ok } from '@sniptt/monads';
import { TradeQuoteError } from '../types';
import { makeSwapErrorRight } from '../utils';
import { getPoolAssetId } from './index';
import { thorService } from './service';
export const getInboundAddressDataForChain = async (daemonUrl, assetId, excludeHalted, swapperName) => {
    if (!assetId) {
        return Err(makeSwapErrorRight({
            message: '[getInboundAddressDataForChain]: AssetId is required',
            code: TradeQuoteError.InternalError,
        }));
    }
    const poolAssetId = getPoolAssetId({ assetId, swapperName });
    const assetChainSymbol = poolAssetId?.slice(0, poolAssetId.indexOf('.'));
    return (await thorService.get(`${daemonUrl}/inbound_addresses`))
        .andThen(({ data: inboundAddresses }) => {
        const activeInboundAddresses = inboundAddresses.filter(a => !a.halted);
        return Ok((excludeHalted ? activeInboundAddresses : inboundAddresses).find(inbound => inbound.chain === assetChainSymbol));
    })
        .andThen(maybeInboundAddressResponse => {
        if (!maybeInboundAddressResponse ||
            // We should not need this. Added to conform to the previous inboundAddress?.address by consumers
            // but the address itself will never be undefined, only the inboundAddress
            (maybeInboundAddressResponse && !maybeInboundAddressResponse.address))
            return Err(makeSwapErrorRight({
                message: `[getInboundAddressDataForChain]: No inbound address found for asset ${assetId}`,
                code: TradeQuoteError.QueryFailed,
            }));
        return Ok(maybeInboundAddressResponse);
    });
};
