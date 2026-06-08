// app/cards.jsx — Chain Counter cards, header, stepper, MetaMask popup
/* global React, Btn, Badge, Copyable, Alert, Skeleton, Card, KV, CCIcon */
const I2 = window.CCIcon;

/* ---------- chain / contract config ---------- */
const CHAINS = {
  anvil:   { name: 'Anvil Local',     id: 31337,    balance: '9999.9941', explorer: null,                badge: 'Local Anvil' },
  sepolia: { name: 'Sepolia Testnet', id: 11155111, balance: '3.2841',    explorer: 'sepolia.etherscan.io', badge: 'Sepolia Testnet' },
};
const WALLET_ADDR   = '0x7a2c4F9b6d3E8a1c0B5f72d9E4a8C16b3d2e91f4';
const WALLET_SHORT  = '0x7a2c…91f4';
const CONTRACT_ADDR = '0x5FbDB2315678afecb367f032d93F642f64180aa3';
const CONTRACT_SHORT= '0x5FbD…0aa3';

/* ---------- lifecycle steps ---------- */
const STEPS = [
  { label: 'Prepare transaction',   sub: 'build calldata' },
  { label: 'Approve in MetaMask',   sub: 'sign locally' },
  { label: 'Submit to RPC',         sub: 'eth_sendTx' },
  { label: 'Pending in mempool',    sub: 'broadcast' },
  { label: 'Confirmed in block',    sub: '1 confirmation' },
  { label: 'Refresh contract state',sub: 'read count()' },
];
const PHASE_PROGRESS = {
  idle:      { active: -1, done: -1 },
  prepare:   { active: 0,  done: -1 },
  approve:   { active: 1,  done: 0 },
  submitted: { active: 2,  done: 1 },
  pending:   { active: 3,  done: 2 },
  confirmed: { active: -1, done: 5 },
  rejected:  { active: -1, done: 0, fail: 1 },
  failed:    { active: -1, done: 2, fail: 3 },
};
function stepStatus(i, phase) {
  const p = PHASE_PROGRESS[phase] || PHASE_PROGRESS.idle;
  if (p.fail === i) return 'is-fail';
  if (i <= p.done) return 'is-done';
  if (i === p.active) return 'is-active';
  return '';
}

/* ============================================================ Header */
function AppHeader({ env, compact }) {
  const c = CHAINS[env];
  return (
    <header className="cc-header" style={compact ? { paddingBottom: 0, marginBottom: 0, border: 'none' } : null}>
      <div className="cc-brand">
        <div className="cc-logo"><I2.cube size={22} /></div>
        <div>
          <h1 className="cc-title">Chain Counter</h1>
          {!compact && <p className="cc-sub">A minimal React dApp for learning wallet connections, RPC calls, and on-chain transactions.</p>}
        </div>
      </div>
      {!compact && (
        <div className="cc-header-right">
          <EnvironmentBadge env={env} />
        </div>
      )}
    </header>
  );
}

function EnvironmentBadge({ env }) {
  const c = CHAINS[env];
  return (
    <span className={`cc-env ${env === 'anvil' ? 'is-anvil' : 'is-sepolia'}`}>
      <span className="dot" />
      {c.badge}
      <span className="cc-mono">· {c.id}</span>
    </span>
  );
}

/* ============================================================ Wallet */
function WalletCard({ st, onConnect, onDisconnect }) {
  const c = CHAINS[st.env];
  if (!st.connected) {
    return (
      <Card icon={<I2.wallet size={16} />} title="Wallet"
            badge={<Badge tone="neutral">Not connected</Badge>}>
        <p style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 16, lineHeight: 1.55 }}>
          Connect a test MetaMask wallet to read the Counter contract and send transactions.
        </p>
        <Btn variant="primary" block icon={<I2.wallet size={17} />} onClick={onConnect}>
          Connect MetaMask
        </Btn>
      </Card>
    );
  }
  return (
    <Card icon={<I2.wallet size={16} />} title="Wallet"
          badge={st.networkOk
            ? <Badge tone="ok">Connected</Badge>
            : <Badge tone="warn">Wrong network</Badge>}>
      <div className="cc-kv">
        <KV k="Address"><Copyable value={WALLET_ADDR} display={WALLET_SHORT} /></KV>
        <KV k="Network">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <span className="cc-badge is-accent" style={{ height: 22 }}>
              <span className="dot" />{st.networkOk ? c.name : 'Sepolia Testnet'}
            </span>
          </span>
        </KV>
        <KV k="Chain ID"><span className="cc-mono">{st.networkOk ? c.id : 11155111}</span></KV>
        <KV k="Balance"><span className="cc-mono">{st.networkOk ? c.balance : '3.2841'} ETH</span></KV>
      </div>
      <div style={{ marginTop: 14 }}>
        <Btn variant="ghost" block icon={<I2.power size={16} />} onClick={onDisconnect}>Disconnect</Btn>
      </div>
    </Card>
  );
}

/* ============================================================ Network guard */
function NetworkGuard({ st, onSwitch }) {
  if (!st.connected || st.networkOk) return null;
  const c = CHAINS[st.env];
  return (
    <Card guard icon={<I2.alert size={16} />} title="Wrong network"
          badge={<Badge tone="warn" pulse>Action required</Badge>}>
      <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.55, marginBottom: 14 }}>
        This contract is deployed on <strong style={{ color: 'var(--text)' }}>{c.name}</strong>.
        Switch your wallet network to read state and send transactions.
      </p>
      <div className="cc-kv" style={{ marginBottom: 14 }}>
        <KV k="Expected chain"><span style={{ color: 'var(--ok)' }}>{c.name}</span></KV>
        <KV k="Expected chain ID"><span className="cc-mono">{c.id}</span></KV>
        <KV k="Current chain"><span style={{ color: 'var(--err)' }}>Sepolia Testnet · 11155111</span></KV>
      </div>
      <Btn variant="warn" block icon={<I2.network size={16} />} onClick={onSwitch}>
        Switch to {c.name}
      </Btn>
    </Card>
  );
}

/* ============================================================ Counter (hero) */
function CounterCard({ st, onIncrement, onRefresh, bump }) {
  const disabled = !st.connected || !st.networkOk;
  const busy = ['prepare', 'approve', 'submitted', 'pending'].includes(st.txPhase);
  const labelMap = {
    prepare:   'Preparing transaction…',
    approve:   'Confirm in MetaMask…',
    submitted: 'Transaction submitted',
    pending:   'Waiting for confirmation…',
    confirmed: 'Counter updated',
  };
  const showConfirmed = st.txPhase === 'confirmed';
  const label = labelMap[st.txPhase] || 'Increment counter';
  const icon = showConfirmed ? <I2.check size={18} /> : (busy ? null : <I2.plus size={18} />);

  let helper = 'This value is read directly from the smart contract.';
  if (!st.connected) helper = 'Connect a wallet to read and update the on-chain value.';
  else if (!st.networkOk) helper = 'Switch to the expected network to interact with the contract.';

  return (
    <Card pad={false}>
      <div className="cc-counter">
        <div className="cc-counter-label">Current on-chain value</div>
        {disabled && !st.connected
          ? <div style={{ display: 'grid', placeItems: 'center', height: 124, margin: '10px 0 6px' }}>
              <Skeleton w={150} h={70} r={16} />
            </div>
          : <div className={`cc-counter-num${bump ? ' bump' : ''}`}>{st.counter}</div>}
        <p className="cc-counter-help">{helper}</p>
        <div className="cc-counter-actions">
          <Btn variant="primary" size="lg" block loading={busy} disabled={disabled || busy}
               icon={icon} onClick={onIncrement}
               style={showConfirmed ? { background: 'linear-gradient(180deg, color-mix(in oklab,var(--ok) 88%,white), var(--ok))', color: '#06231a', boxShadow: '0 8px 22px -10px var(--ok)' } : null}>
            {label}
          </Btn>
          <Btn variant="ghost" size="lg" disabled={disabled || busy} onClick={onRefresh}
               icon={<I2.refresh size={17} style={st.refreshing ? { animation: 'cc-rot .7s linear infinite' } : null} />}
               aria-label="Refresh value" style={{ width: 56, padding: 0, flex: 'none' }} />
        </div>
      </div>
    </Card>
  );
}

/* ============================================================ Stepper */
function TransactionStepper({ st, vertical }) {
  return (
    <Card icon={<I2.bolt size={16} />} title="Transaction lifecycle"
          badge={<Badge tone={st.txPhase === 'confirmed' ? 'ok' : st.txPhase === 'rejected' || st.txPhase === 'failed' ? 'err' : ['prepare','approve','submitted','pending'].includes(st.txPhase) ? 'accent' : 'neutral'}
                        pulse={['prepare','approve','submitted','pending'].includes(st.txPhase)}>
            {st.txPhase === 'idle' ? 'Idle' : st.txPhase === 'confirmed' ? 'Complete' : st.txPhase === 'rejected' ? 'Rejected' : st.txPhase === 'failed' ? 'Failed' : 'In progress'}
          </Badge>}>
      <div className={`cc-steps${vertical ? ' is-vert' : ''}`}>
        {STEPS.map((s, i) => {
          const cls = stepStatus(i, st.txPhase);
          const done = cls === 'is-done';
          const fail = cls === 'is-fail';
          return (
            <div className={`cc-step ${cls}`} key={i}>
              <div className="cc-step-top">
                <div className="cc-step-dot">
                  {done ? <I2.check size={15} /> : fail ? <I2.x size={14} /> : <span style={{ fontSize: 11, fontFamily: 'var(--mono)' }}>{i + 1}</span>}
                </div>
                <div className="cc-step-line" />
              </div>
              <div className="cc-step-body">
                <div className="cc-step-label">{s.label}</div>
                <div className="cc-step-sub">{s.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/* ============================================================ Last transaction */
function LastTransactionCard({ st }) {
  const c = CHAINS[st.env];
  const tx = st.lastTx;
  const toneMap = { Confirmed: 'ok', Pending: 'warn', Failed: 'err', Rejected: 'err' };
  return (
    <Card icon={<I2.doc size={16} />} title="Last transaction"
          badge={tx ? <Badge tone={toneMap[tx.status]} pulse={tx.status === 'Pending'}>{tx.status}</Badge> : <Badge tone="neutral">None yet</Badge>}>
      {!tx ? (
        <p style={{ fontSize: 13, color: 'var(--text-3)' }}>No transactions sent in this session.</p>
      ) : (
        <>
          <div className="cc-kv">
            <KV k="Hash"><Copyable value={tx.hash} display={tx.hash.slice(0, 8) + '…' + tx.hash.slice(-6)} /></KV>
            <KV k="Block">{tx.block ? <span className="cc-mono">#{tx.block.toLocaleString()}</span> : <Skeleton w={70} h={13} />}</KV>
            <KV k="Gas used">{tx.gas ? <span className="cc-mono">{tx.gas.toLocaleString()}</span> : <Skeleton w={56} h={13} />}</KV>
          </div>
          <div style={{ marginTop: 14 }}>
            {c.explorer ? (
              <Btn variant="ghost" block icon={<I2.link size={16} />} disabled={tx.status === 'Pending'}>
                Open in explorer
              </Btn>
            ) : (
              <div style={{ display: 'flex', gap: 9, alignItems: 'center', fontSize: 12, color: 'var(--text-3)',
                            padding: '11px 13px', borderRadius: 'var(--r-md)', border: '1px dashed var(--border-strong)', background: 'var(--inset)' }}>
                <I2.link size={15} /> Explorer is unavailable in local mode.
              </div>
            )}
          </div>
        </>
      )}
    </Card>
  );
}

/* ============================================================ Contract info */
function ContractInfoCard({ st }) {
  const c = CHAINS[st.env];
  return (
    <Card icon={<I2.doc size={16} />} title="Smart contract"
          badge={<Badge tone="ok">ABI loaded</Badge>}>
      <div className="cc-kv">
        <KV k="Contract"><span className="cc-mono">Counter</span></KV>
        <KV k="Address"><Copyable value={CONTRACT_ADDR} display={CONTRACT_SHORT} /></KV>
        <KV k="Network">{c.name}</KV>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
        <span className="cc-fn read"><span className="tag">read</span>count()</span>
        <span className="cc-fn write"><span className="tag">write</span>increment()</span>
      </div>
    </Card>
  );
}

/* ============================================================ Learning notes */
function LearningNotesCard() {
  const notes = [
    ['R', 'Read calls are free', 'Reading count() queries a node directly — no gas, no wallet popup, instant.'],
    ['W', 'Writes cost gas', 'increment() changes state, so it needs wallet confirmation and a gas fee.'],
    ['⏳', 'State updates on confirmation', 'The counter only changes after the transaction is mined into a block.'],
    ['∞', 'History is immutable', 'New transactions append to the chain — they never rewrite past blocks.'],
  ];
  return (
    <Card icon={<I2.book size={16} />} title="Learning notes">
      <div className="cc-notes">
        {notes.map((n, i) => (
          <div className="cc-note" key={i}>
            <div className="cc-note-mark">{n[0]}</div>
            <div>
              <div className="cc-note-t">{n[1]}</div>
              <div className="cc-note-d">{n[2]}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ============================================================ MetaMask popup */
function MetaMaskPopup({ st, onConfirm, onReject, sheet }) {
  if (st.txPhase !== 'approve') return null;
  const c = CHAINS[st.env];
  return (
    <div className="cc-mm-scrim" style={{ placeItems: sheet ? 'end center' : 'start center', paddingTop: sheet ? 0 : 18 }} onClick={onReject}>
      <div className="cc-mm" style={sheet ? { width: '100%', borderRadius: '20px 20px 0 0', marginBottom: 0 } : { marginTop: 10 }}
           onClick={(e) => e.stopPropagation()}>
        <div className="cc-mm-head">
          <div className="cc-mm-fox">🦊</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>MetaMask</div>
            <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{c.name}</div>
          </div>
          <Badge tone="accent">Account 1</Badge>
        </div>
        <div className="cc-mm-body">
          <div style={{ fontSize: 13, fontWeight: 600 }}>Confirm this transaction</div>
          <div className="cc-mm-row"><span className="k">Interacting with</span><span className="v">{CONTRACT_SHORT}</span></div>
          <div className="cc-mm-row"><span className="k">Function</span><span className="v" style={{ color: 'var(--accent-text)' }}>increment()</span></div>
          <div className="cc-mm-row"><span className="k">Value</span><span className="v">0 ETH</span></div>
          <div style={{ height: 1, background: 'var(--border-faint)' }} />
          <div className="cc-mm-row"><span className="k">Estimated gas</span><span className="v">0.00021 ETH</span></div>
        </div>
        <div className="cc-mm-foot">
          <Btn variant="ghost" block onClick={onReject}>Reject</Btn>
          <Btn variant="primary" block onClick={onConfirm}>Confirm</Btn>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  CHAINS, WALLET_ADDR, CONTRACT_ADDR, STEPS,
  AppHeader, EnvironmentBadge, WalletCard, NetworkGuard, CounterCard,
  TransactionStepper, LastTransactionCard, ContractInfoCard, LearningNotesCard, MetaMaskPopup,
});
