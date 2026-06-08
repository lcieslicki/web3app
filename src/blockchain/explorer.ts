import type { Hash } from 'viem';

export function getTransactionExplorerUrl(chainId: number, hash: Hash | undefined): string | null {
  if (!hash) return null;

  if (chainId === 11155111) {
    return `https://sepolia.etherscan.io/tx/${hash}`;
  }

  return null;
}
