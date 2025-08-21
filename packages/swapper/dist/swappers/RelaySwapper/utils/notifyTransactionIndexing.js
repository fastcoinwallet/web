import { relayService } from './relayService';
export const notifyTransactionIndexing = async (params, config) => {
    return await relayService.post(`${config.VITE_RELAY_API_URL}/transactions/single`, params);
};
