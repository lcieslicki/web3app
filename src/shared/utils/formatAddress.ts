export function formatAddress(value: string | undefined, head = 6, tail = 4): string {
  if (!value) return 'Not available';
  if (value.length <= head + tail + 1) return value;
  return `${value.slice(0, head)}...${value.slice(-tail)}`;
}
