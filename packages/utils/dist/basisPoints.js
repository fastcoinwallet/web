import { bn, bnOrZero } from './bignumber/bignumber';
export const convertBasisPointsToDecimalPercentage = (basisPoints) => bnOrZero(basisPoints).div(10000);
export const convertDecimalPercentageToBasisPoints = (decimalPercentage) => bnOrZero(decimalPercentage).times(10000);
export const convertBasisPointsToPercentage = (basisPoints) => bnOrZero(basisPoints).div(100);
export const convertPercentageToBasisPoints = (percentage) => bnOrZero(percentage).times(100);
/**
 * Subtracts basis point amount from a given value.
 *
 * @param value The value to subtract basis points from.
 * @param basisPoints The number of basis points to subtract.
 * @param roundingMode
 * @returns The new number that is the input value minus the basis points of the value.
 */
export const subtractBasisPointAmount = (value, basisPoints, roundingMode) => {
    const bigNumValue = bn(value);
    // Basis point is 1/100th of a percent
    const percentValue = convertBasisPointsToDecimalPercentage(basisPoints);
    const subtractValue = bigNumValue.times(percentValue);
    // Subtract basis points from the original value
    const resultValue = bigNumValue.minus(subtractValue);
    return roundingMode !== undefined ? resultValue.toFixed(0, roundingMode) : resultValue.toFixed();
};
/**
 * Adds basis point amount from a given value.
 *
 * @param value The value to subtract basis points from.
 * @param basisPoints The number of basis points to subtract.
 * @param roundingMode
 * @returns The new number that is the input value minus the basis points of the value.
 */
export const addBasisPointAmount = (value, basisPoints, roundingMode) => {
    const bigNumValue = bn(value);
    // Basis point is 1/100th of a percent
    const percentValue = convertBasisPointsToDecimalPercentage(basisPoints);
    const addValue = bigNumValue.times(percentValue);
    // Subtract basis points from the original value
    const resultValue = bigNumValue.plus(addValue);
    return roundingMode !== undefined ? resultValue.toFixed(0, roundingMode) : resultValue.toFixed();
};
