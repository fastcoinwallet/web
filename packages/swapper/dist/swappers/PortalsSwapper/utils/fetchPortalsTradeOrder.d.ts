import type { Address } from 'viem';
import type { SwapperConfig } from '../../../types';
type PortalsTradeOrderParams = {
    sender: string;
    inputToken: string;
    inputAmount: string;
    outputToken: string;
    partner: string;
    feePercentage?: number;
    validate: boolean;
    swapperConfig: SwapperConfig;
} & ({
    slippageTolerancePercentage: number;
    autoSlippage?: never;
} | {
    slippageTolerancePercentage?: never;
    autoSlippage: true;
});
type PortalsTradeOrderEstimateParams = Omit<PortalsTradeOrderParams, 'partner' | 'validate' | 'sender'>;
type PortalsTradeOrderResponse = {
    context: {
        orderId: string;
        inputToken: string;
        inputAmount: string;
        inputAmountUsd: number;
        outputToken: string;
        outputAmount: string;
        outputAmountUsd: number;
        minOutputAmount: string;
        minOutputAmountUsd: number;
        slippageTolerancePercentage: number;
        target: string;
        partner: string;
        sender: string;
        recipient: string;
        value: string;
        route: string[];
        routeHash: string;
        steps: string[];
        gasLimit?: string;
        feeToken?: string;
        feeAmount?: string;
        feeAmountUsd?: number;
    };
    tx?: {
        to: Address;
        from: Address;
        data: string;
        value: string;
        gasLimit: string;
    };
};
type PortalsTradeOrderEstimateResponse = {
    outputAmount: string;
    minOutputAmount: string;
    outputToken: string;
    outputTokenDecimals: number;
    context: {
        slippageTolerancePercentage: number;
        inputAmount: string;
        inputAmountUsd: number;
        inputToken: string;
        outputToken: string;
        outputAmount: string;
        outputAmountUsd: number;
        minOutputAmountUsd: number;
        gasLimit: number;
        sender?: string;
    };
};
export declare class PortalsError extends Error {
    constructor(message: string);
}
export declare const fetchPortalsTradeOrder: ({ sender, inputToken, inputAmount, outputToken, slippageTolerancePercentage, autoSlippage, partner, feePercentage, validate, swapperConfig, }: PortalsTradeOrderParams) => Promise<PortalsTradeOrderResponse>;
export declare const fetchPortalsTradeEstimate: ({ inputToken, inputAmount, outputToken, slippageTolerancePercentage, swapperConfig, }: PortalsTradeOrderEstimateParams) => Promise<PortalsTradeOrderEstimateResponse>;
export {};
