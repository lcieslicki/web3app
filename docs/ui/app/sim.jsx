// app/sim.jsx — Chain Counter interactive state machine
/* global React */
const { useState, useRef, useCallback, useEffect } = React;

const DEMO_HASH  = '0xab12c47f9e3d6a8b05f1c2e7d4906b3a8f15c2e9d7b4a06f8c1e3d5a79bdef789';
const START_VALUE = 42;

function rndHash() {
  const hex = '0123456789abcdef';
  let s = '0x';
  for (let i = 0; i < 64; i++) s += hex[Math.floor(Math.random() * 16)];
  return s;
}

const BASE = (env) => ({
  env,
  connected: false,
  networkOk: true,
  counter: START_VALUE,
  txPhase: 'idle',     // idle|prepare|approve|submitted|pending|confirmed|rejected|failed
  lastTx: null,        // { hash, block, gas, status }
  refreshing: false,
  showSuccess: false,
});

function useChainCounter(initialEnv) {
  const [st, setSt] = useState(() => BASE(initialEnv));
  const [bump, setBump] = useState(false);
  const timers = useRef([]);
  const patch = useCallback((p) => setSt((s) => ({ ...s, ...(typeof p === 'function' ? p(s) : p) })), []);
  const after = useCallback((ms, fn) => { const id = setTimeout(fn, ms); timers.current.push(id); return id; }, []);
  const clearAll = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; }, []);

  // keep env in sync with tweak changes without wiping connection
  const setEnv = useCallback((env) => patch({ env }), [patch]);

  const onConnect = useCallback(() => {
    clearAll();
    patch({ connected: true, networkOk: true, txPhase: 'idle' });
  }, [patch, clearAll]);

  const onDisconnect = useCallback(() => {
    clearAll();
    setSt(BASE(st.env));
  }, [clearAll, st.env]);

  const onSwitch = useCallback(() => patch({ networkOk: true }), [patch]);

  const onRefresh = useCallback(() => {
    patch({ refreshing: true });
    after(800, () => patch({ refreshing: false }));
  }, [patch, after]);

  const onIncrement = useCallback(() => {
    clearAll();
    patch({ txPhase: 'prepare', showSuccess: false });
    after(550, () => patch({ txPhase: 'approve' }));   // popup appears
  }, [patch, after, clearAll]);

  const onReject = useCallback(() => {
    clearAll();
    patch({ txPhase: 'rejected' });
  }, [patch, clearAll]);

  const onConfirm = useCallback(() => {
    clearAll();
    const hash = rndHash();
    patch({ txPhase: 'submitted', lastTx: { hash, block: null, gas: null, status: 'Pending' } });
    after(750, () => patch({ txPhase: 'pending' }));
    after(2400, () => {
      setSt((s) => ({
        ...s,
        txPhase: 'confirmed',
        counter: s.counter + 1,
        showSuccess: true,
        lastTx: { hash: s.lastTx ? s.lastTx.hash : hash, block: 8123456, gas: 43217, status: 'Confirmed' },
      }));
      setBump(true);
      after(650, () => setBump(false));
    });
    after(6500, () => patch((s) => (s.txPhase === 'confirmed' ? { txPhase: 'idle', showSuccess: false } : {})));
  }, [patch, after, clearAll]);

  // jump straight to a named scenario (for the prototype scenario bar + states screen)
  const setScenario = useCallback((name) => {
    clearAll();
    const env = st.env;
    const snaps = {
      disconnected: { ...BASE(env) },
      connected:    { ...BASE(env), connected: true, networkOk: true },
      wrong:        { ...BASE(env), connected: true, networkOk: false },
      pending:      { ...BASE(env), connected: true, networkOk: true, txPhase: 'pending',
                      lastTx: { hash: DEMO_HASH, block: null, gas: null, status: 'Pending' } },
      confirmed:    { ...BASE(env), connected: true, networkOk: true, txPhase: 'confirmed', counter: START_VALUE + 1, showSuccess: true,
                      lastTx: { hash: DEMO_HASH, block: 8123456, gas: 43217, status: 'Confirmed' } },
      rejected:     { ...BASE(env), connected: true, networkOk: true, txPhase: 'rejected' },
    };
    setSt(snaps[name] || snaps.disconnected);
  }, [clearAll, st.env]);

  useEffect(() => () => clearAll(), [clearAll]);

  const h = { onConnect, onDisconnect, onSwitch, onRefresh, onIncrement, onConfirm, onReject };
  return { st, h, bump, setScenario, setEnv };
}

// Build a static state snapshot (no timers) — used by the states-overview screen.
function scenarioState(name, env) {
  const b = BASE(env);
  const map = {
    disconnected: b,
    connected:    { ...b, connected: true, networkOk: true },
    wrong:        { ...b, connected: true, networkOk: false },
    pending:      { ...b, connected: true, networkOk: true, txPhase: 'pending',
                    lastTx: { hash: DEMO_HASH, block: null, gas: null, status: 'Pending' } },
    confirmed:    { ...b, connected: true, networkOk: true, txPhase: 'confirmed', counter: START_VALUE + 1, showSuccess: true,
                    lastTx: { hash: DEMO_HASH, block: 8123456, gas: 43217, status: 'Confirmed' } },
    rejected:     { ...b, connected: true, networkOk: true, txPhase: 'rejected' },
  };
  return map[name] || b;
}

Object.assign(window, { useChainCounter, scenarioState, DEMO_HASH });
