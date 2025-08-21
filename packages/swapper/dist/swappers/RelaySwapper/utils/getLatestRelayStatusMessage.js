import { RelayStatusMessage } from '../constant';
export const getLatestRelayStatusMessage = (status) => {
    const { status: statusValue } = status;
    switch (true) {
        case statusValue === 'waiting':
            return RelayStatusMessage.WaitingForDeposit;
        case statusValue === 'delayed':
            return RelayStatusMessage.Retrying;
        case statusValue === 'pending':
            return RelayStatusMessage.DepositDetected;
        case statusValue === 'success':
            return RelayStatusMessage.SwapComplete;
        case statusValue === 'failed':
            return RelayStatusMessage.SwapFailed;
        default:
            return 'Unknown status';
    }
};
