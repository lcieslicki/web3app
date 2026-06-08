import type { TransactionReceipt } from 'viem';
import { FileText, Link } from 'lucide-react';
import { Badge } from '../../shared/components/Badge';
import { Button } from '../../shared/components/Button';
import { Card } from '../../shared/components/Card';
import { CopyButton } from '../../shared/components/CopyButton';
import { KV } from '../../shared/components/KV';
import { getTransactionExplorerUrl } from '../../blockchain/explorer';
import { formatHash } from '../../shared/utils/formatHash';
import type { TransactionPhase } from '../../shared/utils/transactionLifecycle';

type TransactionStatusCardProps = {
  hash?: `0x${string}`;
  phase: TransactionPhase;
  receipt?: TransactionReceipt;
  chainId: number;
};

export function TransactionStatusCard({ hash, phase, receipt, chainId }: TransactionStatusCardProps) {
  const explorerUrl = getTransactionExplorerUrl(chainId, hash);
  const status = phase === 'confirmed' ? 'Confirmed' : phase === 'failed' ? 'Failed' : phase === 'rejected' ? 'Rejected' : hash ? 'Pending' : 'None yet';
  const tone = status === 'Confirmed' ? 'ok' : status === 'Pending' ? 'warn' : status === 'None yet' ? 'neutral' : 'err';

  return (
    <Card icon={<FileText size={16} />} title="Last transaction" badge={<Badge tone={tone} pulse={status === 'Pending'}>{status}</Badge>}>
      {!hash ? (
        <p className="cc-muted">No transactions sent in this session.</p>
      ) : (
        <>
          <div className="cc-kv">
            <KV label="Hash"><CopyButton value={hash} display={formatHash(hash)} /></KV>
            <KV label="Block">{receipt?.blockNumber ? <span className="cc-mono">#{receipt.blockNumber.toString()}</span> : <span className="cc-muted-small">Waiting</span>}</KV>
            <KV label="Gas used">{receipt?.gasUsed ? <span className="cc-mono">{receipt.gasUsed.toString()}</span> : <span className="cc-muted-small">Waiting</span>}</KV>
          </div>
          <div className="cc-card-actions">
            {explorerUrl ? (
              <a href={explorerUrl} target="_blank" rel="noreferrer">
                <Button variant="ghost" block icon={<Link size={16} />}>Open in explorer</Button>
              </a>
            ) : (
              <div className="cc-local-explorer">
                <Link size={15} />
                Explorer is unavailable in local Anvil mode.
              </div>
            )}
          </div>
        </>
      )}
    </Card>
  );
}
