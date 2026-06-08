export function getReadableErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error ?? '');
  const lower = message.toLowerCase();

  if (lower.includes('user rejected') || lower.includes('user denied') || lower.includes('rejected the request')) {
    return 'Transaction rejected by user';
  }

  if (lower.includes('insufficient funds')) {
    return 'Insufficient test ETH for gas';
  }

  if (
    lower.includes('chain') &&
    (lower.includes('mismatch') ||
      lower.includes('does not match the target chain') ||
      lower.includes('current chain of the wallet'))
  ) {
    return 'Wrong network selected';
  }

  if (lower.includes('fetch failed') || lower.includes('network') || lower.includes('failed to fetch')) {
    return 'RPC node is unavailable';
  }

  if (lower.includes('contract address is missing')) {
    return 'Contract address is missing';
  }

  if (lower.includes('reverted')) {
    return 'Transaction failed';
  }

  return message || 'Transaction failed';
}
