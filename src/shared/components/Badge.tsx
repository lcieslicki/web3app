type BadgeProps = {
  tone?: 'neutral' | 'ok' | 'warn' | 'err' | 'accent';
  pulse?: boolean;
  children: string;
};

export function Badge({ tone = 'neutral', pulse = false, children }: BadgeProps) {
  return (
    <span className={`cc-badge is-${tone}`}>
      <span className={`dot${pulse ? ' pulse' : ''}`} />
      {children}
    </span>
  );
}
