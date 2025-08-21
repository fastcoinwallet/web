export declare const createThrottle: ({ capacity, costPerReq, drainPerInterval, intervalMs, }: {
    capacity: number;
    costPerReq: number;
    drainPerInterval: number;
    intervalMs: number;
}) => {
    throttle: () => Promise<void>;
    clear: () => void;
};
