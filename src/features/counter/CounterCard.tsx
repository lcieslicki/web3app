import { Plus, RefreshCw } from 'lucide-react';
import { Button } from '../../shared/components/Button';
import { Card } from '../../shared/components/Card';
import { LoadingSkeleton } from '../../shared/components/LoadingSkeleton';
import type { TransactionPhase } from '../../shared/utils/transactionLifecycle';
import { isTransactionBusy } from '../../shared/utils/transactionLifecycle';

type CounterCardProps = {
  count?: bigint;
  isLoading: boolean;
  isRefreshing: boolean;
  disabledReason?: string;
  phase: TransactionPhase;
  onIncrement: () => void;
  onRefresh: () => void;
};

const labelByPhase: Partial<Record<TransactionPhase, string>> = {
  preparing: 'Preparing transaction',
  waiting_for_wallet: 'Confirm in MetaMask',
  submitted: 'Transaction submitted',
  confirming: 'Waiting for confirmation',
  confirmed: 'Counter updated'
};

export function CounterCard({ count, isLoading, isRefreshing, disabledReason, phase, onIncrement, onRefresh }: CounterCardProps) {
  const busy = isTransactionBusy(phase);
  const label = labelByPhase[phase] ?? 'Increment counter';

  return (
    <Card pad={false}>
      <div className="cc-counter">
        <div className="cc-counter-label">Current on-chain value</div>
        <div className="cc-counter-num">{isLoading ? <LoadingSkeleton width={150} height={72} /> : count?.toString() ?? '-'}</div>
        <p className="cc-counter-help">{disabledReason ?? 'This value is read directly from the Counter smart contract.'}</p>
        <div className="cc-counter-actions">
          <Button variant="primary" size="lg" block loading={busy} disabled={Boolean(disabledReason) || busy} icon={<Plus size={18} />} onClick={onIncrement}>
            {label}
          </Button>
          <Button
            variant="ghost"
            size="lg"
            disabled={isRefreshing || busy}
            icon={<RefreshCw size={17} className={isRefreshing ? 'cc-rotating' : ''} />}
            onClick={onRefresh}
            title="Refresh counter value"
          />
        </div>
      </div>
    </Card>
  );
}
