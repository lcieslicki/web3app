import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

type CopyButtonProps = {
  value: string;
  display: string;
};

export function CopyButton({ value, display }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <span className="cc-copy">
      <span>{display}</span>
      <button className={`cc-copy-btn${copied ? ' copied' : ''}`} type="button" onClick={copy} title="Copy value">
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
    </span>
  );
}
