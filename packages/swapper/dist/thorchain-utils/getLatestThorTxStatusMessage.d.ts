import type { ThorNodeStatusResponseSuccess } from './types';
export declare const getLatestThorTxStatusMessage: (response: ThorNodeStatusResponseSuccess, hasOutboundTx: boolean) => string | undefined;
