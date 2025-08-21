import type { Bip44Params } from '@shapeshiftoss/types';
export declare const toRootDerivationPath: (bip44Params: Bip44Params) => string;
export declare const toPath: (bip44Params: Bip44Params) => string;
export declare const fromPath: (path: string) => Bip44Params;
export declare const toAddressNList: (bip44Params: Bip44Params) => number[];
export declare const fromAddressNList: (addressNList: number[]) => Bip44Params;
