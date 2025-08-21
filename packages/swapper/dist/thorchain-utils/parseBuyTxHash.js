const EVM_CHAINS = ['ARB', 'AVAX', 'BASE', 'BSC', 'ETH'];
export const parseThorBuyTxHash = (sellTxId, latestOutTx, nativeChain) => {
    if (!latestOutTx)
        return;
    // outbound rune transactions do not have a txid as they are processed internally, use sell txid
    if (latestOutTx.chain === nativeChain)
        return sellTxId;
    const isEvmCoinAsset = EVM_CHAINS.some(chain => chain === latestOutTx.chain);
    return isEvmCoinAsset ? `0x${latestOutTx.id}` : latestOutTx.id;
};
