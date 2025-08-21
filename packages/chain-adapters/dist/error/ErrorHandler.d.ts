import type { InterpolationOptions } from 'node-polyglot';
type ErrorMetadata = {
    translation: string;
    options?: InterpolationOptions;
};
export declare class ChainAdapterError extends Error {
    metadata: ErrorMetadata;
    constructor(error: unknown, metadata: ErrorMetadata);
}
export declare const ErrorHandler: (err: unknown, metadata?: ErrorMetadata) => Promise<never>;
export {};
