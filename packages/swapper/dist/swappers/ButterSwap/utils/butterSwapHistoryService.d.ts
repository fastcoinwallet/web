import type { AxiosRequestConfig } from 'axios';
export declare const butterHistoryService: {
    get: <T = any>(url: string, config?: AxiosRequestConfig<any> | undefined) => Promise<import("@sniptt/monads").Result<import("axios").AxiosResponse<T, any>, import("../../..").SwapErrorRight>>;
    post: <T_1 = any>(url: string, data: any, config?: AxiosRequestConfig<any> | undefined) => Promise<import("@sniptt/monads").Result<import("axios").AxiosResponse<T_1, any>, import("../../..").SwapErrorRight>>;
    delete: <T_2 = any>(url: string, data: any, config?: AxiosRequestConfig<any> | undefined) => Promise<import("@sniptt/monads").Result<import("axios").AxiosResponse<T_2, any>, import("../../..").SwapErrorRight>>;
};
