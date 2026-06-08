// app/dapp.jsx — Chain Counter dashboard assembly (pure function of state + handlers)
/* global React, Btn, Alert, AppHeader, WalletCard, NetworkGuard, CounterCard,
   TransactionStepper, LastTransactionCard, ContractInfoCard, LearningNotesCard, MetaMaskPopup */

function StatusBanner({ st, onRetry }) {
  if (st.txPhase === 'rejected') {
    return (
      <Alert tone="err" title="Transaction rejected by user"
             actions={<Btn variant="ghost" style={{ height: 32, fontSize: 12.5 }} onClick={onRetry}>Try again</Btn>}>
        You declined the signature request in MetaMask. No gas was spent and the counter is unchanged.
      </Alert>
    );
  }
  if (st.txPhase === 'failed') {
    return (
      <Alert tone="err" title="Insufficient test ETH for gas"
             actions={<Btn variant="ghost" style={{ height: 32, fontSize: 12.5 }} onClick={onRetry}>Try again</Btn>}>
        The transaction was reverted before it could be mined. Top up the wallet with test ETH and retry.
      </Alert>
    );
  }
  if (st.txPhase === 'confirmed' && st.showSuccess) {
    return (
      <Alert tone="ok" title="Transaction confirmed">
        The block was mined and the contract state was re-read. The counter now reflects the new on-chain value.
      </Alert>
    );
  }
  return null;
}

/* ---------- Desktop dashboard ---------- */
function ChainCounter({ st, h, bump, flat }) {
  const banner = <StatusBanner st={st} onRetry={h.onIncrement} />;
  return (
    <div className={flat ? 'cc' : 'cc cc-scroll'} style={flat ? { minHeight: '100%' } : null}>
      <div className="cc-shell">
        <AppHeader env={st.env} />
        {banner && <div style={{ marginBottom: 18 }}>{banner}</div>}
        <div className="cc-grid">
          <div className="cc-col">
            <CounterCard st={st} onIncrement={h.onIncrement} onRefresh={h.onRefresh} bump={bump} />
            <TransactionStepper st={st} />
          </div>
          <div className="cc-col">
            <WalletCard st={st} onConnect={h.onConnect} onDisconnect={h.onDisconnect} />
            <NetworkGuard st={st} onSwitch={h.onSwitch} />
            <LastTransactionCard st={st} />
            <ContractInfoCard st={st} />
          </div>
        </div>
        <div style={{ marginTop: 18 }}>
          <LearningNotesCard />
        </div>
      </div>
      <MetaMaskPopup st={st} onConfirm={h.onConfirm} onReject={h.onReject} />
    </div>
  );
}

/* ---------- Mobile dashboard ---------- */
function ChainCounterMobile({ st, h, bump }) {
  const banner = <StatusBanner st={st} onRetry={h.onIncrement} />;
  return (
    <div className="cc" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 48, flexShrink: 0 }} />{/* status-bar clearance */}
      <div className="cc-scroll" style={{ flex: 1, minHeight: 0 }}>
        <div className="cc-shell is-mobile" style={{ paddingTop: 2 }}>
          {/* sticky wallet strip */}
          <div className="cc-mtop">
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div className="cc-logo" style={{ width: 30, height: 30, borderRadius: 9 }}><window.CCIcon.cube size={16} /></div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Chain Counter</div>
            </div>
            {!st.connected
              ? <window.Badge tone="neutral">Disconnected</window.Badge>
              : st.networkOk
                ? <window.Badge tone="ok">0x7a2c…91f4</window.Badge>
                : <window.Badge tone="warn">Wrong network</window.Badge>}
          </div>

          <div style={{ marginBottom: 14 }}><window.EnvironmentBadge env={st.env} /></div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {banner}
            <CounterCard st={st} onIncrement={h.onIncrement} onRefresh={h.onRefresh} bump={bump} />
            <WalletCard st={st} onConnect={h.onConnect} onDisconnect={h.onDisconnect} />
            <NetworkGuard st={st} onSwitch={h.onSwitch} />
            <TransactionStepper st={st} vertical />
            <LastTransactionCard st={st} />
            <ContractInfoCard st={st} />
            <LearningNotesCard />
          </div>
        </div>
      </div>
      <MetaMaskPopup st={st} onConfirm={h.onConfirm} onReject={h.onReject} sheet />
    </div>
  );
}

Object.assign(window, { ChainCounter, ChainCounterMobile, StatusBanner });
