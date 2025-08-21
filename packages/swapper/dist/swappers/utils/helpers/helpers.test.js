import { thorchainChainId } from '@shapeshiftoss/caip';
import { describe, expect, it } from 'vitest';
import { getTreasuryAddressFromChainId } from './helpers';
describe('getTreasuryAddressFromChainId', () => {
    it('throws for unsupported chains', () => {
        expect(() => getTreasuryAddressFromChainId(thorchainChainId)).toThrow('[getTreasuryAddressFromChainId] - Unsupported chainId');
    });
});
