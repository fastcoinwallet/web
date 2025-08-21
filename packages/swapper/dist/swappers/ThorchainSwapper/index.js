import { rujiAssetId, tcyAssetId, thorchainAssetId } from '@shapeshiftoss/caip';
export * from './constants';
export * from './utils/poolAssetHelpers/poolAssetHelpers';
export * from './utils/longTailHelpers';
export const isRune = (assetId) => assetId === thorchainAssetId;
export const isTcy = (assetId) => assetId === tcyAssetId;
export const isRuji = (assetId) => assetId === rujiAssetId;
