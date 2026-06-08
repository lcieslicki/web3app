import type { PropsWithChildren, ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';

type AlertProps = PropsWithChildren<{
  tone?: 'info' | 'ok' | 'err' | 'warn';
  title: string;
  actions?: ReactNode;
}>;

export function Alert({ tone = 'info', title, children, actions }: AlertProps) {
  const Icon = tone === 'ok' ? CheckCircle2 : tone === 'info' ? Info : AlertTriangle;
  return (
    <div className={`cc-alert is-${tone}`}>
      <Icon size={18} />
      <div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
      {actions ? <div className="cc-alert-actions">{actions}</div> : null}
    </div>
  );
}
