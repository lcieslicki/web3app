import { Bolt, Check, X } from 'lucide-react';
import { Badge } from '../../shared/components/Badge';
import { Card } from '../../shared/components/Card';
import { type TransactionPhase, getStepState, transactionSteps } from '../../shared/utils/transactionLifecycle';

type TransactionStepperProps = {
  phase: TransactionPhase;
};

function badgeForPhase(phase: TransactionPhase) {
  if (phase === 'confirmed') return <Badge tone="ok">Complete</Badge>;
  if (phase === 'failed' || phase === 'rejected') return <Badge tone="err">{phase === 'rejected' ? 'Rejected' : 'Failed'}</Badge>;
  if (phase === 'idle') return <Badge tone="neutral">Idle</Badge>;
  return <Badge tone="accent" pulse>In progress</Badge>;
}

export function TransactionStepper({ phase }: TransactionStepperProps) {
  return (
    <Card icon={<Bolt size={16} />} title="Transaction lifecycle" badge={badgeForPhase(phase)}>
      <div className="cc-steps">
        {transactionSteps.map((step, index) => {
          const state = getStepState(index, phase);
          return (
            <div className={`cc-step is-${state}`} key={step.label}>
              <div className="cc-step-top">
                <div className="cc-step-dot">
                  {state === 'completed' ? <Check size={14} /> : state === 'failed' ? <X size={14} /> : <span>{index + 1}</span>}
                </div>
                <div className="cc-step-line" />
              </div>
              <div className="cc-step-body">
                <div className="cc-step-label">{step.label}</div>
                <div className="cc-step-sub">{step.detail}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
