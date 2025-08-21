import BigNumber from 'bignumber.js';
export declare const getLimitWithManualSlippage: ({ expectedAmountOutThorBaseUnit, slippageBps, }: {
    expectedAmountOutThorBaseUnit: string;
    slippageBps: BigNumber.Value;
}) => string;
