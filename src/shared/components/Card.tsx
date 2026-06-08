import type { PropsWithChildren, ReactNode } from 'react';

type CardProps = PropsWithChildren<{
  title?: string;
  icon?: ReactNode;
  badge?: ReactNode;
  pad?: boolean;
  guard?: boolean;
}>;

export function Card({ title, icon, badge, children, pad = true, guard = false }: CardProps) {
  return (
    <section className={`cc-card${guard ? ' cc-card-guard' : ''}`}>
      {title ? (
        <div className="cc-card-head">
          {icon ? <span className="cc-card-ico">{icon}</span> : null}
          <h2 className="cc-card-title">{title}</h2>
          {badge}
        </div>
      ) : null}
      <div className={pad ? 'cc-card-pad' : undefined}>{children}</div>
    </section>
  );
}
