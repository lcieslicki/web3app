import { Box } from 'lucide-react';
import { anvilLocal } from '../../blockchain/chains';
import { counterDeployment } from '../../blockchain/contracts';
import { Badge } from '../../shared/components/Badge';
import { Card } from '../../shared/components/Card';
import { CopyButton } from '../../shared/components/CopyButton';
import { KV } from '../../shared/components/KV';
import { formatAddress } from '../../shared/utils/formatAddress';

type ContractInfoCardProps = {
  address?: string;
};

export function ContractInfoCard({ address }: ContractInfoCardProps) {
  return (
    <Card icon={<Box size={16} />} title="Contract info" badge={<Badge tone={address ? 'ok' : 'err'}>{address ? 'Loaded' : 'Missing'}</Badge>}>
      <div className="cc-kv">
        <KV label="Name">Counter</KV>
        <KV label="Address">
          {address ? <CopyButton value={address} display={formatAddress(address)} /> : <span className="cc-danger">Deploy first</span>}
        </KV>
        <KV label="Network">{anvilLocal.name}</KV>
        <KV label="Read function"><span className="cc-mono">count()</span></KV>
        <KV label="Write function"><span className="cc-mono">increment()</span></KV>
        <KV label="ABI status">Loaded</KV>
        <KV label="Deployment tx">{counterDeployment.transactionHash ? formatAddress(counterDeployment.transactionHash, 8, 6) : 'Not deployed'}</KV>
      </div>
    </Card>
  );
}
