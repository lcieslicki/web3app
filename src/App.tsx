import { Cuboid, RefreshCw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { type Hash, type TransactionReceipt } from 'viem';
import {
  useAccount,
  useBalance,
  useChainId,
  useConnect,
  useDisconnect,
  useReadContract,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract
} from 'wagmi';
import { anvilLocal } from './blockchain/chains';
import { counterAbi } from './blockchain/counterAbi';
import { getCounterAddress } from './blockchain/contracts';
import { Alert } from './shared/components/Alert';
import { Badge } from './shared/components/Badge';
import { ContractInfoCard } from './features/counter/ContractInfoCard';
import { CounterCard } from './features/counter/CounterCard';
import { LearningNotesCard } from './features/counter/LearningNotesCard';
import { TransactionStatusCard } from './features/counter/TransactionStatusCard';
import { TransactionStepper } from './features/counter/TransactionStepper';
import { NetworkGuard } from './features/wallet/NetworkGuard';
import { WalletCard } from './features/wallet/WalletCard';
import { getReadableErrorMessage } from './shared/utils/errorMessages';
import { formatBalance } from './shared/utils/formatBalance';
import type { TransactionPhase } from './shared/utils/transactionLifecycle';

function phaseMessage(phase: TransactionPhase, error?: string) {
  if (error) return error;
  if (phase === 'waiting_for_wallet') return 'MetaMask is waiting for your confirmation.';
  if (phase === 'submitted') return 'The transaction hash was submitted to the RPC node.';
  if (phase === 'confirming') return 'Anvil is mining the transaction and returning a receipt.';
  if (phase === 'confirmed') return 'The transaction was confirmed and the counter value was refreshed.';
  return undefined;
}

export default function App() {
  const counterAddress = getCounterAddress();
  const chainId = useChainId();
  const { address, isConnected, chain } = useAccount();
  const { connectors, connect, isPending: isConnecting, error: connectError } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain, isPending: isSwitching } = useSwitchChain();
  const { writeContractAsync } = useWriteContract();
  const [phase, setPhase] = useState<TransactionPhase>('idle');
  const [hash, setHash] = useState<Hash>();
  const [error, setError] = useState<string>();
  const [lastReceipt, setLastReceipt] = useState<TransactionReceipt>();

  const networkOk = chainId === anvilLocal.id;
  const canRead = Boolean(counterAddress);

  const balance = useBalance({
    address,
    chainId: anvilLocal.id,
    query: {
      enabled: Boolean(address)
    }
  });

  const counterRead = useReadContract({
    address: counterAddress,
    abi: counterAbi,
    functionName: 'count',
    chainId: anvilLocal.id,
    query: {
      enabled: canRead,
      refetchInterval: phase === 'confirming' ? 1500 : false
    }
  });

  const receipt = useWaitForTransactionReceipt({
    hash,
    chainId: anvilLocal.id,
    query: {
      enabled: Boolean(hash) && phase === 'confirming'
    }
  });

  useEffect(() => {
    if (receipt.data && phase === 'confirming') {
      setLastReceipt(receipt.data);
      setPhase('confirmed');
      void counterRead.refetch();
    }
  }, [counterRead, phase, receipt.data]);

  useEffect(() => {
    if (receipt.error) {
      setError(getReadableErrorMessage(receipt.error));
      setPhase('failed');
    }
  }, [receipt.error]);

  const disabledReason = useMemo(() => {
    if (!counterAddress) return 'Contract address is missing. Deploy the Counter contract locally first.';
    if (!isConnected) return 'Connect MetaMask to send an increment transaction.';
    if (!networkOk) return 'Switch to Anvil Local before sending transactions.';
    return undefined;
  }, [counterAddress, isConnected, networkOk]);

  async function handleIncrement() {
    setError(undefined);
    setLastReceipt(undefined);

    if (!counterAddress) {
      setError('Contract address is missing');
      setPhase('failed');
      return;
    }

    if (!isConnected) {
      setError('Connect MetaMask to send an increment transaction.');
      setPhase('failed');
      return;
    }

    if (!networkOk) {
      setError(`Wrong network selected. Current Chain ID: ${chainId ?? 'Unknown'}, expected ${anvilLocal.id}.`);
      setPhase('failed');
      return;
    }

    try {
      setPhase('preparing');
      await new Promise((resolve) => window.setTimeout(resolve, 120));
      setPhase('waiting_for_wallet');
      const nextHash = await writeContractAsync({
        address: counterAddress,
        abi: counterAbi,
        functionName: 'increment',
        chainId: anvilLocal.id
      });
      setHash(nextHash);
      setPhase('submitted');
      await new Promise((resolve) => window.setTimeout(resolve, 200));
      setPhase('confirming');
    } catch (caught) {
      const readable = getReadableErrorMessage(caught);
      setError(readable);
      setPhase(readable === 'Transaction rejected by user' ? 'rejected' : 'failed');
    }
  }

  function handleRefresh() {
    void counterRead.refetch();
  }

  const statusMessage = phaseMessage(phase, error);

  return (
    <main className="cc cc-scroll">
      <div className="cc-shell">
        <header className="cc-header">
          <div className="cc-brand">
            <div className="cc-logo"><Cuboid size={22} /></div>
            <div>
              <h1 className="cc-title">Chain Counter</h1>
              <p className="cc-sub">A minimal React dApp for learning wallet connections, RPC calls, and on-chain transactions.</p>
            </div>
          </div>
          <div className="cc-header-right">
            <span className="cc-env is-anvil">
              <span className="dot" />
              Local Anvil
              <span className="cc-mono">31337</span>
            </span>
            <Badge tone={isConnected ? (networkOk ? 'ok' : 'warn') : 'neutral'}>{isConnected ? (networkOk ? 'Ready' : 'Wrong network') : 'Disconnected'}</Badge>
          </div>
        </header>

        {!counterAddress ? (
          <Alert tone="warn" title="Contract address is missing">
            Run the local deployment script after Anvil starts. Reads and writes are disabled until src/blockchain/deployments/local.json contains an address.
          </Alert>
        ) : null}

        {statusMessage ? (
          <div className="cc-banner">
            <Alert tone={phase === 'confirmed' ? 'ok' : phase === 'failed' || phase === 'rejected' ? 'err' : 'info'} title={phase === 'confirmed' ? 'Transaction confirmed' : 'Transaction status'}>
              {statusMessage}
            </Alert>
          </div>
        ) : null}

        <div className="cc-grid">
          <div className="cc-col">
            <CounterCard
              count={counterRead.data}
              isLoading={counterRead.isLoading}
              isRefreshing={counterRead.isRefetching}
              disabledReason={disabledReason}
              phase={phase}
              onIncrement={handleIncrement}
              onRefresh={handleRefresh}
            />
            <TransactionStepper phase={phase} />
          </div>

          <div className="cc-col">
            <WalletCard
              isConnected={isConnected}
              isConnecting={isConnecting}
              address={address}
              chainName={chain?.name}
              chainId={chainId}
              balance={formatBalance(balance.data?.value)}
              connectors={connectors}
              onConnect={(connector) => connect({ connector })}
              onDisconnect={() => disconnect()}
              error={connectError ? getReadableErrorMessage(connectError) : undefined}
              networkOk={networkOk}
            />
            <NetworkGuard
              isConnected={isConnected}
              networkOk={networkOk}
              currentChainId={chainId}
              canSwitch={!isSwitching}
              onSwitch={() => switchChain({ chainId: anvilLocal.id })}
            />
            <TransactionStatusCard hash={hash} phase={phase} receipt={lastReceipt} chainId={anvilLocal.id} />
            <ContractInfoCard address={counterAddress} />
          </div>
        </div>

        <div className="cc-footer-grid">
          <LearningNotesCard />
          <section className="cc-card">
            <div className="cc-card-head">
              <RefreshCw size={16} />
              <h2 className="cc-card-title">Manual test checkpoint</h2>
            </div>
            <div className="cc-card-pad">
              <p className="cc-muted">
                Use a separate browser profile, add Anvil Local to MetaMask, import a local Anvil account, then connect and increment.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
