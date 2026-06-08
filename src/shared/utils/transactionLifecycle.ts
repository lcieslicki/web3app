export type TransactionPhase =
  | 'idle'
  | 'preparing'
  | 'waiting_for_wallet'
  | 'submitted'
  | 'confirming'
  | 'confirmed'
  | 'failed'
  | 'rejected';

export type StepState = 'idle' | 'active' | 'completed' | 'failed';

export const transactionSteps = [
  { label: 'Prepare transaction', detail: 'Build calldata for increment()' },
  { label: 'Confirm in MetaMask', detail: 'Review and approve locally' },
  { label: 'Submit to RPC', detail: 'Broadcast through Anvil' },
  { label: 'Pending in mempool', detail: 'Waiting to be mined' },
  { label: 'Confirmed in block', detail: 'Receipt received' },
  { label: 'Refresh contract state', detail: 'Read count() again' }
] as const;

const phaseProgress: Record<TransactionPhase, { active: number; completed: number; failed?: number }> = {
  idle: { active: -1, completed: -1 },
  preparing: { active: 0, completed: -1 },
  waiting_for_wallet: { active: 1, completed: 0 },
  submitted: { active: 2, completed: 1 },
  confirming: { active: 3, completed: 2 },
  confirmed: { active: -1, completed: 5 },
  failed: { active: -1, completed: 2, failed: 3 },
  rejected: { active: -1, completed: 0, failed: 1 }
};

export function getStepState(index: number, phase: TransactionPhase): StepState {
  const progress = phaseProgress[phase];
  if (progress.failed === index) return 'failed';
  if (index <= progress.completed) return 'completed';
  if (index === progress.active) return 'active';
  return 'idle';
}

export function isTransactionBusy(phase: TransactionPhase): boolean {
  return ['preparing', 'waiting_for_wallet', 'submitted', 'confirming'].includes(phase);
}
