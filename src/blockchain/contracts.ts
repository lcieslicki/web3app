import type { Address } from 'viem';
import localDeployment from './deployments/local.json';

export type CounterDeployment = {
  chainId: number;
  name: string;
  address: Address | '';
  transactionHash: string;
  deployedAt: string;
};

export const counterDeployment = localDeployment as CounterDeployment;

export function getCounterAddress(): Address | undefined {
  return counterDeployment.address ? counterDeployment.address : undefined;
}

export function hasCounterDeployment(): boolean {
  return Boolean(getCounterAddress());
}
