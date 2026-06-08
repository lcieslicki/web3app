import type { PropsWithChildren } from 'react';

export function KV({ label, children }: PropsWithChildren<{ label: string }>) {
  return (
    <div className="cc-kv-row">
      <span className="cc-kv-k">{label}</span>
      <span className="cc-kv-v">{children}</span>
    </div>
  );
}
