import BigNumber from 'bignumber.js';
export * from 'bignumber.js';
export type BN = BigNumber;
export declare const bn: (n: BigNumber.Value, base?: number) => BN;
export declare const bnOrZero: (n: BigNumber.Value | null | undefined) => BN;
export declare const positiveOrZero: (n: BigNumber.Value | null | undefined) => BN;
export declare const convertPrecision: ({ value, inputExponent, outputExponent, }: {
    value: BigNumber.Value;
    inputExponent?: number | undefined;
    outputExponent?: number | undefined;
}) => BigNumber;
