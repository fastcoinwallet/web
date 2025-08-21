import BigNumber from 'bignumber.js';
import type { BN } from '../bignumber/bignumber';
export declare const fromBaseUnit: (value: BigNumber.Value, precision: number, displayDecimals?: number) => string;
export declare const toBaseUnit: (amount: BigNumber.Value | undefined, precision: number, roundingMode?: BigNumber.RoundingMode) => string;
export declare const firstNonZeroDecimal: (number: BN) => string | undefined;
