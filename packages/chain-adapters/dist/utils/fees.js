import BigNumber from 'bignumber.js';
import { bnOrZero } from './bignumber';
export const calcFee = (fee, speed, scalars) => {
    return bnOrZero(fee).times(scalars[speed]).toFixed(0, BigNumber.ROUND_CEIL).toString();
};
