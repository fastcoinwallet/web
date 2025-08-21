import { addressNListToBIP32, bip32ToAddressNList } from '@shapeshiftoss/hdwallet-core';
export const toRootDerivationPath = (bip44Params) => {
    const { purpose, coinType, accountNumber } = bip44Params;
    if (typeof purpose === 'undefined')
        throw new Error('purpose is required');
    if (typeof coinType === 'undefined')
        throw new Error('coinType is required');
    if (typeof accountNumber === 'undefined')
        throw new Error('accountNumber is required');
    return `m/${purpose}'/${coinType}'/${accountNumber}'`;
};
export const toPath = (bip44Params) => {
    const { isChange, addressIndex } = bip44Params;
    let path = toRootDerivationPath(bip44Params);
    if (isChange !== undefined) {
        path = path.concat(`/${Number(isChange)}`);
        if (addressIndex !== undefined)
            path = path.concat(`/${addressIndex}`);
    }
    return path;
};
export const fromPath = (path) => {
    const parts = path.split('/').slice(1); // discard the m/
    if (parts.length < 3 || parts.length > 5) {
        throw new Error(`path has ${parts.length} parts, expected 3 to 5`);
    }
    const [purpose, coinType, accountNumber, change, addressIndex] = parts.map(part => Number(part.replace("'", '')));
    const isChange = change !== undefined ? Boolean(change) : undefined;
    return { purpose, coinType, accountNumber, isChange, addressIndex };
};
export const toAddressNList = (bip44Params) => {
    return bip32ToAddressNList(toPath(bip44Params));
};
export const fromAddressNList = (addressNList) => {
    return fromPath(addressNListToBIP32(addressNList));
};
