/**
 * Creates a shallow clone to allow mutation of a readonly object
 */
export declare const unfreeze: <T>(obj: Readonly<T>) => T;
