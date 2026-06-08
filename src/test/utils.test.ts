import { describe, expect, it } from 'vitest';
import { getTransactionExplorerUrl } from '../blockchain/explorer';
import { getReadableErrorMessage } from '../shared/utils/errorMessages';
import { formatAddress } from '../shared/utils/formatAddress';
import { formatHash } from '../shared/utils/formatHash';
import { getStepState } from '../shared/utils/transactionLifecycle';

describe('format helpers', () => {
  it('shortens addresses', () => {
    expect(formatAddress('0x1234567890abcdef')).toBe('0x1234...cdef');
  });

  it('shortens hashes', () => {
    expect(formatHash('0x1234567890abcdef1234567890abcdef')).toBe('0x12345678...90abcdef');
  });
});

describe('explorer helper', () => {
  it('returns no explorer link for local Anvil', () => {
    expect(getTransactionExplorerUrl(31337, '0x1234' as `0x${string}`)).toBeNull();
  });
});

describe('transaction lifecycle', () => {
  it('maps confirmed phase to completed final step', () => {
    expect(getStepState(5, 'confirmed')).toBe('completed');
  });

  it('marks wallet confirmation as failed when rejected', () => {
    expect(getStepState(1, 'rejected')).toBe('failed');
  });
});

describe('error mapping', () => {
  it('maps wallet rejection errors', () => {
    expect(getReadableErrorMessage(new Error('User rejected the request.'))).toBe('Transaction rejected by user');
  });

  it('maps insufficient funds errors', () => {
    expect(getReadableErrorMessage(new Error('insufficient funds for gas * price + value'))).toBe('Insufficient test ETH for gas');
  });

  it('maps viem chain mismatch errors', () => {
    expect(
      getReadableErrorMessage(
        new Error('The current chain of the wallet (id: 1) does not match the target chain for the transaction (id: 31337).')
      )
    ).toBe('Wrong network selected');
  });
});
