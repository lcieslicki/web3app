import { Power, Wallet } from 'lucide-react';
import type { Connector } from 'wagmi';
import { Button } from '../../shared/components/Button';
import { Badge } from '../../shared/components/Badge';
import { Card } from '../../shared/components/Card';
import { CopyButton } from '../../shared/components/CopyButton';
import { KV } from '../../shared/components/KV';
import { formatAddress } from '../../shared/utils/formatAddress';

type WalletCardProps = {
  isConnected: boolean;
  isConnecting: boolean;
  address?: string;
  chainName?: string;
  chainId?: number;
  balance: string;
  connectors: readonly Connector[];
  onConnect: (connector: Connector) => void;
  onDisconnect: () => void;
  error?: string;
  networkOk: boolean;
};

export function WalletCard({
  isConnected,
  isConnecting,
  address,
  chainName,
  chainId,
  balance,
  connectors,
  onConnect,
  onDisconnect,
  error,
  networkOk
}: WalletCardProps) {
  const metaMaskConnector = connectors.find((connector) => connector.id === 'injected') ?? connectors[0];

  if (!isConnected) {
    return (
      <Card icon={<Wallet size={16} />} title="Wallet" badge={<Badge tone="neutral">Not connected</Badge>}>
        <p className="cc-muted">
          Connect a test MetaMask wallet from a separate browser profile. Do not use a real wallet for local Anvil testing.
        </p>
        {error ? <p className="cc-inline-error">{error}</p> : null}
        <Button
          variant="primary"
          block
          loading={isConnecting}
          icon={<Wallet size={17} />}
          onClick={() => onConnect(metaMaskConnector)}
          disabled={!metaMaskConnector}
        >
          Connect MetaMask
        </Button>
      </Card>
    );
  }

  return (
    <Card icon={<Wallet size={16} />} title="Wallet" badge={<Badge tone={networkOk ? 'ok' : 'warn'}>{networkOk ? 'Connected' : 'Wrong network'}</Badge>}>
      <div className="cc-kv">
        <KV label="Address">{address ? <CopyButton value={address} display={formatAddress(address)} /> : 'Unknown'}</KV>
        <KV label="Network">{chainName ?? 'Unknown network'}</KV>
        <KV label="Chain ID"><span className="cc-mono">{chainId ?? 'Unknown'}</span></KV>
        <KV label="Balance"><span className="cc-mono">{balance}</span></KV>
      </div>
      <div className="cc-card-actions">
        <Button variant="ghost" block icon={<Power size={16} />} onClick={onDisconnect}>
          Disconnect
        </Button>
      </div>
    </Card>
  );
}
