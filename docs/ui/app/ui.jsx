// app/ui.jsx — Chain Counter primitives: icons, buttons, badges, copy fields, alerts, skeletons
/* global React */
const { useState, useRef, useEffect } = React;

/* ---------- icons (simple line glyphs, 1.6 stroke) ---------- */
const I = {};
const mk = (paths, vb = 24) => ({ size = 16, style } = {}) => (
  <svg width={size} height={size} viewBox={`0 0 ${vb} ${vb}`} fill="none"
       stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={style}>
    {paths}
  </svg>
);
I.wallet  = mk(<><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 9h18"/><circle cx="16.5" cy="13" r="1.3" fill="currentColor" stroke="none"/></>);
I.link    = mk(<><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 1 0-5.66-5.66l-1.5 1.5"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 1 0 5.66 5.66l1.5-1.5"/></>);
I.copy    = mk(<><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M15 9V5.5A2.5 2.5 0 0 0 12.5 3H6a3 3 0 0 0-3 3v6.5A2.5 2.5 0 0 0 5.5 15H9"/></>);
I.check   = mk(<path d="M5 13l4 4L19 7"/>);
I.refresh = mk(<><path d="M3.5 8a8 8 0 0 1 14-2.5L21 8"/><path d="M21 4v4h-4"/><path d="M20.5 16a8 8 0 0 1-14 2.5L3 16"/><path d="M3 20v-4h4"/></>);
I.plus    = mk(<><path d="M12 5v14"/><path d="M5 12h14"/></>);
I.alert   = mk(<><path d="M12 9v4.5"/><path d="M12 17h.01"/><path d="M10.3 4.3 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z"/></>);
I.x       = mk(<><path d="M6 6l12 12"/><path d="M18 6 6 18"/></>);
I.cube    = mk(<><path d="M12 2.5 21 7v10l-9 4.5L3 17V7l9-4.5Z"/><path d="M3 7l9 4.5L21 7"/><path d="M12 11.5V21.5"/></>);
I.doc     = mk(<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></>);
I.bolt    = mk(<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/>);
I.book    = mk(<><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 18.5h16"/></>);
I.network = mk(<><circle cx="12" cy="6" r="2.5"/><circle cx="5.5" cy="18" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M11 8 7 15.5M13 8l4 7.5M8 18h8"/></>);
I.shield  = mk(<><path d="M12 3 5 6v6c0 4 3 6.5 7 8 4-1.5 7-4 7-8V6l-7-3Z"/><path d="M9.5 12l1.8 1.8 3.5-3.6"/></>);
I.power   = mk(<><path d="M12 3v8"/><path d="M6.5 7a8 8 0 1 0 11 0"/></>);
I.search  = mk(<><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></>);
I.chevron = mk(<path d="m9 6 6 6-6 6"/>);
window.CCIcon = I;

/* ---------- Button ---------- */
function Btn({ variant = 'primary', size, block, icon, loading, children, ...rest }) {
  const cls = ['cc-btn', `cc-btn-${variant}`];
  if (size === 'lg') cls.push('cc-btn-lg');
  if (block) cls.push('cc-btn-block');
  return (
    <button className={cls.join(' ')} {...rest}>
      {loading ? <span className="cc-spin" /> : icon}
      {children}
    </button>
  );
}

/* ---------- Badge ---------- */
function Badge({ tone = 'neutral', pulse, children }) {
  const map = { ok: 'is-ok', warn: 'is-warn', err: 'is-err', accent: 'is-accent', neutral: '' };
  return (
    <span className={`cc-badge ${map[tone] || ''}`}>
      <span className={`dot${pulse ? ' pulse' : ''}`} />
      {children}
    </span>
  );
}

/* ---------- Copyable mono value ---------- */
function Copyable({ value, display, mono = true }) {
  const [done, setDone] = useState(false);
  const copy = () => {
    const t = String(value);
    if (navigator.clipboard) navigator.clipboard.writeText(t).catch(() => {});
    setDone(true); setTimeout(() => setDone(false), 1400);
  };
  return (
    <span className="cc-copy" title={value}>
      <span className={mono ? 'cc-mono' : ''}>{display || value}</span>
      <button className={`cc-copy-btn${done ? ' copied' : ''}`} onClick={copy}
              aria-label={done ? 'Copied' : 'Copy'}>
        {done ? <I.check size={14} /> : <I.copy size={14} />}
      </button>
    </span>
  );
}

/* ---------- Alert ---------- */
function Alert({ tone = 'err', title, children, actions }) {
  const ico = tone === 'ok' ? <I.check size={17} /> : tone === 'warn' ? <I.alert size={17} /> : <I.alert size={17} />;
  return (
    <div className={`cc-alert is-${tone}`} role="alert">
      <span className="cc-alert-ico">{ico}</span>
      <div style={{ flex: 1 }}>
        {title && <div className="cc-alert-title">{title}</div>}
        {children && <div className="cc-alert-body">{children}</div>}
        {actions && <div className="cc-alert-act">{actions}</div>}
      </div>
    </div>
  );
}

/* ---------- Skeleton ---------- */
function Skeleton({ w = '100%', h = 14, r = 8, style }) {
  return <div className="cc-skel" style={{ width: w, height: h, borderRadius: r, ...style }} />;
}

/* ---------- Card scaffold ---------- */
function Card({ icon, title, badge, children, guard, pad = true, style }) {
  return (
    <section className={`cc-card${guard ? ' cc-guard' : ''}`} style={style}>
      {title && (
        <div className="cc-card-head">
          {icon && <span className="cc-card-ico">{icon}</span>}
          <span className="cc-card-title">{title}</span>
          {badge}
        </div>
      )}
      {pad ? <div className="cc-card-pad">{children}</div> : children}
    </section>
  );
}

/* ---------- key/value row ---------- */
function KV({ k, children }) {
  return (
    <div className="cc-kv-row">
      <span className="cc-kv-k">{k}</span>
      <span className="cc-kv-v">{children}</span>
    </div>
  );
}

Object.assign(window, { Btn, Badge, Copyable, Alert, Skeleton, Card, KV });
