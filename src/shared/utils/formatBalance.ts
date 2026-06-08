import { formatEther } from 'viem';

export function formatBalance(value: bigint | undefined): string {
  if (value === undefined) return 'Not available';
  const formatted = Number(formatEther(value));
  return `${formatted.toLocaleString(undefined, {
    maximumFractionDigits: 4
  })} ETH`;
}
