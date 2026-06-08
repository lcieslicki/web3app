import { type PropsWithChildren } from 'react';
import { WagmiProvider as BaseWagmiProvider } from 'wagmi';
import { wagmiConfig } from './wagmiConfig';

export function WagmiProvider({ children }: PropsWithChildren) {
  return <BaseWagmiProvider config={wagmiConfig}>{children}</BaseWagmiProvider>;
}
