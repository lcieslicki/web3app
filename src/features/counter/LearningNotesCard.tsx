import { GraduationCap } from 'lucide-react';
import { Card } from '../../shared/components/Card';

export function LearningNotesCard() {
  return (
    <Card icon={<GraduationCap size={16} />} title="Learning notes">
      <div className="cc-notes">
        <p><strong>Read calls</strong> query the RPC node and do not require gas or wallet confirmation.</p>
        <p><strong>Write calls</strong> create transactions, require MetaMask confirmation, and spend local test ETH for gas.</p>
        <p>The counter value changes only after the transaction is confirmed in a block and the app refreshes contract state.</p>
        <p>Blockchain history is append-only, so confirmed transaction records remain part of the local chain history.</p>
      </div>
    </Card>
  );
}
