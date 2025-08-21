import type { AssetId, ChainId } from '@shapeshiftoss/caip';
import type { Asset, AssetsByIdPartial } from '@shapeshiftoss/types';
import { KnownChainIds } from '@shapeshiftoss/types';
import type { ZrxFees } from '../../types';
export declare const assetIdToZrxToken: (assetId: AssetId) => string;
export declare const zrxTokenToAssetId: (token: string, chainId: ChainId) => AssetId;
export declare const isSupportedChainId: (chainId: ChainId) => chainId is KnownChainIds.EthereumMainnet | KnownChainIds.AvalancheMainnet | KnownChainIds.OptimismMainnet | KnownChainIds.BnbSmartChainMainnet | KnownChainIds.PolygonMainnet | KnownChainIds.ArbitrumMainnet | KnownChainIds.BaseMainnet;
export declare const assertValidTrade: ({ buyAsset, sellAsset, }: {
    buyAsset: Asset;
    sellAsset: Asset;
}) => import("@sniptt/monads/build/result/result").ResOk<boolean, never> | import("@sniptt/monads/build/result/result").ResErr<unknown, import("../../../../types").SwapErrorRight>;
export declare const calculateRate: ({ buyAmount, sellAmount, buyAsset, sellAsset, }: {
    buyAmount: string;
    sellAmount: string;
    buyAsset: Asset;
    sellAsset: Asset;
}) => string;
export declare const calculateBuyAmountBeforeFeesCryptoBaseUnit: ({ buyAmount, fees, buyAsset, sellAsset, }: {
    buyAmount: string;
    fees: ZrxFees;
    buyAsset: Asset;
    sellAsset: Asset;
}) => string | import("@sniptt/monads/build/result/result").ResErr<unknown, import("../../../../types").SwapErrorRight>;
export declare const getProtocolFees: ({ fees, sellAsset, assetsById, }: {
    fees: ZrxFees;
    sellAsset: Asset;
    assetsById: AssetsByIdPartial;
}) => {
    [x: string]: {
        requiresBalance: boolean;
        amountCryptoBaseUnit: string;
        asset: Asset | undefined;
    };
};
