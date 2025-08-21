// https://github.com/ChainAgnostic/CAIPs/blob/master/CAIPs/caip-2.md
import { assertIsChainId } from '../typeGuards';
export const toChainId = (args) => {
    const { chainNamespace, chainReference } = args;
    const maybeChainId = `${chainNamespace}:${chainReference}`;
    assertIsChainId(maybeChainId);
    return maybeChainId;
};
// NOTE: perf critical - benchmark any changes
export const fromChainId = (chainId) => {
    const idx = chainId.indexOf(':');
    const chainNamespace = chainId.substring(0, idx);
    const chainReference = chainId.substring(idx + 1);
    return {
        chainNamespace: chainNamespace,
        chainReference: chainReference,
    };
};
export const toCAIP2 = toChainId;
export const fromCAIP2 = fromChainId;
