/**
 * Creates a shallow clone to allow mutation of a readonly object
 */
export const unfreeze = (obj) => {
    return { ...obj };
};
