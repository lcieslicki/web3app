export function formatHash(value: string | undefined): string {
  if (!value) return 'No transaction';
  if (value.length <= 18) return value;
  return `${value.slice(0, 10)}...${value.slice(-8)}`;
}
