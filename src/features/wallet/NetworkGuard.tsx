import { AlertTriangle, Network } from 'lucide-react';
import { anvilLocal } from '../../blockchain/chains';
import { Badge } from '../../shared/components/Badge';
import { Button } from '../../shared/components/Button';
import { Card } from '../../shared/components/Card';
import { KV } from '../../shared/components/KV';

type NetworkGuardProps = {
  isConnected: boolean;
  networkOk: boolean;
  currentChainId?: number;
  canSwitch: boolean;
  onSwitch: () => void;
};

export function NetworkGuard({ isConnected, networkOk, currentChainId, canSwitch, onSwitch }: NetworkGuardProps) {
  if (!isConnected || networkOk) return null;

  return (
    <Card guard icon={<AlertTriangle size={16} />} title="Wrong network" badge={<Badge tone="warn" pulse>Action required</Badge>}>
      <p className="cc-muted">
        This Counter contract is deployed on Anvil Local. Switch your wallet before reading or sending transactions.
      </p>
      <div className="cc-kv cc-card-actions">
        <KV label="Expected chain">{anvilLocal.name}</KV>
        <KV label="Expected chain ID"><span className="cc-mono">{anvilLocal.id}</span></KV>
        <KV label="Current chain ID"><span className="cc-mono cc-danger">{currentChainId ?? 'Unknown'}</span></KV>
      </div>
      <Button variant="warn" block icon={<Network size={16} />} onClick={onSwitch} disabled={!canSwitch}>
        Switch to {anvilLocal.name}
      </Button>
    </Card>
  );
}
