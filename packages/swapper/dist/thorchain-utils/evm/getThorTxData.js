import { fromAssetId } from '@shapeshiftoss/caip';
import { getAddress } from 'viem';
import { isNativeEvmAsset } from '../../swappers/utils/helpers/helpers';
import { getInboundAddressDataForChain } from '../getInboundAddressDataForChain';
import { getDaemonUrl } from '../index';
import { depositWithExpiry } from '../routerCallData/routerCalldata';
export const getThorTxData = async ({ sellAsset, sellAmountCryptoBaseUnit, memo, expiry, config, swapperName, }) => {
    const { assetReference } = fromAssetId(sellAsset.assetId);
    const daemonUrl = getDaemonUrl(config, swapperName);
    const res = await getInboundAddressDataForChain(daemonUrl, sellAsset.assetId, true, swapperName);
    if (res.isErr())
        throw res.unwrapErr();
    const inboundAddress = res.unwrap();
    const router = getAddress(inboundAddress.router ?? '');
    const vault = getAddress(inboundAddress.address);
    if (!router) {
        throw Error(`No router found for ${sellAsset.assetId} at inbound address ${inboundAddress}`);
    }
    const data = depositWithExpiry({
        vault,
        asset: isNativeEvmAsset(sellAsset.assetId)
            ? '0x0000000000000000000000000000000000000000'
            : getAddress(assetReference),
        amount: BigInt(sellAmountCryptoBaseUnit),
        memo,
        expiry: BigInt(expiry),
    });
    return { data, router, vault };
};
