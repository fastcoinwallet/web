import type { AxiosInstance } from 'axios';
import type { RetryConfig } from 'retry-axios';
import type { MonadicSwapperAxiosService } from '../../../types';
type AxiosInstanceHoF = (instance: AxiosInstance, options?: Omit<RetryConfig, 'instance'>) => AxiosInstance;
export declare const zrxServiceFactory: ({ baseUrl, wrapper, }: {
    baseUrl: string;
    wrapper?: AxiosInstanceHoF | undefined;
}) => MonadicSwapperAxiosService;
export {};
