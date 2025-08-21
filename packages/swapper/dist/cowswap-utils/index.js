import { MetadataApi, stringifyDeterministic } from '@cowprotocol/app-data';
import { ASSET_NAMESPACE, fromChainId, toAssetId } from '@shapeshiftoss/caip';
import { toAddressNList } from '@shapeshiftoss/chain-adapters';
import { CowNetwork, KnownChainIds, TypedDataPrimaryType } from '@shapeshiftoss/types';
import { bnOrZero, convertDecimalPercentageToBasisPoints, getNativeFeeAssetReference, } from '@shapeshiftoss/utils';
import { ethers } from 'ethers';
import { keccak256, stringToBytes } from 'viem';
import { getTreasuryAddressFromChainId } from '../swappers/utils/helpers/helpers';
import { CANCELLATIONS_TYPE_FIELDS, COW_SWAP_NATIVE_ASSET_MARKER_ADDRESS, COW_SWAP_SETTLEMENT_ADDRESS, ORDER_TYPE_FIELDS, } from './constants';
export * from './constants';
export const getCowNetwork = (chainId) => {
    switch (chainId) {
        case KnownChainIds.EthereumMainnet:
            return CowNetwork.Mainnet;
        case KnownChainIds.GnosisMainnet:
            return CowNetwork.Xdai;
        case KnownChainIds.ArbitrumMainnet:
            return CowNetwork.ArbitrumOne;
        case KnownChainIds.BaseMainnet:
            return CowNetwork.Base;
        case KnownChainIds.AvalancheMainnet:
            return CowNetwork.Avalanche;
        case KnownChainIds.PolygonMainnet:
            return CowNetwork.Polygon;
        default:
            return;
    }
};
const cowDomain = (chainId, verifyingContract) => {
    return {
        name: 'Gnosis Protocol',
        version: 'v2',
        chainId,
        verifyingContract,
    };
};
export const assertGetCowNetwork = (chainId) => {
    const maybeNetwork = getCowNetwork(chainId);
    if (!maybeNetwork)
        throw Error('Unsupported chain');
    return maybeNetwork;
};
export const signCowMessage = async (typedData, chainAdapter, accountMetadata, wallet) => {
    const { bip44Params } = accountMetadata;
    const typedDataToSign = {
        addressNList: toAddressNList(chainAdapter.getBip44Params(bip44Params)),
        typedData,
    };
    const signTypedDataInput = {
        typedDataToSign,
        wallet,
    };
    const signedTypeData = await chainAdapter.signTypedData(signTypedDataInput);
    // Passing the signature through split/join to normalize the `v` byte.
    // Some wallets do not pad it with `27`, which causes a signature failure
    // `splitSignature` pads it if needed, and `joinSignature` simply puts it back together
    const signature = ethers.Signature.from(ethers.Signature.from(signedTypeData)).serialized;
    return signature;
};
const getSignTypeDataPayload = (chainId, primaryType, types, message) => {
    const { chainReference } = fromChainId(chainId);
    const signingDomain = Number(chainReference);
    const typedDataDomain = cowDomain(signingDomain, COW_SWAP_SETTLEMENT_ADDRESS);
    return {
        // Mismatch of types between ethers5' TypedDataDomain and TypedData :shrugs:
        domain: typedDataDomain,
        primaryType,
        types: {
            ...types,
            EIP712Domain: [
                { name: 'name', type: 'string' },
                { name: 'version', type: 'string' },
                { name: 'chainId', type: 'uint256' },
                { name: 'verifyingContract', type: 'address' },
            ],
        },
        message,
    };
};
export const signCowOrder = async (unsignedOrderCreation, chainId, signMessage) => {
    // Removes the types that aren't part of GpV2Order types or structured signing will fail
    const { signingScheme, quoteId, appDataHash, appData, receiver, ...rest } = unsignedOrderCreation;
    if (!appDataHash)
        throw Error('missing appDataHash');
    if (!receiver)
        throw Error('missing receiver');
    const message = {
        ...rest,
        receiver,
        // The order we're signing requires the appData to be a hash, not the stringified doc
        // However, the request we're making to *send* the order to the API requires both appData and appDataHash in their original form
        // see https://github.com/cowprotocol/cowswap/blob/a11703f4e93df0247c09d96afa93e13669a3c244/apps/cowswap-frontend/src/legacy/utils/trade.ts#L236
        appData: appDataHash,
    };
    const typedData = getSignTypeDataPayload(chainId, TypedDataPrimaryType.Order, { Order: ORDER_TYPE_FIELDS }, message);
    const signature = await signMessage(typedData);
    return signature;
};
export const signCowOrderCancellation = async (orderUid, chainId, signMessage) => {
    const typedData = getSignTypeDataPayload(chainId, TypedDataPrimaryType.OrderCancellations, { OrderCancellations: CANCELLATIONS_TYPE_FIELDS }, { orderUids: [orderUid] });
    const signature = await signMessage(typedData);
    return signature;
};
export const cowSwapTokenToAssetId = (chainId, cowSwapToken) => {
    const { chainNamespace, chainReference } = fromChainId(chainId);
    return cowSwapToken.toLowerCase() === COW_SWAP_NATIVE_ASSET_MARKER_ADDRESS.toLowerCase()
        ? toAssetId({
            chainId,
            assetNamespace: 'slip44',
            assetReference: getNativeFeeAssetReference(chainNamespace, chainReference),
        })
        : toAssetId({
            chainId,
            assetNamespace: ASSET_NAMESPACE.erc20,
            assetReference: cowSwapToken,
        });
};
export const getAffiliateAppDataFragmentByChainId = ({ affiliateBps, chainId, }) => {
    const hasAffiliateFee = bnOrZero(affiliateBps).gt(0);
    if (!hasAffiliateFee)
        return {};
    return {
        partnerFee: {
            bps: bnOrZero(affiliateBps).toNumber(),
            recipient: getTreasuryAddressFromChainId(chainId),
        },
    };
};
const generateAppDataFromDoc = async (doc) => {
    const appData = await stringifyDeterministic(doc);
    const appDataKeccak256 = keccak256(stringToBytes(appData));
    return { fullAppData: appData, appDataKeccak256 };
};
const metadataApi = new MetadataApi();
// See https://api.cow.fi/docs/#/default/post_api_v1_quote / https://github.com/cowprotocol/app-data
export const getFullAppData = async (slippageTolerancePercentage, affiliateAppDataFragment, orderClass1) => {
    const APP_CODE = 'shapeshift';
    const orderClass = { orderClass: orderClass1 };
    const quote = {
        slippageBips: convertDecimalPercentageToBasisPoints(slippageTolerancePercentage).toNumber(),
    };
    const appDataDoc = await metadataApi.generateAppDataDoc({
        appCode: APP_CODE,
        metadata: {
            quote,
            orderClass,
            ...affiliateAppDataFragment,
        },
    });
    const { fullAppData, appDataKeccak256 } = await generateAppDataFromDoc(appDataDoc);
    return { appDataHash: appDataKeccak256, appData: fullAppData };
};
